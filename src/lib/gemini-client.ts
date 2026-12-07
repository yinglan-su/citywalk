import { GoogleGenAI } from "@google/genai";

export const FALLBACK_MODELS = [
  "gemini-2.5-flash",
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
] as const;

const cachedBackendByKey = new Map<string, "vertex" | "developer">();

export function setCachedGeminiBackend(
  apiKey: string,
  backend: "vertex" | "developer"
): void {
  cachedBackendByKey.set(apiKey, backend);
}

/**
 * Resolve a single Gemini API key from environment variables.
 * Prefers GEMINI_API_KEY; falls back to the first entry of GEMINI_API_KEYS
 * so existing deployments keep working during env migration.
 * Never rotates across multiple keys or projects.
 */
export function getGeminiApiKey(): string {
  const single = (process.env.GEMINI_API_KEY ?? "").trim();
  if (single) return single;

  const firstLegacy = (process.env.GEMINI_API_KEYS ?? "")
    .split(/[\n,]/)
    .map((k) => k.trim())
    .find(Boolean);

  if (!firstLegacy) {
    throw new Error("No GEMINI_API_KEY configured");
  }
  return firstLegacy;
}

export function isVertexExpressApiKey(apiKey: string): boolean {
  return apiKey.startsWith("AQ.");
}

export function shouldUseVertexBackend(
  apiKey: string,
  explicitVertex?: boolean
): boolean {
  if (typeof explicitVertex === "boolean") return explicitVertex;
  const envFlag = (process.env.GOOGLE_GENAI_USE_VERTEXAI ?? "")
    .trim()
    .toLowerCase();
  if (envFlag === "true" || envFlag === "1") return true;
  if (envFlag === "false" || envFlag === "0") return false;

  const cached = cachedBackendByKey.get(apiKey);
  if (cached) return cached === "vertex";

  // Default to standard Gemini Developer API first (works directly for both AIza* and
  // Generative-Language-enabled AQ.* keys without hitting aiplatform.googleapis.com);
  // AQ.* keys automatically fall back to Vertex Express mode if Developer API rejects them.
  return false;
}

export function getGeminiClient(options?: {
  apiVersion?: string;
  vertexai?: boolean;
}): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  if (shouldUseVertexBackend(apiKey, options?.vertexai)) {
    return new GoogleGenAI({ vertexai: true, apiKey });
  }
  return options?.apiVersion
    ? new GoogleGenAI({ apiKey, apiVersion: options.apiVersion })
    : new GoogleGenAI({ apiKey });
}

export function getGeminiErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== "object") return undefined;
  const e = err as { status?: unknown; code?: unknown; message?: unknown };
  if (typeof e.status === "number") return e.status;
  if (typeof e.code === "number") return e.code;
  const msg = typeof e.message === "string" ? e.message : "";
  const match = msg.match(/\b(400|401|403|404|429|500|502|503|504)\b/);
  return match ? Number(match[1]) : undefined;
}

export function isGeminiAuthError(err: unknown): boolean {
  const status = getGeminiErrorStatus(err);
  return status === 401 || status === 403;
}

export function shouldSwitchBackendForAqKey(
  err: unknown,
  currentVertex: boolean
): boolean {
  const status = getGeminiErrorStatus(err);
  const msg = err instanceof Error ? err.message : String(err ?? "");
  const causeHost = (err as any)?.cause?.host ?? (err as any)?.cause?.hostname ?? "";

  if (currentVertex) {
    if (
      (status === 403 || status === 400) &&
      /aiplatform\.googleapis\.com|Agent Platform API|SERVICE_DISABLED/i.test(msg)
    ) {
      return true;
    }
    if (/aiplatform\.googleapis\.com/i.test(String(causeHost)) || /ECONNRESET|fetch failed/i.test(msg)) {
      return true;
    }
    return false;
  }

  // On developer backend with an AQ.* key: switch to Vertex if rejected with 400/401/403
  if (status === 400 || status === 401 || status === 403) {
    return /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|SERVICE_DISABLED|UNAUTHENTICATED/i.test(
      msg
    );
  }
  return false;
}

export function isGeminiZeroQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return /"quota_limit_value"\s*:\s*"0"/i.test(msg);
}

