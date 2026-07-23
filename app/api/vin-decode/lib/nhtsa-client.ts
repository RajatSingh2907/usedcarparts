import { CACHE_REVALIDATE_SECONDS, EXTERNAL_FETCH_TIMEOUT_MS } from "./constants";
import type { NhtsaRawResponse, NhtsaVinResponse, NhtsaVinResult, RawTransmissionInfo } from "./types";

const NHTSA_BASE_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

/**
 * Fetches and JSON-parses a URL with a hard timeout, treating any failure
 * (network error, non-2xx status, timeout, bad JSON) as "no data" rather
 * than throwing — callers fall back to the next data source instead.
 */
async function fetchJson<T>(url: string): Promise<T | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), EXTERNAL_FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: CACHE_REVALIDATE_SECONDS },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/** Primary lookup: NHTSA's DecodeVinValuesExtended endpoint (flat fields, most complete). */
export async function fetchNhtsaExtended(vin: string): Promise<NhtsaVinResult | null> {
  const url = `${NHTSA_BASE_URL}/DecodeVinValuesExtended/${encodeURIComponent(vin)}?format=json`;
  const payload = await fetchJson<NhtsaVinResponse>(url);
  return payload?.Results?.[0] ?? null;
}

/** Fallback lookup used only when the Extended endpoint returns nothing. */
export async function fetchNhtsaStandard(vin: string): Promise<NhtsaVinResult | null> {
  const url = `${NHTSA_BASE_URL}/DecodeVinValues/${encodeURIComponent(vin)}?format=json`;
  const payload = await fetchJson<NhtsaVinResponse>(url);
  return payload?.Results?.[0] ?? null;
}

/** Fallback source for transmission data: NHTSA's raw variable/value endpoint. */
export async function fetchNhtsaRaw(vin: string): Promise<RawTransmissionInfo | null> {
  const url = `${NHTSA_BASE_URL}/DecodeVin/${encodeURIComponent(vin)}?format=json`;
  const payload = await fetchJson<NhtsaRawResponse>(url);
  if (!payload) return null;

  const variables = payload.Results ?? [];
  const findVariable = (name: string): string => {
    const match = variables.find((v) => v.Variable.toLowerCase() === name.toLowerCase());
    return match?.Value ?? "";
  };

  return {
    transmissionStyle: findVariable("Transmission Style"),
    driveType: findVariable("Drive Type"),
    transmissionSpeeds: findVariable("Transmission Speeds"),
  };
}