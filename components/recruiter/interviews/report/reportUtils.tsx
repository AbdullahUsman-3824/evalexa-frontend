import type { InterviewReport } from "@/types/interview.types";

export function scoreTone(percentage: number) {
  if (percentage >= 75) {
    return { text: "text-[#0F6E56]", bar: "bg-[#00B37E]", stroke: "#00B37E", soft: "bg-[#E1F5EE]" };
  }
  if (percentage >= 50) {
    return { text: "text-[#854F0B]", bar: "bg-[#FF9500]", stroke: "#FF9500", soft: "bg-[#FFF3E0]" };
  }
  return { text: "text-[#B42332]", bar: "bg-[#E63946]", stroke: "#E63946", soft: "bg-[#FDECEE]" };
}

export function humanize(value: string): string {
  return value
    .toLowerCase()
    .split(/[_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatDuration(seconds: number | null): string {
  if (seconds == null || seconds < 0) return "—";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  if (minutes > 0) return `${minutes} min`;
  return `${seconds}s`;
}

export function formatDateTime(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Seconds between start and submit, or null if either is missing. */
export function secondsBetween(from: string | null, to: string | null): number | null {
  if (!from || !to) return null;
  const diff = (new Date(to).getTime() - new Date(from).getTime()) / 1000;
  return Number.isFinite(diff) && diff >= 0 ? Math.round(diff) : null;
}

export function recommendationTone(value: string | null) {
  const upper = (value ?? "").toUpperCase();
  if (upper === "STRONGLY_NOT_RECOMMENDED") {
    return { label: "Strongly not recommended", box: "bg-[#FBD5D9] text-[#8E1B27]", dot: "bg-[#B42332]" };
  }
  if (upper.includes("NOT")) {
    return { label: "Not recommended", box: "bg-[#FDECEE] text-[#B42332]", dot: "bg-[#E63946]" };
  }
  if (upper.includes("STRONG")) {
    return { label: "Strongly recommended", box: "bg-[#E1F5EE] text-[#0F6E56]", dot: "bg-[#00B37E]" };
  }
  if (upper.includes("RECOMMEND")) {
    return { label: "Recommended", box: "bg-[#E1F5EE] text-[#0F6E56]", dot: "bg-[#00B37E]" };
  }
  if (upper.includes("NEUTRAL")) {
    return { label: "Neutral", box: "bg-[#FFF3E0] text-[#854F0B]", dot: "bg-[#FF9500]" };
  }
  return {
    label: value ? humanize(value) : "No recommendation yet",
    box: "bg-slate-100 text-slate-600",
    dot: "bg-slate-400",
  };
}

export type ReportState = "ready" | "partial" | "processing" | "failed";

/**
 * The API returns COMPLETED interviews even while transcription / evaluation
 * is still running, so the state comes from `evaluationStatus` and the scores.
 */
export function getReportState(report: InterviewReport): ReportState {
  const status = (report.evaluationStatus ?? "").toUpperCase();

  if (status === "COMPLETED") return "ready";
  if (status === "FAILED") return "failed";
  if (status.startsWith("PARTIAL")) return "partial";

  const anyEvaluated = report.questions.some((q) => q.score.score != null);
  return anyEvaluated ? "partial" : "processing";
}