export function isGeminiQuotaOrUnavailableError(err: unknown): boolean {
  const status = getGeminiErrorStatus(err);
  if (status === 429 || status === 503 || status === 403 || status === 401) {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return /RESOURCE_EXHAUSTED|quota|rate.?limit|overloaded|UNAVAILABLE|No GEMINI_API_KEY/i.test(
    msg
  );
}

export function isRetryableGeminiError(err: unknown): boolean {
  if (isGeminiZeroQuotaError(err)) return false;
  const status = getGeminiErrorStatus(err);
  if (
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 503 ||
    status === 504
  ) {
    return true;
  }
  const msg = err instanceof Error ? err.message : String(err ?? "");
  return /RESOURCE_EXHAUSTED|UNAVAILABLE|overloaded|ETIMEDOUT|ECONNRESET|fetch failed/i.test(
    msg
  );
}

export function parseGeminiRetryDelayMs(err: unknown): number | null {
  const msg = err instanceof Error ? err.message : String(err ?? "");
  const secMatch =
    msg.match(/"retryDelay"\s*:\s*"([0-9.]+)s"/i) ??
    msg.match(/retry in ([0-9.]+)s/i);
  if (!secMatch) return null;
  const seconds = parseFloat(secMatch[1]);
  return Number.isFinite(seconds) && seconds > 0
    ? Math.ceil(seconds * 1000)
    : null;
}

export async function withGeminiBackoff<T>(
  fn: () => Promise<T>,
  opts: { maxAttempts?: number; baseDelayMs?: number; maxDelayMs?: number } = {}
): Promise<T> {
  const maxAttempts = opts.maxAttempts ?? 3;
  const baseDelayMs = opts.baseDelayMs ?? 1_000;
  const maxDelayMs = opts.maxDelayMs ?? 8_000;

  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (
        attempt >= maxAttempts ||
        isGeminiAuthError(err) ||
        !isRetryableGeminiError(err)
      ) {
        throw err;
      }
      const hinted = parseGeminiRetryDelayMs(err);
      const exp = baseDelayMs * Math.pow(2, attempt - 1);
      const jitter = Math.floor(Math.random() * 250);
      const delay = Math.min(maxDelayMs, Math.max(hinted ?? 0, exp) + jitter);
      await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw lastError;
}

export async function generateStructuredGeminiJson(params: {
  systemInstruction: string;
  userPrompt: string;
  responseJsonSchema: unknown;
  models?: readonly string[];
}): Promise<string> {
  const apiKey = getGeminiApiKey();
  let useVertex = shouldUseVertexBackend(apiKey);
  let ai = getGeminiClient({ vertexai: useVertex });
  const envModel = (process.env.GEMINI_MODEL ?? "").trim();
  const baseModels = params.models ?? FALLBACK_MODELS;
  const models = envModel
    ? [envModel, ...baseModels.filter((m) => m !== envModel)]
    : [...baseModels];

  let lastError: unknown = null;

  for (const model of models) {
    const invoke = () =>
      ai.models.generateContent({
        model,
        contents: [{ role: "user", parts: [{ text: params.userPrompt }] }],
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: "application/json",
          responseJsonSchema: params.responseJsonSchema,
        },
      });

    try {
      const response = await withGeminiBackoff(invoke, {
        maxAttempts: 2,
        baseDelayMs: 800,
        maxDelayMs: 4_000,
      });
      const text = (response.text ?? "").trim();
      if (text) return text;
    } catch (err) {
      if (isVertexExpressApiKey(apiKey) && shouldSwitchBackendForAqKey(err, useVertex)) {
        useVertex = !useVertex;
        setCachedGeminiBackend(apiKey, useVertex ? "vertex" : "developer");
        ai = getGeminiClient({ vertexai: useVertex });
        try {
          const fallbackResponse = await withGeminiBackoff(invoke, {
            maxAttempts: 2,
            baseDelayMs: 800,
            maxDelayMs: 4_000,
          });
          const text = (fallbackResponse.text ?? "").trim();
          if (text) return text;
        } catch (retryErr) {
          console.warn(`Model ${model} failed after backend switch:`, retryErr);
          lastError = retryErr;
          if (isGeminiAuthError(retryErr)) throw retryErr;
          continue;
        }
      }

      console.warn(`Model ${model} failed, trying next fallback:`, err);
      lastError = err;
      if (isGeminiAuthError(err)) throw err;
      continue;
    }
  }

  throw lastError ?? new Error("All Gemini fallback models failed");
}

export function formatGeminiUserError(
  err: unknown,
  locale?: string,
  fallbackZh = "生成行程时遇到问题，请稍后重试",
  fallbackEn = "Something went wrong while generating your plan. Please try again."
): { status: number; message: string } {
  const isEn = locale === "en";
  if (isGeminiQuotaOrUnavailableError(err)) {
    return {
      status: 503,
      message: isEn
        ? "AI trip planner is temporarily at capacity. Please try again in a moment."
        : "当前 AI 规划服务繁忙（已达请求上限），请稍后再试。",
    };
  }
  return {
    status: 500,
    message: isEn ? fallbackEn : fallbackZh,
  };
}
