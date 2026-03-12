// ─── Enums / Literals ─────────────────────────────────────────────────────────

export type ApplicationStatus =
  | "wishlist"
  | "to_apply"
  | "applied"
  | "followup"
  | "hr_screen"
  | "tech_interview"
  | "manager_interview"
  | "case_study"
  | "offer"
  | "rejected"
  | "archived";

export type Priority = "High" | "Medium" | "Low";
export type WorkMode = "On-site" | "Hybrid" | "Remote";
export type OpportunityType = "Apprenticeship" | "Internship" | "Full-time" | "Other";
export type Platform =
  | "LinkedIn"
  | "Indeed"
  | "Welcome to the Jungle"
  | "Company Website"
  | "Referral"
  | "Email Outreach"
  | "Other";

export type Field =
  | "Cybersecurity"
  | "Networks"
  | "IT"
  | "Cloud"
  | "Consulting"
  | "Development"
  | "Other";

// ─── Database row (matches Supabase schema exactly) ───────────────────────────

export interface ApplicationRow {
  id: string;
  user_id: string;
  company: string;
  title: string;
  type: OpportunityType;
  field: Field;
  platform: Platform;
  status: ApplicationStatus;
  priority: Priority;
  date_applied: string | null;
  app_url: string | null;
  company_url: string | null;
  contact_name: string | null;
  contact_role: string | null;
  contact_email: string | null;
  contact_linkedin: string | null;
  location: string | null;
  work_mode: WorkMode;
  salary: string | null;
  notes: string | null;
  next_action: string | null;
  follow_up_date: string | null;
  tags: string | null;
  pinned: boolean;
  created_at: string;
  updated_at: string;
}

// ─── Frontend model (camelCase) ───────────────────────────────────────────────

export interface Application {
  id: string;
  userId: string;
  company: string;
  title: string;
  type: OpportunityType;
  field: Field;
  platform: Platform;
  status: ApplicationStatus;
  priority: Priority;
  dateApplied: string | null;
  appUrl: string | null;
  companyUrl: string | null;
  contactName: string | null;
  contactRole: string | null;
  contactEmail: string | null;
  contactLinkedin: string | null;
  location: string | null;
  workMode: WorkMode;
  salary: string | null;
  notes: string | null;
  nextAction: string | null;
  followUpDate: string | null;
  tags: string | null;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── Form / create input ──────────────────────────────────────────────────────

export type ApplicationFormData = Omit<
  Application,
  "id" | "userId" | "createdAt" | "updatedAt"
>;

// ─── Filters ─────────────────────────────────────────────────────────────────

export interface ApplicationFilters {
  search: string;
  status: ApplicationStatus | "all";
  platform: Platform | "all";
  priority: Priority | "all";
}

// ─── View modes ───────────────────────────────────────────────────────────────

export type ViewMode = "dashboard" | "kanban" | "list";
