/** A valid VIN is exactly 17 characters and never contains I, O, or Q. */
export const VIN_PATTERN = /^[A-HJ-NPR-Z0-9]{17}$/;

/** How long Next.js should cache successful upstream VIN lookups for. */
export const CACHE_REVALIDATE_SECONDS = 60 * 60 * 24 * 30; // 30 days

/** Upper bound on how long we wait for any single upstream VIN API call. */
export const EXTERNAL_FETCH_TIMEOUT_MS = 8_000;