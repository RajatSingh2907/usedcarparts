"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Lock, Mail, MapPin, Phone, Search, User } from "lucide-react";

import { ENGINE_SIZES, FALLBACK_MODELS, MAKES, MODELS_BY_MAKE, PARTS, TRANSMISSIONS, YEARS } from "../lib/vehicle-data";
import {
  cx,
  findEngineSizeMatch,
  findModelMatch,
  findTransmissionMatch,
  normalizeDecodedMake,
  normalizeMakeKey,
} from "../lib/vehicle-utils";
import { SelectField, TextField } from "./form-fields";
import { useSelectedTheme } from "../hooks/use-selected-theme";
import type { DecodedVinResponse, FieldKey, InquiryResponse, SubmitStatus, Theme, VinStatus } from "../types/vehicle-form";

const VIN_DECODE_ENDPOINT = "/api/vin-decode";
const INQUIRY_ENDPOINT = "/api/inquiry";

/** Placeholder values that mean "the user hasn't picked anything yet" for select fields. */
const UNSET_PLACEHOLDERS = new Set([
  "",
  "Select Year",
  "Select Make",
  "Select make first",
  "Select Model",
  "Select Engine Size",
  "Select Transmission",
]);

/** Order in which required fields are checked for the "please complete this field" error. */
const REQUIRED_FIELD_ORDER: readonly FieldKey[] = [
  "year",
  "make",
  "model",
  "engineSize",
  "transmission",
  "part",
  "fullName",
  "email",
  "zipCode",
  "phone",
];

/** Returns the first required field that's missing/unset, or null if the form is complete. */
function getFirstMissingField(formData: FormData): FieldKey | null {
  for (const field of REQUIRED_FIELD_ORDER) {
    const value = (formData.get(field) ?? "").toString().trim();
    if (UNSET_PLACEHOLDERS.has(value)) return field;
  }
  return null;
}

function getModelOptionsForMake(make: string): string[] {
  if (make === "Select Make") return ["Select make first"];
  const models = MODELS_BY_MAKE[normalizeMakeKey(make)] ?? MODELS_BY_MAKE[make] ?? [];
  return ["Select Model", ...(models.length ? models : FALLBACK_MODELS)];
}

/** Appends `current` to `options` if it isn't already present, so a VIN-decoded value always renders. */
function withCurrentValue(options: readonly string[], current: string): string[] {
  return current && !options.includes(current) ? [...options, current] : [...options];
}

interface VehicleFormInnerProps {
  theme: Theme;
  formId: string;
}

