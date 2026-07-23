export function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Trims a string and treats "" and "Not Applicable" (case-insensitive) as absent. */
export function emptyToUndefined(value: string): string | undefined {
  const cleaned = value.trim();
  return cleaned && cleaned.toLowerCase() !== "not applicable" ? cleaned : undefined;
}

/** Formats a raw displacement figure (e.g. "2") as an engine size string (e.g. "2.0L"). */
export function normalizeEngineSize(displacement: string): string {
  const numeric = Number(displacement);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  return `${numeric.toFixed(1)}L`;
}