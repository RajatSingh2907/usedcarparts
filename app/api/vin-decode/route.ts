import { NextResponse } from "next/server";

import { VIN_PATTERN } from "./lib/constants";
import { fetchDecodeThis } from "./lib/decodethis-client";
import { clean, emptyToUndefined, normalizeEngineSize } from "./lib/format";
import { fetchNhtsaExtended, fetchNhtsaRaw, fetchNhtsaStandard } from "./lib/nhtsa-client";
import type { DecodedVehicle, NhtsaVinResult } from "./lib/types";

/** NHTSA error codes that don't indicate a real decode failure: 0 = none, 14 = decoded with an assumed check digit. */
const IGNORABLE_NHTSA_ERROR_CODES = new Set(["0", "14"]);

function hasFatalNhtsaError(result: NhtsaVinResult): boolean {
  return clean(result.ErrorCode)
    .split(",")
    .some((code) => code && !IGNORABLE_NHTSA_ERROR_CODES.has(code));
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const vin = clean(url.searchParams.get("vin")).toUpperCase();

  if (!vin) {
    return NextResponse.json({ message: "Please enter a VIN number." }, { status: 400 });
  }

  if (!VIN_PATTERN.test(vin)) {
    return NextResponse.json(
      { message: "VIN must be 17 characters and cannot include I, O, or Q." },
      { status: 400 },
    );
  }

  try {
    // Extended endpoint first; Standard is only queried when Extended has nothing.
    const extendedResult = await fetchNhtsaExtended(vin);
    const standardResult = extendedResult ? null : await fetchNhtsaStandard(vin);
    const primaryResult = extendedResult ?? standardResult;

    if (!primaryResult) {
      return NextResponse.json(
        { message: "We could not decode that VIN. Please check it and try again." },
        { status: 404 },
      );
    }

    if (hasFatalNhtsaError(primaryResult) && !standardResult) {
      return NextResponse.json(
        {
          message:
            emptyToUndefined(clean(primaryResult.ErrorText)) ??
            "NHTSA could not decode that VIN. Please check it and try again.",
        },
        { status: 422 },
      );
    }

    let transmission = clean(primaryResult.TransmissionStyle);

    // Only hit the raw endpoint — an extra network round trip — when the
    // primary result didn't already include transmission data.
    if (!transmission) {
      const rawResult = await fetchNhtsaRaw(vin);
      transmission = rawResult?.transmissionStyle || transmission;
    }

    let transmissionSource: DecodedVehicle["source"] = "NHTSA";

    // NHTSA has no transmission data at all — fall back to DecodeThis.
    if (!transmission) {
      const decodeThisData = await fetchDecodeThis(vin);
      if (decodeThisData?.transmission) {
        transmission = decodeThisData.transmission;
        transmissionSource = "DecodeThis";
      }
    }

    const decoded: DecodedVehicle = {
      vin,
      year: emptyToUndefined(clean(primaryResult.ModelYear)) ?? "",
      make: emptyToUndefined(clean(primaryResult.Make)) ?? "",
      model: emptyToUndefined(clean(primaryResult.Model)) ?? "",
      engineSize: normalizeEngineSize(clean(primaryResult.DisplacementL)),
      transmission,
      transmissionFound: Boolean(transmission),
      trim: emptyToUndefined(clean(primaryResult.Trim)) ?? "",
      bodyClass: emptyToUndefined(clean(primaryResult.BodyClass)) ?? "",
      fuelType: emptyToUndefined(clean(primaryResult.FuelTypePrimary)) ?? "",
      source: transmissionSource,
    };

    return NextResponse.json(decoded);
  } catch (error) {
    console.error("[vin-decode] VIN decode failed:", error);
    return NextResponse.json(
      { message: "VIN decoder service is unavailable. Please try again." },
      { status: 502 },
    );
  }
}