"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface BackButtonProps {
  /** Where to go if there is no browser history (e.g. page opened in a new tab) */
  fallbackHref: string;
  label?: string;
  variant?: "light" | "dark";
  className?: string;
}

export default function BackButton({
  fallbackHref,
  label = "Back",
  variant = "light",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  const colors =
    variant === "dark"
      ? "text-white/70 hover:text-white"
      : "text-slate hover:text-midnight";

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${colors} ${className}`}
    >
      <ArrowLeft className="h-4 w-4" />
      {label}
    </button>
  );
}