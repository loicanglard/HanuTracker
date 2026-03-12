import type {
  ApplicationStatus,
  Priority,
  WorkMode,
  OpportunityType,
  Platform,
  Field,
} from "@/types";

export interface StatusConfig {
  id: ApplicationStatus;
  label: string;
  color: string;
  bg: string;
  border: string;
}

export const STATUSES: StatusConfig[] = [
  { id: "wishlist",          label: "Wishlist",           color: "#64748b", bg: "#f1f5f9", border: "#cbd5e1" },
  { id: "to_apply",          label: "To Apply",           color: "#3b82f6", bg: "#eff6ff", border: "#93c5fd" },
  { id: "applied",           label: "Applied",            color: "#6366f1", bg: "#eef2ff", border: "#a5b4fc" },
  { id: "followup",          label: "Follow-up Sent",     color: "#8b5cf6", bg: "#f5f3ff", border: "#c4b5fd" },
  { id: "hr_screen",         label: "HR Screening",       color: "#d97706", bg: "#fffbeb", border: "#fcd34d" },
  { id: "tech_interview",    label: "Tech Interview",     color: "#ea580c", bg: "#fff7ed", border: "#fdba74" },
  { id: "manager_interview", label: "Manager Interview",  color: "#db2777", bg: "#fdf2f8", border: "#f9a8d4" },
  { id: "case_study",        label: "Case Study / Test",  color: "#7c3aed", bg: "#faf5ff", border: "#c4b5fd" },
  { id: "offer",             label: "Offer 🎉",           color: "#059669", bg: "#ecfdf5", border: "#6ee7b7" },
  { id: "rejected",          label: "Rejected",           color: "#dc2626", bg: "#fef2f2", border: "#fca5a5" },
  { id: "archived",          label: "Archived",           color: "#9ca3af", bg: "#f9fafb", border: "#e5e7eb" },
];

export const KANBAN_STATUSES: ApplicationStatus[] = [
  "wishlist", "to_apply", "applied", "followup",
  "hr_screen", "tech_interview", "manager_interview",
  "case_study", "offer", "rejected",
];

export const PLATFORMS: Platform[] = [
  "LinkedIn", "Indeed", "Welcome to the Jungle",
  "Company Website", "Referral", "Email Outreach", "Other",
];

export const PRIORITIES: Priority[] = ["High", "Medium", "Low"];
export const WORK_MODES: WorkMode[] = ["On-site", "Hybrid", "Remote"];
export const OPP_TYPES: OpportunityType[] = ["Apprenticeship", "Internship", "Full-time", "Other"];
export const FIELDS: Field[] = [
  "Cybersecurity", "Networks", "IT", "Cloud", "Consulting", "Development", "Other",
];

export const PRIORITY_COLORS: Record<Priority, string> = {
  High: "#ef4444",
  Medium: "#f59e0b",
  Low: "#94a3b8",
};

export const DEFAULT_FORM_VALUES: Omit<import("@/types").Application, "id" | "userId" | "createdAt" | "updatedAt"> = {
  company: "",
  title: "",
  type: "Apprenticeship",
  field: "Cybersecurity",
  platform: "LinkedIn",
  status: "to_apply",
  priority: "Medium",
  dateApplied: null,
  appUrl: null,
  companyUrl: null,
  contactName: null,
  contactRole: null,
  contactEmail: null,
  contactLinkedin: null,
  location: null,
  workMode: "Hybrid",
  salary: null,
  notes: null,
  nextAction: null,
  followUpDate: null,
  tags: null,
  pinned: false,
};
