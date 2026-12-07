import crypto from "crypto";
import { TravelPlan } from "@/types/itinerary";
import { compressPlan, decompressPlan } from "@/lib/storage";
import { getServiceSupabase } from "@/lib/supabase";
import { enrichPlanImages } from "@/lib/image-resolver";

const BUCKET_NAME = "shared-trips";
const memoryShareCache = new Map<string, string>();
let bucketVerified = false;

export function computeShareCode(jsonStr: string): string {
  const digest = crypto.createHash("sha256").update(jsonStr).digest("base64url");
  const clean = digest.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  return clean.slice(0, 10) || crypto.randomBytes(5).toString("hex");
}

async function ensureBucketExists(): Promise<void> {
  if (bucketVerified) return;
  const supabase = getServiceSupabase();
  if (!supabase) return;
  try {
    const { error } = await supabase.storage.getBucket(BUCKET_NAME);
    if (error) {
      await supabase.storage.createBucket(BUCKET_NAME, {
        public: true,
        fileSizeLimit: 524288,
      });
    }
    bucketVerified = true;
  } catch {
    // Ignore — upload step will report any storage error
  }
}

export async function saveSharedPlan(
  plan: TravelPlan
): Promise<{ code: string; savedToCloud: boolean }> {
  const jsonStr = JSON.stringify(plan);
  const code = computeShareCode(jsonStr);
  const compressed = compressPlan(plan);
  if (!compressed) {
    throw new Error("Failed to serialize plan for sharing");
  }

  memoryShareCache.set(code, compressed);
  if (memoryShareCache.size > 200) {
    const oldest = memoryShareCache.keys().next().value;
    if (oldest) memoryShareCache.delete(oldest);
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    return { code, savedToCloud: false };
  }

  try {
    await ensureBucketExists();
    const payload = JSON.stringify({
      v: 1,
      c: compressed,
      t: new Date().toISOString(),
    });
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(`${code}.json`, payload, {
        contentType: "application/json",
        cacheControl: "31536000",
        upsert: true,
      });

    if (error) {
      console.warn("Supabase Storage share upload error:", error.message);
      return { code, savedToCloud: false };
    }
    return { code, savedToCloud: true };
  } catch (err) {
    console.warn("Supabase Storage share exception:", err);
    return { code, savedToCloud: false };
  }
}

export async function loadSharedPlan(code: string): Promise<TravelPlan | null> {
  const cleanCode = (code || "").trim().toLowerCase();
  if (!/^[a-z0-9]{6,24}$/.test(cleanCode)) {
    return null;
  }

  const parseCompressed = (compressed: string): TravelPlan | null => {
    const plan = decompressPlan(compressed);
    if (!plan || !plan.meta || !Array.isArray(plan.days)) return null;
    return enrichPlanImages(plan, undefined, {
      repairDuplicates: !plan.id?.startsWith("curated_"),
    });
  };

  const mem = memoryShareCache.get(cleanCode);
  if (mem) {
    const parsed = parseCompressed(mem);
    if (parsed) return parsed;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl) {
    try {
      const publicUrl = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${BUCKET_NAME}/${cleanCode}.json`;
      const res = await fetch(publicUrl, {
        next: { revalidate: 86400 },
      });
      if (res.ok) {
        const json = await res.json();
        if (typeof json?.c === "string") {
          memoryShareCache.set(cleanCode, json.c);
          return parseCompressed(json.c);
        }
      }
    } catch (err) {
      console.warn("Public share fetch failed, trying SDK fallback:", err);
    }
  }

  const supabase = getServiceSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .download(`${cleanCode}.json`);
      if (!error && data) {
        const text = await data.text();
        const json = JSON.parse(text);
        if (typeof json?.c === "string") {
          memoryShareCache.set(cleanCode, json.c);
          return parseCompressed(json.c);
        }
      }
    } catch {
      // ignore
    }
  }

  return null;
}
