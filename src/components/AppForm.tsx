"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  STATUSES, PLATFORMS, PRIORITIES, WORK_MODES, OPP_TYPES, FIELDS, DEFAULT_FORM_VALUES,
} from "@/lib/constants";
import type { Application, ApplicationFormData } from "@/types";

interface Props {
  initial?: Partial<Application>;
  onSave: (data: ApplicationFormData) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

const inputCls =
  "w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white transition-colors placeholder:text-slate-400";

const labelCls = "block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1";

function toFormData(app: Partial<Application>): ApplicationFormData {
  return {
    company: app.company ?? "",
    title: app.title ?? "",
    type: app.type ?? "Apprenticeship",
    field: app.field ?? "Cybersecurity",
    platform: app.platform ?? "LinkedIn",
    status: app.status ?? "to_apply",
    priority: app.priority ?? "Medium",
    dateApplied: app.dateApplied ?? null,
    appUrl: app.appUrl ?? null,
    companyUrl: app.companyUrl ?? null,
    contactName: app.contactName ?? null,
    contactRole: app.contactRole ?? null,
    contactEmail: app.contactEmail ?? null,
    contactLinkedin: app.contactLinkedin ?? null,
    location: app.location ?? null,
    workMode: app.workMode ?? "Hybrid",
    salary: app.salary ?? null,
    notes: app.notes ?? null,
    nextAction: app.nextAction ?? null,
    followUpDate: app.followUpDate ?? null,
    tags: app.tags ?? null,
    pinned: app.pinned ?? false,
  };
}

export function AppForm({ initial, onSave, onClose, loading = false }: Props) {
  const [form, setForm] = useState<ApplicationFormData>(() =>
    toFormData(initial ?? DEFAULT_FORM_VALUES)
  );

  const set = <K extends keyof ApplicationFormData>(k: K, v: ApplicationFormData[K]) =>
    setForm((f) => ({ ...f, [k]: v || null }));

  const handleSubmit = async () => {
    if (!form.company.trim() || !form.title.trim()) return;
    await onSave(form);
  };

  return (
    <div className="p-7">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-extrabold text-slate-900">
          {initial?.id ? "Edit application" : "New application"}
        </h2>
        <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
          <X size={16} />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        {/* Company */}
        <div className="col-span-1">
          <label className={labelCls}>Company <span className="text-red-400">*</span></label>
          <input className={inputCls} value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Thales, Orange CyberDefense…" />
        </div>
        {/* Title */}
        <div className="col-span-1">
          <label className={labelCls}>Job Title <span className="text-red-400">*</span></label>
          <input className={inputCls} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Apprenti Analyste SOC…" />
        </div>

        <div>
          <label className={labelCls}>Type</label>
          <select className={inputCls} value={form.type} onChange={e => set("type", e.target.value as never)}>
            {OPP_TYPES.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Field</label>
          <select className={inputCls} value={form.field} onChange={e => set("field", e.target.value as never)}>
            {FIELDS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div>
          <label className={labelCls}>Platform</label>
          <select className={inputCls} value={form.platform} onChange={e => set("platform", e.target.value as never)}>
            {PLATFORMS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Status</label>
          <select className={inputCls} value={form.status} onChange={e => set("status", e.target.value as never)}>
            {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>

        <div>
          <label className={labelCls}>Priority</label>
          <select className={inputCls} value={form.priority} onChange={e => set("priority", e.target.value as never)}>
            {PRIORITIES.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls}>Date Applied</label>
          <input type="date" className={inputCls} value={form.dateApplied ?? ""} onChange={e => set("dateApplied", e.target.value || null)} />
        </div>

        <div>
          <label className={labelCls}>Location</label>
          <input className={inputCls} value={form.location ?? ""} onChange={e => set("location", e.target.value)} placeholder="Paris, Toulouse…" />
        </div>
        <div>
          <label className={labelCls}>Work Mode</label>
          <select className={inputCls} value={form.workMode} onChange={e => set("workMode", e.target.value as never)}>
            {WORK_MODES.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div>
          <label className={labelCls}>Application URL</label>
          <input type="url" className={inputCls} value={form.appUrl ?? ""} onChange={e => set("appUrl", e.target.value)} placeholder="https://…" />
        </div>
        <div>
          <label className={labelCls}>Company Website</label>
          <input type="url" className={inputCls} value={form.companyUrl ?? ""} onChange={e => set("companyUrl", e.target.value)} placeholder="https://…" />
        </div>

        {/* Section: Contact */}
        <div className="col-span-2 mt-2 pt-4 border-t border-slate-100">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-3">Contact</p>
        </div>

        <div>
          <label className={labelCls}>Name</label>
          <input className={inputCls} value={form.contactName ?? ""} onChange={e => set("contactName", e.target.value)} placeholder="Sophie Martin" />
        </div>
        <div>
          <label className={labelCls}>Role</label>
          <input className={inputCls} value={form.contactRole ?? ""} onChange={e => set("contactRole", e.target.value)} placeholder="HR Manager, CISO…" />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input type="email" className={inputCls} value={form.contactEmail ?? ""} onChange={e => set("contactEmail", e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>LinkedIn</label>
          <input type="url" className={inputCls} value={form.contactLinkedin ?? ""} onChange={e => set("contactLinkedin", e.target.value)} placeholder="https://linkedin.com/in/…" />
        </div>

        {/* Section: Follow-up */}
        <div className="col-span-2 mt-2 pt-4 border-t border-slate-100">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-3">Follow-up & Notes</p>
        </div>

        <div>
          <label className={labelCls}>Next Action</label>
          <input className={inputCls} value={form.nextAction ?? ""} onChange={e => set("nextAction", e.target.value)} placeholder="Relancer, préparer entretien…" />
        </div>
        <div>
          <label className={labelCls}>Follow-up Date</label>
          <input type="date" className={inputCls} value={form.followUpDate ?? ""} onChange={e => set("followUpDate", e.target.value || null)} />
        </div>

        <div>
          <label className={labelCls}>Salary</label>
          <input className={inputCls} value={form.salary ?? ""} onChange={e => set("salary", e.target.value)} placeholder="1200€/mois, TBD…" />
        </div>
        <div>
          <label className={labelCls}>Tags</label>
          <input className={inputCls} value={form.tags ?? ""} onChange={e => set("tags", e.target.value)} placeholder="soc, pentest, startup…" />
        </div>

        <div className="col-span-2">
          <label className={labelCls}>Notes</label>
          <textarea
            className={cn(inputCls, "resize-y font-[inherit]")}
            rows={3}
            value={form.notes ?? ""}
            onChange={e => set("notes", e.target.value)}
            placeholder="Contexte, ressenti, points clés…"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex gap-2.5 justify-end mt-6">
        <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-500 text-sm font-semibold hover:bg-slate-50 transition-colors">
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading || !form.company || !form.title}
          className={cn(
            "px-6 py-2.5 rounded-xl text-white text-sm font-bold transition-all",
            "bg-gradient-to-br from-indigo-600 to-violet-600 shadow-[0_4px_14px_rgba(79,70,229,0.35)]",
            "hover:shadow-[0_6px_20px_rgba(79,70,229,0.45)] hover:scale-[1.01]",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          )}
        >
          {loading ? "Saving…" : initial?.id ? "Save changes" : "Add application"}
        </button>
      </div>
    </div>
  );
}
