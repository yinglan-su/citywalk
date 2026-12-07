import LZString from "lz-string";
import { TravelPlan } from "@/types/itinerary";

const LOCAL_STORAGE_KEY = "citywalk_saved_trips_v1";

/**
 * Compresses an itinerary into a compact, URL-safe base64/URI encoded string
 */
export function compressPlan(plan: TravelPlan): string {
  try {
    const jsonStr = JSON.stringify(plan);
    return LZString.compressToEncodedURIComponent(jsonStr);
  } catch (err) {
    console.error("Failed to compress plan:", err);
    return "";
  }
}

function sanitizeEncodedPlanPayload(raw: string): string {
  let s = raw.trim();
  s = s.replace(/^[#?]*plan=/i, "");
  // Percent-decode %2B / %24 / %2D while preserving literal '+' signs
  if (/%[0-9A-Fa-f]{2}/.test(s)) {
    try {
      s = decodeURIComponent(s.replace(/\+/g, "%2B"));
    } catch {
      s = s
        .replace(/%2B/gi, "+")
        .replace(/%24/gi, "$")
        .replace(/%2D/gi, "-");
    }
  }
  // Any spaces came from '+' being URL-form-decoded
  s = s.replace(/\s+/g, "+");
  // Trim any trailing non-LZString characters (e.g. punctuation attached in chat)
  s = s.replace(/[^A-Za-z0-9+\-$]+$/g, "");
  return s;
}

/**
 * Decompresses an itinerary from a URL-safe encoded string
 */
export function decompressPlan(encoded: string): TravelPlan | null {
  try {
    if (!encoded) return null;
    const cleaned = sanitizeEncodedPlanPayload(encoded);
    if (!cleaned) return null;
    const jsonStr = LZString.decompressFromEncodedURIComponent(cleaned);
    if (!jsonStr) return null;
    return JSON.parse(jsonStr) as TravelPlan;
  } catch (err) {
    console.error("Failed to decompress plan:", err);
    return null;
  }
}

/**
 * Saves a plan to browser's localStorage under recent trips
 */
export function saveLocalPlan(plan: TravelPlan): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalPlans();
    const filtered = existing.filter((p) => p.id !== plan.id);
    const updated = [plan, ...filtered].slice(0, 15); // keep latest 15
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to save plan to localStorage:", err);
  }
}

/**
 * Retrieves all locally saved trips
 */
export function getLocalPlans(): TravelPlan[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as TravelPlan[];
  } catch (err) {
    console.error("Failed to load local plans:", err);
    return [];
  }
}

/**
 * Deletes a plan from local storage
 */
export function deleteLocalPlan(id: string): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalPlans();
    const updated = existing.filter((p) => p.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error("Failed to delete local plan:", err);
  }
}
