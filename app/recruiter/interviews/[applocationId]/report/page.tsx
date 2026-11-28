"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import Toast from "@/components/ui/Toast";
import HireConfirmModal from "@/components/recruiter/interviews/HireConfirmModal";
import InterviewReportView from "@/components/recruiter/interviews/report/InterviewReportView";
import { InterviewApiError } from "@/lib/interview-client";
import { getInterviewReport } from "@/services/interview.service";
import {
  getAllHiredApplicationIds,
  hireCandidate,
} from "@/services/application.service";
import type { InterviewReport } from "@/types/interview.types";

type ToastType = "success" | "error" | "info";

export default function InterviewReportPage() {
  // The folder is named [applicationId]; falling back to the first param keeps
  // the page working if the folder is ever renamed.
  const params = useParams<Record<string, string | string[]>>();
  const rawId = params
    ? (params.applicationId ?? Object.values(params)[0])
    : undefined;
  const applicationId = Array.isArray(rawId) ? rawId[0] : rawId;

  const [report, setReport] = useState<InterviewReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isHired, setIsHired] = useState(false);
  const [showHireModal, setShowHireModal] = useState(false);
  const [isHiring, setIsHiring] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
    visible: boolean;
  }>({ message: "", type: "success", visible: false });

  const showToast = useCallback((message: string, type: ToastType) => {
    setToast({ message, type, visible: true });
  }, []);

  const closeToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  useEffect(() => {
    if (!applicationId) {
      setError("Missing application id in the URL.");
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    // Safety net: never spin forever, even if a request hangs.
    const timer = window.setTimeout(() => {
      if (cancelled) return;
      setError("Loading the report timed out. Please try again.");
      setIsLoading(false);
    }, 20_000);

    getInterviewReport(applicationId)
      .then((data) => {
        if (cancelled) return;
        setError(null);
        setReport(data);
        setIsLoading(false);

        // Background check: must never block or break the report.
        getAllHiredApplicationIds()
          .then((hired) => {
            if (!cancelled && hired.has(data.applicationId)) setIsHired(true);
          })
          .catch(() => undefined);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to load interview report", err);
        setError(
          err instanceof InterviewApiError && err.status === 404
            ? "No completed interview was found for this application yet."
            : err instanceof Error
              ? err.message
              : "Unable to load the report.",
        );
        setIsLoading(false);
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [applicationId]);

  const handleConfirmHire = useCallback(
    async (sendEmail: boolean) => {
      if (!report || isHiring) return;

      setIsHiring(true);
      try {
        await hireCandidate(report.applicationId, sendEmail);
        setIsHired(true);
        setShowHireModal(false);
        showToast(
          `${report.candidate.fullName} has been marked as hired.`,
          "success",
        );
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : "Unable to hire this candidate.",
          "error",
        );
      } finally {
        setIsHiring(false);
      }
    },
    [report, isHiring, showToast],
  );

  return (
    <div className="min-h-screen bg-[#F4F7FF] p-6">
      <div className="mx-auto max-w-4xl">
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-24 text-sm text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading report…
          </div>
        ) : error || !report ? (
          <div className="rounded-xl border border-[#E63946]/30 bg-[#FDECEE] p-6 text-sm font-medium text-[#B42332]">
            {error ?? "Report not found."}
          </div>
        ) : (
          <InterviewReportView
            report={report}
            isHired={isHired}
            onHire={() => setShowHireModal(true)}
          />
        )}
      </div>

      {showHireModal && report && (
        <HireConfirmModal
          key={report.applicationId}
          candidateName={report.candidate.fullName}
          jobTitle={report.job.title}
          isSubmitting={isHiring}
          onCancel={() => setShowHireModal(false)}
          onConfirm={(sendEmail) => void handleConfirmHire(sendEmail)}
        />
      )}

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={closeToast}
      />
    </div>
  );
}