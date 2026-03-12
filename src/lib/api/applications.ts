import { createClient } from "@/lib/supabase/client";
import { rowToApp, appToRow } from "@/lib/utils";
import type {
  Application,
  ApplicationFormData,
  ApplicationStatus,
} from "@/types";

const TABLE = "applications";

// ─── Fetch all for current user ───────────────────────────────────────────────

export async function fetchApplications(): Promise<Application[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(rowToApp);
}

// ─── Create ───────────────────────────────────────────────────────────────────

export async function createApplication(
  form: ApplicationFormData
): Promise<Application> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const row = appToRow(form as Partial<Application>, user.id);

  const { data, error } = await supabase
    .from(TABLE)
    .insert(row)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return rowToApp(data);
}

// ─── Update ───────────────────────────────────────────────────────────────────

export async function updateApplication(
  id: string,
  updates: Partial<ApplicationFormData>
): Promise<Application> {
  const supabase = createClient();
  const row = appToRow(updates as Partial<Application>);
  // Always bump updated_at
  const payload = { ...row, updated_at: new Date().toISOString() };

  const { data, error } = await supabase
    .from(TABLE)
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return rowToApp(data);
}

// ─── Delete ───────────────────────────────────────────────────────────────────

export async function deleteApplication(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// ─── Patch status ─────────────────────────────────────────────────────────────

export async function patchStatus(
  id: string,
  status: ApplicationStatus
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from(TABLE)
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

// ─── Toggle pin ───────────────────────────────────────────────────────────────

export async function togglePin(id: string, pinned: boolean): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from(TABLE)
    .update({ pinned, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
}
