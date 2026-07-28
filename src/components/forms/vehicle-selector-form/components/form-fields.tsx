import { memo } from "react";
import { ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cx } from "../lib/vehicle-utils";

interface SelectFieldProps {
  label: string;
  name: string;
  options: readonly string[];
  value?: string;
  onChange?: (value: string) => void;
  filled?: boolean;
  hasError?: boolean;
  errorMessage?: string;
  helperText?: string;
  isDark: boolean;
}

export const SelectField = memo(function SelectField({
  label,
  name,
  options,
  value,
  onChange,
  filled = true,
  hasError = false,
  errorMessage,
  helperText,
  isDark,
}: SelectFieldProps) {
  const errorId = hasError ? `${name}-error` : undefined;
  const helperId = helperText && !hasError ? `${name}-helper` : undefined;

  return (
    <label className="block">
      <span className={cx("mb-[7px] block text-[11px] font-black uppercase leading-none", isDark ? "text-[#d6e2f1]" : "text-[#40506a]")}>
        {label}
      </span>
      <div className="relative">
        <select
          className={cx(
            "h-[34px] w-full appearance-none rounded-[7px] border px-[13px] pr-9 text-[12px] font-medium outline-none transition-all duration-200 focus:ring-2",
            hasError
              ? isDark
                ? "border-amber-300 bg-[#101c2a] text-[#f8fafc] ring-2 ring-amber-400/20 focus:border-amber-300 focus:ring-amber-400/30"
                : "border-amber-500 bg-amber-50 text-[#1e293b] ring-2 ring-amber-300/40 focus:border-amber-500 focus:ring-amber-300/50"
              : isDark
                ? filled
                  ? "border-[#2c3e55] bg-[#101c2a] text-[#d7e3ef] focus:border-[#3b82f6] focus:ring-[#2563eb]/20"
                  : "border-[#2c3e55] bg-[#101c2a] text-[#8d9aab] focus:border-[#3b82f6] focus:ring-[#2563eb]/20"
                : filled
                  ? "border-[#d9e0ea] bg-white text-[#1e293b] focus:border-[#3b82f6] focus:ring-[#bfdbfe]"
                  : "border-[#d9e0ea] bg-white text-[#97a3b4] focus:border-[#3b82f6] focus:ring-[#bfdbfe]",
          )}
          name={name}
          onChange={(event) => onChange?.(event.target.value)}
          required
          value={value}
          aria-invalid={hasError}
          aria-describedby={errorId ?? helperId}
        >
          {options.map((option, index) => (
            <option key={`${option}-${index}`} className="bg-white text-[#1e293b]">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className={cx("pointer-events-none absolute right-[11px] top-1/2 h-4 w-4 -translate-y-1/2", isDark ? "text-[#8fa3bb]" : "text-[#8492a6]")}
        />
      </div>
      {hasError && errorMessage && (
        <span id={errorId} className={cx("mt-1.5 block text-[11px] font-semibold leading-snug", isDark ? "text-amber-100" : "text-amber-700")}>
          {errorMessage}
        </span>
      )}
      {!hasError && helperText && (
        <span
          id={helperId}
          className={cx(
            "mt-1.5 block rounded-md border px-2 py-1 text-[11px] font-semibold leading-snug",
            isDark
              ? "border-amber-300/30 bg-amber-300/10 text-amber-100"
              : "border-amber-200 bg-amber-50 text-amber-800",
          )}
        >
          {helperText}
        </span>
      )}
    </label>
  );
});

interface TextFieldProps {
  label: string;
  name: string;
  onChange?: (value: string) => void;
  placeholder: string;
  required?: boolean;
  type?: string;
  value?: string;
  hasError?: boolean;
  errorMessage?: string;
  icon?: LucideIcon;
  isDark: boolean;
}

export const TextField = memo(function TextField({
  label,
  name,
  onChange,
  placeholder,
  required = true,
  type = "text",
  value,
  hasError = false,
  errorMessage,
  icon: Icon,
  isDark,
}: TextFieldProps) {
  const errorId = hasError ? `${name}-error` : undefined;

  return (
    <label className="block">
      <span className={cx("mb-[7px] block text-[11px] font-black uppercase leading-none", isDark ? "text-[#d6e2f1]" : "text-[#40506a]")}>
        {label}
      </span>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className={cx("pointer-events-none absolute left-[11px] top-1/2 h-3.5 w-3.5 -translate-y-1/2", isDark ? "text-[#8fa3bb]" : "text-[#8b97a8]")}
          />
        )}
        <input
          className={cx(
            "h-[34px] w-full rounded-[7px] border text-[12px] font-medium outline-none transition-all duration-200 placeholder:text-[#8d9aab] focus:ring-2",
            Icon ? "px-[34px] pr-[13px]" : "px-[13px]",
            hasError
              ? isDark
                ? "border-amber-300 bg-[#101c2a] text-[#d7e3ef] ring-2 ring-amber-400/20 focus:border-amber-300 focus:ring-amber-400/30"
                : "border-amber-500 bg-amber-50 text-[#1e293b] ring-2 ring-amber-300/40 focus:border-amber-500 focus:ring-amber-300/50"
              : isDark
                ? "border-[#2c3e55] bg-[#101c2a] text-[#d7e3ef] focus:border-[#3b82f6] focus:ring-[#2563eb]/20"
                : "border-[#d9e0ea] bg-white text-[#1e293b] focus:border-[#3b82f6] focus:ring-[#bfdbfe]",
          )}
          name={name}
          onChange={(event) => onChange?.(event.target.value)}
          placeholder={placeholder}
          required={required}
          type={type}
          value={value}
          aria-invalid={hasError}
          aria-describedby={errorId}
        />
      </div>
      {hasError && errorMessage && (
        <span id={errorId} className={cx("mt-1.5 block text-[11px] font-semibold leading-snug", isDark ? "text-amber-100" : "text-amber-700")}>
          {errorMessage}
        </span>
      )}
    </label>
  );
});
