import type {
  InterviewRecommendation,
  InterviewReport,
  InterviewReportCriterion,
  InterviewReportQuestion,
} from "@/types/interview.types";

/**
 * Maps the response of GET /interviews/applications/:applicationId/report
 * into the InterviewReport type. Nothing is guessed: it only fills safe
 * defaults (null / empty arrays) so the UI never crashes on a missing field.
 */

type Raw = Record<string, unknown>;

const obj = (value: unknown): Raw =>
  value && typeof value === "object" && !Array.isArray(value)
    ? (value as Raw)
    : {};

const str = (value: unknown): string | null =>
  typeof value === "string" && value.trim() ? value.trim() : null;

const num = (value: unknown): number | null => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : null;
};

const strList = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.map(str).filter((item): item is string => item !== null)
    : [];

function normalizeCriterion(item: unknown): InterviewReportCriterion {
  const raw = obj(item);
  return {
    criterion: str(raw.criterion) ?? "Criterion",
    description: str(raw.description),
    score: num(raw.score),
    maxScore: num(raw.maxScore),
    reason: str(raw.reason),
  };
}

function normalizeQuestion(item: unknown, index: number): InterviewReportQuestion {
  const raw = obj(item);
  const score = obj(raw.score);
  const scoreValue = num(score.score);
  const maxScore = num(score.maxScore);

  let percentage = num(score.percentage);
  if (percentage == null && scoreValue != null && maxScore) {
    percentage = (scoreValue / maxScore) * 100;
  }

  return {
    questionId: str(raw.questionId) ?? String(index),
    order: num(raw.order) ?? index + 1,
    category: str(raw.category),
    question: str(raw.question) ?? `Question ${index + 1}`,
    answer: str(raw.answer),
    answerStatus: str(raw.answerStatus),
    answeredAt: str(raw.answeredAt),
    durationSeconds: num(raw.durationSeconds),
    score: { score: scoreValue, maxScore, percentage },
    evaluationStatus: str(raw.evaluationStatus),
    feedback: str(raw.feedback),
    strengths: strList(raw.strengths),
    improvements: strList(raw.improvements),
    evaluatedAt: str(raw.evaluatedAt),
    criteria: Array.isArray(raw.criteria)
      ? raw.criteria.map(normalizeCriterion)
      : [],
  };
}

export function normalizeInterviewReport(payload: unknown): InterviewReport {
  const root = obj(payload);
  const job = obj(root.job);
  const candidate = obj(root.candidate);
  const scores = obj(root.scores);

  const overallScore = num(scores.overallScore);
  const overallMaxScore = num(scores.overallMaxScore);
  let overallPercentage = num(scores.overallPercentage);
  if (overallPercentage == null && overallScore != null && overallMaxScore) {
    overallPercentage = (overallScore / overallMaxScore) * 100;
  }

  // `feedback` is null in the documented example; accept a plain string or
  // an object with a summary, ignore anything else.
  const feedbackObj = obj(root.feedback);
  const feedback =
    str(root.feedback) ?? str(feedbackObj.summary) ?? str(feedbackObj.overall);

  const recommendation = str(root.recommendation);

  return {
    interviewId: str(root.interviewId) ?? "",
    applicationId: str(root.applicationId) ?? "",
    job: { id: str(job.id) ?? "", title: str(job.title) ?? "" },
    candidate: {
      id: str(candidate.id) ?? "",
      fullName: str(candidate.fullName) ?? "Candidate",
      email: str(candidate.email) ?? "",
      phone: str(candidate.phone),
      location: str(candidate.location),
      linkedinUrl: str(candidate.linkedinUrl),
      portfolioUrl: str(candidate.portfolioUrl),
    },
    appliedAt: str(root.appliedAt),
    status: str(root.status) ?? "COMPLETED",
    startedAt: str(root.startedAt),
    submittedAt: str(root.submittedAt),
    completedAt: str(root.completedAt),
    evaluationStatus: str(root.evaluationStatus),
    scores: { overallScore, overallMaxScore, overallPercentage },
    recommendation: recommendation
      ? (recommendation.toUpperCase() as InterviewRecommendation)
      : null,
    feedback,
    evaluatedAt: str(root.evaluatedAt),
    questions: (Array.isArray(root.questions) ? root.questions : [])
      .map(normalizeQuestion)
      .sort((a, b) => a.order - b.order),
  };
}