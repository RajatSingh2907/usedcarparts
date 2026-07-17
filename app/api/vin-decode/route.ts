import { NextResponse } from "next/server";

type NhtsaVinResult = {
  ErrorCode?: string;
  ErrorText?: string;
  ModelYear?: string;
  Make?: string;
  Model?: string;
  Trim?: string;
  DisplacementL?: string;
  EngineCylinders?: string;
  TransmissionStyle?: string;
  DriveType?: string;
  BodyClass?: string;
  FuelTypePrimary?: string;
};

type NhtsaVinResponse = {
  Results?: NhtsaVinResult[];
};

const vinPattern = /^[A-HJ-NPR-Z0-9]{17}$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function emptyToUndefined(value: string) {
  const cleaned = value.trim();
  return cleaned && cleaned.toLowerCase() !== "not applicable" ? cleaned : undefined;
}

function normalizeEngineSize(displacement: string) {
  const numeric = Number(displacement);
  if (!Number.isFinite(numeric) || numeric <= 0) return "";
  return `${numeric.toFixed(1)}L`;
}

function normalizeTransmission(style: string, driveType: string) {
  const lowerStyle = style.toLowerCase();
  const lowerDrive = driveType.toLowerCase();
  const isManual = lowerStyle.includes("manual");
  const isAutomatic =
    lowerStyle.includes("automatic") ||
    lowerStyle.includes("cvt") ||
    lowerStyle.includes("continuously variable");
  const isFourWheel =
    lowerDrive.includes("4wd") ||
    lowerDrive.includes("4x4") ||
    lowerDrive.includes("awd") ||
    lowerDrive.includes("all-wheel");

  if (!isManual && !isAutomatic) return "";

  const drivetrain = isFourWheel ? "4x4" : "2WD";
  const transmission = isManual ? "Manual Transmission" : "Automatic Transmission";
  return `${drivetrain} / ${transmission}`;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const vin = clean(url.searchParams.get("vin")).toUpperCase();

  if (!vin) {
    return NextResponse.json(
      { message: "Please enter a VIN number." },
      { status: 400 },
    );
  }

  if (!vinPattern.test(vin)) {
    return NextResponse.json(
      { message: "VIN must be 17 characters and cannot include I, O, or Q." },
      { status: 400 },
    );
  }

  const nhtsaUrl = `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValuesExtended/${encodeURIComponent(
    vin,
  )}?format=json`;

  try {
    const response = await fetch(nhtsaUrl, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 * 60 * 24 * 30 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "VIN decoder service is unavailable. Please try again." },
        { status: 502 },
      );
    }

    const payload = (await response.json()) as NhtsaVinResponse;
    const result = payload.Results?.[0];

    if (!result) {
      return NextResponse.json(
        { message: "We could not decode that VIN. Please check it and try again." },
        { status: 404 },
      );
    }

    const errorCode = clean(result.ErrorCode);
    const hasError = errorCode
      .split(",")
      .some((code) => code && code !== "0" && code !== "14");

    if (hasError) {
      return NextResponse.json(
        {
          message:
            emptyToUndefined(clean(result.ErrorText)) ??
            "NHTSA could not decode that VIN. Please check it and try again.",
        },
        { status: 422 },
      );
    }

    const engineSize = normalizeEngineSize(clean(result.DisplacementL));
    const transmission = normalizeTransmission(
      clean(result.TransmissionStyle),
      clean(result.DriveType),
    );

    return NextResponse.json({
      vin,
      year: emptyToUndefined(clean(result.ModelYear)) ?? "",
      make: emptyToUndefined(clean(result.Make)) ?? "",
      model: emptyToUndefined(clean(result.Model)) ?? "",
      engineSize,
      transmission,
      trim: emptyToUndefined(clean(result.Trim)) ?? "",
      bodyClass: emptyToUndefined(clean(result.BodyClass)) ?? "",
      fuelType: emptyToUndefined(clean(result.FuelTypePrimary)) ?? "",
      source: "NHTSA",
    });
  } catch (error) {
    console.error("VIN decode failed:", error);
    return NextResponse.json(
      { message: "VIN decoder service is unavailable. Please try again." },
      { status: 502 },
    );
  }
}
