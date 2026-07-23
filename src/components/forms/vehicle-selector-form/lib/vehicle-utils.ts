import { MAKES, TRANSMISSIONS, ENGINE_SIZES } from "./vehicle-data";

/** Conditionally joins class names, filtering out falsy values. */
export function cx(...classes: Array<string | false | undefined | null>): string {
  return classes.filter(Boolean).join(" ");
}

/** "Land Rover" -> "LandRover", "Aston Martin" -> "AstonMartin" (used as MODELS_BY_MAKE keys). */
export function normalizeMakeKey(make: string): string {
  return make
    .split(/[\s-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

/** Lowercases and strips everything but letters/digits, for loose comparisons. */
function normalizeComparable(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Finds the option whose normalized form matches `value`, ignoring case/punctuation/whitespace. */
function findOptionMatch(options: readonly string[], value: string): string | undefined {
  const normalizedValue = normalizeComparable(value);
  return options.find((option) => normalizeComparable(option) === normalizedValue);
}

const MAKE_ALIASES: Readonly<Record<string, string>> = {
  chevrolet: "Chevy",
  mercedesbenz: "Mercedes",
  mercedes: "Mercedes",
  landrover: "Land Rover",
  rollsroyce: "Rolls-Royce",
  ram: "RAM",
  volkswagen: "Volkswagen",
};

/** Maps a VIN-decoder make string onto our canonical MAKES list (via alias table, then fuzzy match). */
export function normalizeDecodedMake(make: string): string {
  const normalized = normalizeComparable(make);
  return MAKE_ALIASES[normalized] ?? findOptionMatch(MAKES, make) ?? make;
}

/** Maps a VIN-decoder model string onto one of the provided model options, falling back to the raw value. */
export function findModelMatch(options: readonly string[], model: string): string {
  return findOptionMatch(options, model) ?? model;
}

export function findEngineSizeMatch(value: string): string {
  return findOptionMatch(ENGINE_SIZES, value) ?? value;
}

export function findTransmissionMatch(value: string): string {
  if (!value) return "";
  return findOptionMatch(TRANSMISSIONS, value) ?? value;
}