function VehicleFormInner({ theme, formId }: VehicleFormInnerProps) {
  const isDark = theme === "dark";
  const searchParams = useSearchParams();
  const paramMake = searchParams.get("make") ?? "";
  const paramPart = searchParams.get("part") ?? "";

  const initialMake = useMemo(
    () => MAKES.find((m) => m.toLowerCase() === paramMake.toLowerCase()) ?? "Select Make",
    [paramMake],
  );

  const [selectedYear, setSelectedYear] = useState("Select Year");
  const [selectedMake, setSelectedMake] = useState(initialMake);
  const [selectedModel, setSelectedModel] = useState("Select Model");
  const [selectedEngineSize, setSelectedEngineSize] = useState("Select Engine Size");
  const [selectedTransmission, setSelectedTransmission] = useState("Select Transmission");

  const [vin, setVin] = useState("");
  const [vinStatus, setVinStatus] = useState<VinStatus>("idle");
  const [vinMessage, setVinMessage] = useState("");
  const [decodedVehicleNote, setDecodedVehicleNote] = useState("");

  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [missingField, setMissingField] = useState<FieldKey | null>(null);

  // Guards against setting state after the component has unmounted (e.g. the
  // user navigates away while a VIN decode or form submission is in flight).
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const modelOptions = useMemo(
    () => withCurrentValue(getModelOptionsForMake(selectedMake), selectedModel),
    [selectedMake, selectedModel],
  );
  const engineSizeOptions = useMemo(() => withCurrentValue(ENGINE_SIZES, selectedEngineSize), [selectedEngineSize]);
  const transmissionOptions = useMemo(() => withCurrentValue(TRANSMISSIONS, selectedTransmission), [selectedTransmission]);
  const partOptions = useMemo(
    () => (paramPart ? [paramPart, ...PARTS.filter((p) => p !== paramPart)] : PARTS),
    [paramPart],
  );

  const isSending = submitStatus === "sending";
  const isDecodingVin = vinStatus === "decoding";

  const updateMake = useCallback((make: string) => {
    setSelectedMake(make);
    setSelectedModel(make === "Select Make" ? "Select make first" : "Select Model");
  }, []);

  const handleVinDecode = useCallback(async () => {
    const normalizedVin = vin.trim().toUpperCase();
    setVin(normalizedVin);
    setVinStatus("decoding");
    setVinMessage("");
    setDecodedVehicleNote("");

    try {
      const response = await fetch(`${VIN_DECODE_ENDPOINT}?vin=${encodeURIComponent(normalizedVin)}`);
      const result = (await response.json()) as DecodedVinResponse;
      if (!isMountedRef.current) return;

      if (!response.ok) {
        setVinStatus("error");
        setVinMessage(result.message ?? "Unable to decode VIN. Please check it and try again.");
        return;
      }

      const decodedMake = normalizeDecodedMake(result.make);
      const decodedModelOptions = getModelOptionsForMake(decodedMake);

      setSelectedYear(YEARS.includes(result.year) ? result.year : "Select Year");
      setSelectedMake(MAKES.includes(decodedMake) ? decodedMake : "Select Make");
      setSelectedModel(result.model ? findModelMatch(decodedModelOptions, result.model) : "Select Model");
      setSelectedEngineSize(result.engineSize ? findEngineSizeMatch(result.engineSize) : "Select Engine Size");
      setSelectedTransmission(result.transmission ? findTransmissionMatch(result.transmission) : "Select Transmission");
      setVinStatus("success");
      setVinMessage("Vehicle details found. Please review them and choose the part you need.");
      setDecodedVehicleNote([result.year, decodedMake, result.model, result.trim].filter(Boolean).join(" "));
    } catch {
      if (!isMountedRef.current) return;
      setVinStatus("error");
      setVinMessage("Unable to decode VIN. Please try again or enter vehicle details manually.");
    }
  }, [vin]);

  const handleVinInputChange = useCallback(
    (rawValue: string) => {
      setVin(rawValue.toUpperCase());
      if (vinStatus !== "idle") {
        setVinStatus("idle");
        setVinMessage("");
        setDecodedVehicleNote("");
      }
    },
    [vinStatus],
  );

  const resetForm = useCallback((form: HTMLFormElement) => {
    form.reset();
    setVin("");
    setVinStatus("idle");
    setVinMessage("");
    setDecodedVehicleNote("");
    setSelectedYear("Select Year");
    setSelectedMake("Select Make");
    setSelectedModel("Select make first");
    setSelectedEngineSize("Select Engine Size");
    setSelectedTransmission("Select Transmission");
  }, []);

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setMissingField(null);

    // HTML's native "required" validation doesn't apply our custom error
    // styling, so we re-check and surface the first missing field ourselves.
    const missing = getFirstMissingField(formData);
    if (missing) {
      setMissingField(missing);
      setSubmitStatus("idle");
      setSubmitMessage("Please complete all required fields before submitting.");
      return;
    }

    setSubmitStatus("sending");
    setSubmitMessage("");

    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        body: JSON.stringify(Object.fromEntries(formData)),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as InquiryResponse;
      if (!isMountedRef.current) return;

      if (!response.ok) {
        setSubmitStatus("error");
        setSubmitMessage(result.message ?? "Unable to send request. Please try again.");
        return;
      }

      setSubmitStatus("success");
      setSubmitMessage(result.message ?? "Your request has been sent successfully.");
      resetForm(form);
    } catch {
      if (!isMountedRef.current) return;
      setSubmitStatus("error");
      setSubmitMessage("Unable to send request. Please try again.");
    }
  }, [resetForm]);

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      className={cx(
        "w-full max-w-[456px] overflow-hidden rounded-[14px] border px-[26px] pb-[20px] pt-[26px] shadow-[0_24px_65px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:px-[27px] sm:pb-[20px] sm:pt-[26px]",
        isDark ? "border-[#23364d] bg-[#0d1b2a]/95 text-white" : "border-[#e4e8ef] bg-white text-[#111827]",
      )}
    >
      <div className="mb-[18px] flex items-start gap-[21px]">
        <div
          className={cx(
            "flex h-[49px] w-[49px] shrink-0 items-center justify-center rounded-full border",
            isDark ? "border-[#2f87f5] bg-transparent text-[#5ea9ff]" : "border-transparent bg-gradient-to-br from-[#13b8d8] to-[#2367e8] text-white",
          )}
        >
          <Search className="h-[21px] w-[21px]" strokeWidth={2.2} aria-hidden="true" />
        </div>

        <div className="min-w-0 pt-[7px]">
          <h2 className="text-[25px] font-black leading-[1.05] tracking-[-0.02em] text-[#f8fafc]">
            <span className={isDark ? "text-white" : "text-[#111827]"}>Find Your </span>
            <span className="text-[#3f99f5]">OEM Part</span>
          </h2>
          <p className={cx("mt-[5px] text-[12px] font-medium leading-none", isDark ? "text-[#9baabd]" : "text-[#687487]")}>
            Provide your vehicle details to find the perfect fit.
          </p>
          <div className="mt-[14px] flex items-center gap-[6px]">
            <span className="h-[3px] w-[54px] rounded-full bg-gradient-to-r from-[#18bdeb] to-[#2367e8]" />
            {isDark && (
              <>
                <span className="h-[3px] w-[3px] rounded-full bg-[#2f87f5]/70" />
                <span className="h-[3px] w-[3px] rounded-full bg-[#2f87f5]/70" />
              </>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-[12px]">
        <div>
          <span className={cx("mb-[7px] block text-[11px] font-black uppercase leading-none", isDark ? "text-[#d6e2f1]" : "text-[#40506a]")}>
            VIN (Optional)
          </span>

          <div className="flex gap-[7px]">
            <div className="relative min-w-0 flex-1">
              <input
                className={cx(
                  "h-[34px] w-full rounded-[7px] border px-[13px] text-[12px] font-medium outline-none transition-all duration-200 placeholder:text-[#8d9aab] focus:ring-2",
                  isDark
                    ? "border-[#2c3e55] bg-[#101c2a] pr-[32px] text-[#d7e3ef] focus:border-[#3b82f6] focus:ring-[#2563eb]/20"
                    : "border-[#d9e0ea] bg-white text-[#1e293b] focus:border-[#3b82f6] focus:ring-[#bfdbfe]",
                )}
                name="vin"
                onChange={(event) => handleVinInputChange(event.target.value)}
                placeholder="Enter VIN Number"
                type="text"
                value={vin}
                aria-describedby={vinMessage ? "vin-message" : undefined}
              />
              {isDark && <span aria-hidden="true" className="pointer-events-none absolute right-[13px] top-1/2 h-[12px] w-[11px] -translate-y-1/2 border-x border-[#8fa3bb]" />}
            </div>

            <button
              type="button"
              onClick={handleVinDecode}
              disabled={isDecodingVin || !vin.trim()}
              className={cx(
                "h-[34px] shrink-0 rounded-[7px] px-[15px] text-[10px] font-black uppercase leading-none tracking-[0.03em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50",
                isDark
                  ? "border border-[#2f87f5] bg-transparent text-[#3f99f5] hover:bg-[#163659]"
                  : "border border-transparent bg-[#edf4ff] text-[#0b63ff] hover:bg-[#dfeeff]",
              )}
            >
              {isDecodingVin ? "Decoding..." : "Decode"}
            </button>
          </div>

          {vinMessage && (
            <p
              id="vin-message"
              role="status"
              className={cx(
                "mt-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold",
                vinStatus === "error"
                  ? isDark
                    ? "border-red-400/40 bg-red-500/15 text-red-100"
                    : "border-red-300 bg-red-50 text-red-700"
                  : isDark
                    ? "border-white/25 bg-white/15 text-white"
                    : "border-green-300 bg-green-50 text-green-700",
              )}
            >
              {vinStatus === "success" ? `Vehicle detected: ${decodedVehicleNote}` : vinMessage}
            </p>
          )}
        </div>

        <div className="grid gap-x-[15px] gap-y-[12px] sm:grid-cols-2">
          <SelectField
            label="Year"
            name="year"
            onChange={setSelectedYear}
            options={YEARS}
            value={selectedYear}
            filled={selectedYear !== YEARS[0]}
            hasError={missingField === "year"}
            isDark={isDark}
          />

          <SelectField
            label="Make"
            name="make"
            onChange={updateMake}
            options={MAKES}
            value={selectedMake}
            filled={selectedMake !== MAKES[0]}
            hasError={missingField === "make"}
            isDark={isDark}
          />

          <SelectField
            label="Model"
            name="model"
            onChange={setSelectedModel}
            options={modelOptions}
            value={selectedModel}
            filled={selectedModel !== modelOptions[0]}
            hasError={missingField === "model"}
            isDark={isDark}
          />

          <SelectField label="Part" name="part" options={partOptions} hasError={missingField === "part"} isDark={isDark} />

          <SelectField
            label="Engine Size"
            name="engineSize"
            onChange={setSelectedEngineSize}
            options={engineSizeOptions}
            value={selectedEngineSize}
            filled={selectedEngineSize !== engineSizeOptions[0]}
            hasError={missingField === "engineSize"}
            isDark={isDark}
          />

          <SelectField
            label="Transmission"
            name="transmission"
            onChange={setSelectedTransmission}
            options={transmissionOptions}
            value={selectedTransmission}
            filled={selectedTransmission !== transmissionOptions[0]}
            hasError={missingField === "transmission"}
            isDark={isDark}
          />

          <TextField label="Full Name" name="fullName" placeholder="John Smith" hasError={missingField === "fullName"} icon={User} isDark={isDark} />

          <TextField label="Email" name="email" placeholder="john@example.com" type="email" hasError={missingField === "email"} icon={Mail} isDark={isDark} />

          <TextField label="Zip Code" name="zipCode" placeholder="12345" hasError={missingField === "zipCode"} icon={MapPin} isDark={isDark} />

          <TextField label="Phone" name="phone" placeholder="(123) 456-7890" type="tel" hasError={missingField === "phone"} icon={Phone} isDark={isDark} />
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="mt-[5px] flex h-[43px] w-full items-center justify-center rounded-[7px] bg-gradient-to-r from-[#18bdeb] via-[#1d97ed] to-[#185ff5] text-[12px] font-black uppercase text-white shadow-[0_18px_42px_-18px_rgba(14,165,233,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#20c7f3] hover:via-[#238ff0] hover:to-[#1d63ff] disabled:opacity-50"
        >
          <span className="flex-1 text-center">{isSending ? "Sending..." : "Find My Part"}</span>
          {isDark ? <Search className="mr-[22px] h-4 w-4" strokeWidth={3} aria-hidden="true" /> : <ArrowRight className="mr-[20px] h-5 w-5" strokeWidth={2.5} aria-hidden="true" />}
        </button>

        {submitMessage && (
          <div
            role="status"
            aria-live="polite"
            className={cx(
              "rounded-lg border px-3 py-2 text-center text-xs font-medium",
              submitStatus === "success"
                ? isDark
                  ? "border-white/25 bg-white/15 text-white"
                  : "border-green-300 bg-green-50 text-green-700"
                : isDark
                  ? "border-red-400/40 bg-red-500/15 text-red-100"
                  : "border-red-300 bg-red-50 text-red-700",
            )}
          >
            {submitMessage}
          </div>
        )}

        <p className={cx("flex items-center justify-center gap-1 text-center text-[10px] leading-none", isDark ? "text-[#9baabd]" : "text-[#687487]")}>
          <Lock className="h-3 w-3" aria-hidden="true" />
          Your information is secure.
        </p>
      </div>
    </form>
  );
}

interface VehicleSelectorFormProps {
  theme?: Theme;
  formId?: string;
}

export default function VehicleSelectorForm({ theme, formId = "vehicle-selector-form" }: VehicleSelectorFormProps) {
  const selectedTheme = useSelectedTheme(theme ?? "light");

  return (
    <Suspense fallback={<div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">Loading form...</div>}>
      <VehicleFormInner theme={selectedTheme} formId={formId} />
    </Suspense>
  );
}