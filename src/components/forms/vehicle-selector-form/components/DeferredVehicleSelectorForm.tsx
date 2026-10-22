"use client";

import dynamic from "next/dynamic";

type DeferredVehicleSelectorFormProps = {
  theme?: "light" | "dark";
  formId?: string;
};

const VehicleSelectorForm = dynamic(() => import("./VehicleSelectorForm"), {
  ssr: true,
});

export default function DeferredVehicleSelectorForm(
  props: DeferredVehicleSelectorFormProps
) {
  return <VehicleSelectorForm {...props} />;
}