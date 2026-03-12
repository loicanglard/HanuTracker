import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isToday, isBefore, addDays, parseISO } from "date-fns";
import type { Application, ApplicationRow } from "@/types";
import { STATUSES } from "./constants";

// ─── Tailwind merge helper ────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Date helpers ─────────────────────────────────────────────────────────────

export function todayStr(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function isOverdue(date: string | null): boolean {
  if (!date) return false;
  return isBefore(parseISO(date), new Date()) && !isToday(parseISO(date));
}

export function isDueToday(date: string | null): boolean {
  if (!date) return false;
  return isToday(parseISO(date));
}

export function isDueSoon(date: string | null): boolean {
  if (!date) return false;
  const d = parseISO(date);
  const now = new Date();
  return d >= now && d <= addDays(now, 3);
}

export function formatDate(date: string | null): string {
  if (!date) return "—";
  return format(parseISO(date), "dd/MM/yyyy");
}

export function formatDateRelative(date: string | null): string {
  if (!date) return "—";
  const d = parseISO(date);
  if (isToday(d)) return "Today";
  return format(d, "dd MMM");
}

// ─── Status helpers ───────────────────────────────────────────────────────────

export function getStatus(id: string) {
  return STATUSES.find((s) => s.id === id) ?? STATUSES[0];
}

// ─── DB ↔ Frontend mapping ────────────────────────────────────────────────────

export function rowToApp(row: ApplicationRow): Application {
  return {
    id: row.id,
    userId: row.user_id,
    company: row.company,
    title: row.title,
    type: row.type,
    field: row.field,
    platform: row.platform,
    status: row.status,
    priority: row.priority,
    dateApplied: row.date_applied,
    appUrl: row.app_url,
    companyUrl: row.company_url,
    contactName: row.contact_name,
    contactRole: row.contact_role,
    contactEmail: row.contact_email,
    contactLinkedin: row.contact_linkedin,
    location: row.location,
    workMode: row.work_mode,
    salary: row.salary,
    notes: row.notes,
    nextAction: row.next_action,
    followUpDate: row.follow_up_date,
    tags: row.tags,
    pinned: row.pinned,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function appToRow(
  app: Partial<Application>,
  userId?: string
): Partial<ApplicationRow> {
  const row: Partial<ApplicationRow> = {};
  if (userId) row.user_id = userId;
  if (app.company !== undefined) row.company = app.company;
  if (app.title !== undefined) row.title = app.title;
  if (app.type !== undefined) row.type = app.type;
  if (app.field !== undefined) row.field = app.field;
  if (app.platform !== undefined) row.platform = app.platform;
  if (app.status !== undefined) row.status = app.status;
  if (app.priority !== undefined) row.priority = app.priority;
  if (app.dateApplied !== undefined) row.date_applied = app.dateApplied;
  if (app.appUrl !== undefined) row.app_url = app.appUrl;
  if (app.companyUrl !== undefined) row.company_url = app.companyUrl;
  if (app.contactName !== undefined) row.contact_name = app.contactName;
  if (app.contactRole !== undefined) row.contact_role = app.contactRole;
  if (app.contactEmail !== undefined) row.contact_email = app.contactEmail;
  if (app.contactLinkedin !== undefined) row.contact_linkedin = app.contactLinkedin;
  if (app.location !== undefined) row.location = app.location;
  if (app.workMode !== undefined) row.work_mode = app.workMode;
  if (app.salary !== undefined) row.salary = app.salary;
  if (app.notes !== undefined) row.notes = app.notes;
  if (app.nextAction !== undefined) row.next_action = app.nextAction;
  if (app.followUpDate !== undefined) row.follow_up_date = app.followUpDate;
  if (app.tags !== undefined) row.tags = app.tags;
  if (app.pinned !== undefined) row.pinned = app.pinned;
  return row;
}

// ─── Filter / search ──────────────────────────────────────────────────────────

export function filterApplications(
  apps: Application[],
  filters: import("@/types").ApplicationFilters
): Application[] {
  return apps.filter((a) => {
    if (filters.status !== "all" && a.status !== filters.status) return false;
    if (filters.platform !== "all" && a.platform !== filters.platform) return false;
    if (filters.priority !== "all" && a.priority !== filters.priority) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const haystack = [a.company, a.title, a.notes, a.tags, a.location, a.contactName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
