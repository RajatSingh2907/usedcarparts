import { CACHE_REVALIDATE_SECONDS, EXTERNAL_FETCH_TIMEOUT_MS } from "./constants";
import type { DecodeThisResponse } from "./types";

const DECODETHIS_BASE_URL = "https://decodethis.com/api/v1/vins";

/**
 * Last-resort VIN lookup, used only when NHTSA has no transmission data.
 * Requires DECODETHIS_API_KEY; returns null (never throws) on any failure
 * so the route can respond with whatever NHTSA data it already has.
 */
export async function fetchDecodeThis(vin: string): Promise<DecodeThisResponse["data"] | null> {
  const apiKey = process.env.DECODETHIS_API_KEY;
  if (!apiKey) {
    console.error("[vin-decode] DECODETHIS_API_KEY is not configured");
    return null;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), EXTERNAL_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(`${DECODETHIS_BASE_URL}/${encodeURIComponent(vin)}/decode`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`[vin-decode] DecodeThis request failed with status ${response.status}`);
      return null;
    }

    const payload = (await response.json()) as DecodeThisResponse;
    return payload.success && payload.data ? payload.data : null;
  } catch (error) {
    console.error("[vin-decode] DecodeThis lookup failed:", error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}