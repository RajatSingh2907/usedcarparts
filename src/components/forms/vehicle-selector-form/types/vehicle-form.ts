export type SubmitStatus = "idle" | "sending" | "success" | "error";
export type VinStatus = "idle" | "decoding" | "success" | "error";
export type Theme = "dark" | "light";

export type FieldKey =
  | "vin"
  | "year"
  | "make"
  | "model"
  | "engineSize"
  | "transmission"
  | "part"
  | "fullName"
  | "email"
  | "zipCode"
  | "phone";

/** Shape of the response returned by GET /api/vin-decode */
export interface DecodedVinResponse {
  vin: string;
  year: string;
  make: string;
  model: string;
  engineSize: string;
  transmission: string;
  transmissionFound?: boolean;
  source?: string;
  trim?: string;
  bodyClass?: string;
  fuelType?: string;
  message?: string;
}

/** Shape of the response returned by POST /api/inquiry */
export interface InquiryResponse {
  message?: string;
}