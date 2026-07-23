export interface NhtsaVinResult {
  ErrorCode?: string;
  ErrorText?: string;
  ModelYear?: string;
  Make?: string;
  Model?: string;
  Trim?: string;
  DisplacementL?: string;
  EngineCylinders?: string;
  TransmissionStyle?: string;
  TransmissionSpeeds?: string;
  DriveType?: string;
  BodyClass?: string;
  FuelTypePrimary?: string;
}

export interface NhtsaVinResponse {
  Results?: NhtsaVinResult[];
}

export interface NhtsaRawVariable {
  Value: string | null;
  Variable: string;
  VariableId: number;
}

export interface NhtsaRawResponse {
  Results?: NhtsaRawVariable[];
}

/** Transmission-related fields pulled from NHTSA's raw DecodeVin endpoint. */
export interface RawTransmissionInfo {
  transmissionStyle: string;
  driveType: string;
  transmissionSpeeds: string;
}

export interface DecodeThisResponse {
  success: boolean;
  data?: {
    vin?: string;
    make?: string;
    model?: string;
    year?: number;
    trim?: string;
    engine?: string;
    transmission?: string;
    drive_type?: string;
    fuel_type?: string;
    body_style?: string;
  };
}

/** The JSON shape returned by GET /api/vin-decode on success. */
export interface DecodedVehicle {
  vin: string;
  year: string;
  make: string;
  model: string;
  engineSize: string;
  transmission: string;
  transmissionFound: boolean;
  trim: string;
  bodyClass: string;
  fuelType: string;
  source: "NHTSA" | "DecodeThis";
}

/** The JSON shape returned by GET /api/vin-decode on failure. */
export interface DecodeErrorResponse {
  message: string;
}