"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";

type DeferredVehicleSelectorFormProps = {
  theme?: "light" | "dark";
  formId?: string;
};

const VehicleSelectorForm = dynamic(() => import("./VehicleSelectorForm"), {
  ssr: false,
  loading: () => <VehicleSelectorFormShell />,
});

const shellFields = ["VIN (Optional)", "Year", "Make", "Model", "Part", "Engine Size", "Transmission", "Full Name", "Email", "Zip Code", "Phone"];

function VehicleSelectorFormShell() {
  return (
    <div
      aria-label="Vehicle selector loading"
      aria-busy="true"
      className="min-h-[1180px] w-full max-w-[456px] overflow-hidden rounded-[14px] border border-[#23364d] bg-[#0d1b2a]/95 px-[26px] pb-5 pt-[26px] text-white shadow-[0_24px_65px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:min-h-[820px] sm:px-[27px]"
    >
      <div className="mb-[18px] flex items-start gap-[21px]">
        <div className="flex h-[49px] w-[49px] shrink-0 items-center justify-center rounded-full border border-[#2f87f5] text-[#5ea9ff]">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </div>
        <div className="min-w-0 pt-[7px]">
          <p className="text-[25px] font-black leading-none"><span>Find Your </span><span className="text-[#3f99f5]">OEM Part</span></p>
          <p className="mt-2 text-xs text-[#9baabd]">Provide your vehicle details to find the perfect fit.</p>
          <div className="mt-3 h-[3px] w-[54px] rounded-full bg-[#2f87f5]" />
        </div>
      </div>

      <div className="grid gap-x-[15px] gap-y-3 sm:grid-cols-2">
        {shellFields.map((label, index) => (
          <div key={label} className={index === 0 ? "sm:col-span-2" : undefined}>
            <span className="mb-[7px] block text-[11px] font-black uppercase leading-none text-[#d6e2f1]">{label}</span>
            <div className="h-[34px] rounded-[7px] border border-[#2c3e55] bg-[#101c2a]" />
          </div>
        ))}
      </div>

      <div className="mt-4 flex h-[43px] items-center justify-center rounded-[7px] bg-gradient-to-r from-[#18bdeb] via-[#1d97ed] to-[#185ff5] text-xs font-black uppercase">Tap to activate selector</div>
    </div>
  );
}

export default function DeferredVehicleSelectorForm(props: DeferredVehicleSelectorFormProps) {
  const [isReady, setIsReady] = useState(false);
  const activate = useCallback(() => setIsReady(true), []);

  return (
    <div
      aria-label={isReady ? undefined : "Activate vehicle selector"}
      onPointerEnter={activate}
      onPointerDown={activate}
      onFocusCapture={activate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") activate();
      }}
      role={isReady ? undefined : "button"}
      tabIndex={isReady ? undefined : 0}
    >
      {isReady ? <VehicleSelectorForm {...props} /> : <VehicleSelectorFormShell />}
    </div>
  );
}
