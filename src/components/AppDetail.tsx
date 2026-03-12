"use client";

import { X, Edit2, ExternalLink, Mail, MapPin, Briefcase, User, Calendar, Bell, Zap, Tag, DollarSign } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityDot } from "@/components/ui/PriorityDot";
import { STATUSES } from "@/lib/constants";
import { formatDate, isOverdue } from "@/lib/utils";
import type { Application, ApplicationStatus } from "@/types";

interface Props {
  app: Application;
  onEdit: (app: Application) => void;
  onClose: () => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}

function Row({ icon, label, value, href }: { icon: React.ReactNode; label: string; value?: string | null; href?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 items-start py-2.5 border-b border-slate-50 last:border-0">
      <div className="text-slate-300 flex-shrink-0 mt-0.5">{icon}</div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-0.5">{label}</div>
        {href
          ? <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-indigo-500 hover:text-indigo-700 break-all flex items-center gap-1">
              {value} <ExternalLink size={11} />
            </a>
          : <div className="text-sm font-medium text-slate-700 leading-relaxed">{value}</div>
        }
      </div>
    </div>
  );
}

export function AppDetail({ app, onEdit, onClose, onStatusChange }: Props) {
  const overdue = isOverdue(app.followUpDate);

  return (
    <div className="p-7">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <PriorityDot priority={app.priority} />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{app.platform}</span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 leading-tight mb-1">{app.company}</h2>
          <p className="text-sm text-slate-500 font-medium">{app.title}</p>
        </div>
        <div className="flex gap-2 items-center flex-shrink-0">
          <button onClick={() => onEdit(app)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition-colors">
            <Edit2 size={12} /> Edit
          </button>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors">
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Status badges */}
      <div className="flex flex-wrap gap-2 mb-5">
        <StatusBadge status={app.status} />
        {overdue && app.followUpDate && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-500 border border-red-200">
            ⚠ Follow-up overdue
          </span>
        )}
        {app.pinned && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-500 border border-amber-200">
            ⭐ Pinned
          </span>
        )}
      </div>

      {/* Status change */}
      <div className="mb-5">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">Change Status</p>
        <div className="flex flex-wrap gap-1.5">
          {STATUSES.map((s) => (
            <button
              key={s.id}
              onClick={() => onStatusChange(app.id, s.id as ApplicationStatus)}
              style={{
                background: app.status === s.id ? s.bg : undefined,
                color: app.status === s.id ? s.color : undefined,
                borderColor: app.status === s.id ? s.border : undefined,
              }}
              className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-slate-200 text-slate-400 hover:border-slate-300 transition-all cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Detail rows */}
      <div className="mb-4">
        <Row icon={<Briefcase size={13} />} label="Type" value={`${app.type} · ${app.field}`} />
        <Row icon={<Calendar size={13} />} label="Applied" value={formatDate(app.dateApplied)} />
        <Row icon={<Bell size={13} />} label="Follow-up" value={app.followUpDate ? `${formatDate(app.followUpDate)}${overdue ? " — OVERDUE" : ""}` : null} />
        <Row icon={<Zap size={13} />} label="Next Action" value={app.nextAction} />
        <Row icon={<User size={13} />} label="Contact" value={app.contactName ? `${app.contactName}${app.contactRole ? ` · ${app.contactRole}` : ""}` : null} />
        <Row icon={<Mail size={13} />} label="Contact Email" value={app.contactEmail} href={app.contactEmail ? `mailto:${app.contactEmail}` : undefined} />
        <Row icon={<ExternalLink size={13} />} label="Contact LinkedIn" value={app.contactLinkedin ? "View profile" : null} href={app.contactLinkedin ?? undefined} />
        <Row icon={<MapPin size={13} />} label="Location" value={app.location ? `${app.location} · ${app.workMode}` : null} />
        <Row icon={<DollarSign size={13} />} label="Salary" value={app.salary} />
        <Row icon={<ExternalLink size={13} />} label="Application URL" value={app.appUrl ? "Open listing" : null} href={app.appUrl ?? undefined} />
        <Row icon={<ExternalLink size={13} />} label="Company Website" value={app.companyUrl ? "Visit website" : null} href={app.companyUrl ?? undefined} />
        <Row icon={<Tag size={13} />} label="Tags" value={app.tags} />
      </div>

      {/* Notes */}
      {app.notes && (
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">Notes</p>
          <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{app.notes}</p>
        </div>
      )}
    </div>
  );
}
