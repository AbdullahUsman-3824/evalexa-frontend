"use client";

import { ChevronDown, Phone } from "lucide-react";

export interface Country {
  iso: string;
  name: string;
  dial: string; // includes "+"
  example: string; // example national number (no country code)
}

export const DEFAULT_COUNTRY_ISO = "PK";

export const COUNTRIES: Country[] = [
  { iso: "PK", name: "Pakistan", dial: "+92", example: "3001234567" },
  { iso: "US", name: "United States", dial: "+1", example: "2025550147" },
  { iso: "GB", name: "United Kingdom", dial: "+44", example: "7400123456" },
  { iso: "IN", name: "India", dial: "+91", example: "9123456789" },
  { iso: "AE", name: "United Arab Emirates", dial: "+971", example: "501234567" },
  { iso: "SA", name: "Saudi Arabia", dial: "+966", example: "512345678" },
  { iso: "CA", name: "Canada", dial: "+1", example: "4165550123" },
  { iso: "AU", name: "Australia", dial: "+61", example: "412345678" },
  { iso: "DE", name: "Germany", dial: "+49", example: "15123456789" },
  { iso: "FR", name: "France", dial: "+33", example: "612345678" },
  { iso: "IT", name: "Italy", dial: "+39", example: "3123456789" },
  { iso: "ES", name: "Spain", dial: "+34", example: "612345678" },
  { iso: "NL", name: "Netherlands", dial: "+31", example: "612345678" },
  { iso: "TR", name: "Turkey", dial: "+90", example: "5012345678" },
  { iso: "QA", name: "Qatar", dial: "+974", example: "33123456" },
  { iso: "KW", name: "Kuwait", dial: "+965", example: "50012345" },
  { iso: "OM", name: "Oman", dial: "+968", example: "92123456" },
  { iso: "BH", name: "Bahrain", dial: "+973", example: "36001234" },
  { iso: "BD", name: "Bangladesh", dial: "+880", example: "1812345678" },
  { iso: "LK", name: "Sri Lanka", dial: "+94", example: "712345678" },
  { iso: "NP", name: "Nepal", dial: "+977", example: "9812345678" },
  { iso: "AF", name: "Afghanistan", dial: "+93", example: "701234567" },
  { iso: "EG", name: "Egypt", dial: "+20", example: "1001234567" },
  { iso: "NG", name: "Nigeria", dial: "+234", example: "8021234567" },
  { iso: "KE", name: "Kenya", dial: "+254", example: "712345678" },
  { iso: "ZA", name: "South Africa", dial: "+27", example: "821234567" },
  { iso: "MY", name: "Malaysia", dial: "+60", example: "123456789" },
  { iso: "SG", name: "Singapore", dial: "+65", example: "81234567" },
  { iso: "ID", name: "Indonesia", dial: "+62", example: "812345678" },
  { iso: "CN", name: "China", dial: "+86", example: "13123456789" },
  { iso: "JP", name: "Japan", dial: "+81", example: "9012345678" },
  { iso: "KR", name: "South Korea", dial: "+82", example: "1012345678" },
  { iso: "RU", name: "Russia", dial: "+7", example: "9123456789" },
  { iso: "BR", name: "Brazil", dial: "+55", example: "11987654321" },
  { iso: "MX", name: "Mexico", dial: "+52", example: "5512345678" },
];

interface PhoneInputProps {
  label: string;
  countryIso: string;
  onCountryChange: (iso: string) => void;
  value: string; // national number only
  onChange: (value: string) => void;
  error?: string;
  name?: string;
  id?: string;
}

export default function PhoneInput({
  label,
  countryIso,
  onCountryChange,
  value,
  onChange,
  error,
  name,
  id,
}: PhoneInputProps) {
  const country = COUNTRIES.find((c) => c.iso === countryIso) ?? COUNTRIES[0];

  const handleChange = (raw: string) => {
    const cleaned = raw.replace(/[^\d+\s().-]/g, "");

    // If the user pastes a full international number (+92300...), detect the country
    if (cleaned.trim().startsWith("+")) {
      const digits = cleaned.replace(/\D/g, "");
      const currentDial = country.dial.replace("+", "");
      const match = digits.startsWith(currentDial)
        ? country
        : [...COUNTRIES]
            .sort((a, b) => b.dial.length - a.dial.length)
            .find((c) => digits.startsWith(c.dial.replace("+", "")));

      if (match) {
        onCountryChange(match.iso);
        onChange(digits.slice(match.dial.length - 1));
        return;
      }
    }

    onChange(cleaned.replace(/\+/g, ""));
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-midnight mb-2">
        {label}
      </label>

      <div
        className={`flex h-11 w-full items-stretch rounded-lg border bg-white transition-all duration-200 focus-within:ring-2 ${
          error
            ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500/20"
            : "border-slate/30 focus-within:border-primary focus-within:ring-primary/20"
        }`}
      >
        {/* Country code picker (native select laid over a styled label) */}
        <div className="relative flex shrink-0 items-center gap-1.5 border-r border-slate/20 pl-3 pr-2 text-midnight">
          <Phone className="h-5 w-5 text-slate" />
          <span className="whitespace-nowrap text-sm font-medium">
            {country.iso} {country.dial}
          </span>
          <ChevronDown className="h-4 w-4 text-slate" />
          <select
            aria-label="Country code"
            value={country.iso}
            onChange={(e) => onCountryChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            {COUNTRIES.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.name} ({c.dial})
              </option>
            ))}
          </select>
        </div>

        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          name={name}
          id={id}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={country.example}
          className="min-w-0 flex-1 rounded-r-lg bg-transparent px-3 font-sans text-base text-midnight placeholder-slate/50 focus:outline-none"
        />
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-red-500 flex items-center space-x-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}