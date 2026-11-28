export type InviteStatus =
  | "NOT_SENT"
  | "SENT"
  | "STARTED"
  | "COMPLETED"
  | "EXPIRED"
  | "TERMINATED";

export type ReinviteStatus = "PENDING" | "APPROVED" | "REJECTED";
export type ExtensionRequestStatus = ReinviteStatus;
export type InvitePublicStatus = "VALID" | "EXPIRED" | "USED" | "INVALID";
export type InvitationDeliveryStatus =
  | "PENDING"
  | "SENT"
  | "EXPIRED"
  | "FAILED"
  | "NOT_SENT";

export type InterviewSessionStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "PAUSED"
  | "COMPLETED"
  | "EXPIRED"
  | "TERMINATED";

export type InterviewQuestionSummary = {
  id: string;
  order: number;
  total: number;
  category: string;
  text: string;
  maxDurationSeconds: number;
  deadlineAt: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ApiEnvelope<T> =
  | {
      success: true;
      data: T;
      message?: string;
      code?: string;
      pagination?: Pagination;
    }
  | {
      success: false;
      data?: T;
      message?: string;
      code?: string;
      pagination?: Pagination;
    };

export type InterviewApplication = {
  id: string;
  interviewId: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  invitationDeliveryStatus: InvitationDeliveryStatus | null;
};

export type SendInvitationResult = {
  id: string;
  deliveryStatus: InvitationDeliveryStatus;
  expiresAt: string;
  sentAt: string;
};

export type ExtensionRequest = {
  id: string;
  interviewId: string;
  applicationId?: string;
  jobId?: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  reason: string;
  status: ExtensionRequestStatus;
  requestedAt: string;
  reviewedAt: string | null;
  reviewer: { id: string; fullName: string; email: string } | null;
  decisionNote: string | null;
  invitation?: {
    id: string;
    deliveryStatus: InvitationDeliveryStatus;
    expiresAt: string;
    sentAt: string;
    isResend: boolean;
  };
};

export type InterviewPreview = {
  interviewId: string;
  invitationId: string;
  jobTitle: string;
  companyName: string;
  language: string;
  status: string;
  expiresAt: string;
  candidateName: string;
  requiresOtp: boolean;
  alreadyVerified: boolean;
  canResume: boolean;
};

export type InvitationExpiredPreview = {
  interviewId: string;
  expired: true;
  canRequestNew: boolean;
  jobTitle: string;
  companyName: string;
};

export type RequestOtpResult = {
  emailHint: string;
  expiresInSeconds: number;
};

export type VerifyOtpResult = {
  expiresIn: number;
  interview: {
    id: string;
    status: string;
    startedAt: string | null;
    language: string;
    jobTitle: string;
    companyName: string;
  };
};

export type StartInterviewResult = {
  interview: {
    id: string;
    status: string;
    startedAt: string | null;
    language: string;
    jobTitle: string;
    companyName: string;
  };
};

export type EligibleCandidate = {
  applicationId: string;
  interviewId: string;
  jobId?: string;
  name: string;
  email: string;
  jobTitle: string;
  inviteStatus: InviteStatus;
  deliveryStatus?: InvitationDeliveryStatus | null;
  invitedAt?: string;
};

export type ReinviteRequest = {
  id: string;
  interviewId: string;
  candidate: string;
  jobApplicationId: string;
  jobTitle?: string;
  reason: string;
  requestedAt: string;
  status: ReinviteStatus;
  reviewerNote?: string | null;
  token?: string | null;
};

export type CandidateReinviteStatus = {
  status: ReinviteStatus;
  reason: string;
  requestedAt: string;
  resolvedAt: string | null;
  newToken?: string | null;
  reviewerNote?: string | null;
};

export type InvitePublicInfo = {
  candidateFirstName: string;
  jobTitle: string;
  companyName: string;
  expiresAt: string;
  instructions: string[];
  status: InvitePublicStatus;
};

export type SessionState = {
  sessionId: string;
  status: InterviewSessionStatus;
  currentQuestion: InterviewQuestionSummary;
  answeredQuestionIds: string[];
  serverTime: string;
  interviewDeadlineAt: string;
  startedAt?: string;
};

export type SecurityEvent = {
  type: string;
  occurredAt: string;
  meta?: Record<string, unknown>;
};

export type PublicInterviewTokenPayload = {
  token: string;
  pin: string;
};

export type InterviewAnswerPayload = {
  answer: string;
  submittedAt?: string;
};

export type StartInterviewSessionResponse = {
  session: SessionState;
  message: string;
};

export type MockFailureMode = "expired" | "badpin" | "uploadfail" | "terminate";

/* ───────────── Candidate session API (cookie based) ───────────── */

export type ApiQuestion = {
  id: string;
  order: number;
  category?: string;
  questionText: string;
};

export type StartSessionResult = {
  interviewId: string;
  question: ApiQuestion | null;
  isCompleted: boolean;
};

export type NextQuestionResult = {
  interviewId: string;
  question: ApiQuestion | null;
  isCompleted: boolean;
};

export type SessionInfo = {
  interviewId: string;
  jobTitle: string;
  companyName: string;
  candidateName: string;
  language: string;
  status: string;
  startedAt: string | null;
  canResume: boolean;
  isCompleted: boolean;
};

export type UploadUrlResult = {
  uploadUrl: string;
  storagePath: string;
  token: string;
};

export type SubmitAnswerPayload = {
  durationSeconds: number;
  storageKey: string;
  mimeType: string;
  sizeBytes: number;
};

export type SubmitAnswerResult = {
  interviewId: string;
  questionId: string;
  answerId: string;
  submitted: boolean;
  isCompleted: boolean;
};

/* ───────────── Recruiter: interview results (GET /interviews/results) ───────────── */

export type InterviewProcessingStatus =
  | "candidate_in_progress"
  | "transcribing"
  | "evaluating"
  | "ready"
  | "partial"
  | "failed";

export type InterviewResult = {
  interviewId: string;
  applicationId: string;
  jobId: string;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  status: "IN_PROGRESS" | "COMPLETED";
  startedAt: string | null;
  submittedAt: string | null;
  completedAt: string | null;
  timeTakenSeconds: number | null;
  processingStatus: InterviewProcessingStatus;
  processingLabel: string;
  transcriptionStatus: string | null;
  evaluationStatus: string | null;
  scores: {
    overallScore: number;
    overallMaxScore: number;
    overallPercentage: number;
  } | null;
  feedback: unknown;
  recommendation: string | null;
  evaluatedAt: string | null;
};

/* ───────────── Recruiter: interview report (GET /interviews/applications/:applicationId/report) ───────────── */

export type InterviewRecommendation =
  | "STRONGLY_RECOMMENDED"
  | "RECOMMENDED"
  | "NEUTRAL"
  | "NOT_RECOMMENDED"
  | "STRONGLY_NOT_RECOMMENDED";

export type InterviewReportCriterion = {
  criterion: string;
  description: string | null;
  score: number | null;
  maxScore: number | null;
  reason: string | null;
};

export type InterviewReportQuestion = {
  questionId: string;
  order: number;
  category: string | null;
  question: string;
  /** null when the candidate gave no answer (or it is not transcribed yet) */
  answer: string | null;
  answerStatus: string | null;
  answeredAt: string | null;
  durationSeconds: number | null;
  /** score / percentage are null until the answer is evaluated */
  score: {
    score: number | null;
    maxScore: number | null;
    percentage: number | null;
  };
  evaluationStatus: string | null;
  feedback: string | null;
  strengths: string[];
  improvements: string[];
  evaluatedAt: string | null;
  criteria: InterviewReportCriterion[];
};

export type InterviewReport = {
  interviewId: string;
  applicationId: string;
  job: { id: string; title: string };
  candidate: {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    location: string | null;
    linkedinUrl: string | null;
    portfolioUrl: string | null;
  };
  appliedAt: string | null;
  status: string;
  startedAt: string | null;
  submittedAt: string | null;
  completedAt: string | null;
  /** COMPLETED once evaluation finished; anything else = still processing / partial / failed */
  evaluationStatus: string | null;
  /** all values are null until evaluation is available */
  scores: {
    overallScore: number | null;
    overallMaxScore: number | null;
    overallPercentage: number | null;
  };
  recommendation: InterviewRecommendation | null;
  feedback: string | null;
  evaluatedAt: string | null;
  questions: InterviewReportQuestion[];
};
