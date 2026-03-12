"use client";

import { useState } from "react";
import { Eye, Edit2, Trash2, Star } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityDot } from "@/components/ui/PriorityDot";
import { formatDate, isOverdue } from "@/lib/utils";
import type { Application, ApplicationStatus } from "@/types";

interface Props {
  apps: Application[];
  onView: (app: Application) => void;
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
  onTogglePin: (id: string, pinned: boolean) => void;
}

type SortKey = keyof Application;

function Th({ label, sortKey, current, dir, onSort }: {
  label: string; sortKey: SortKey;
  current: SortKey; dir: 1 | -1;
  onSort: (k: SortKey) => void;
}) {
  return (
    <th
      onClick={() => onSort(sortKey)}
      className="px-3 py-2.5 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider cursor-pointer whitespace-nowrap bg-slate-50/80 border-b border-slate-100 select-none hover:text-slate-600"
    >
      {label} {current === sortKey ? (dir === 1 ? "↑" : "↓") : ""}
    </th>
  );
}

export function TableView({ apps, onView, onEdit, onDelete, onStatusChange, onTogglePin }: Props) {
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "createdAt", dir: -1 });

  const sorted = [...apps].sort((a, b) => {
    const va = String(a[sort.key] ?? "");
    const vb = String(b[sort.key] ?? "");
    return va.localeCompare(vb) * sort.dir;
  });

  const handleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s.key === key ? (-s.dir as 1 | -1) : -1 }));

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <table className="w-full border-collapse" style={{ minWidth: 720 }}>
        <thead>
          <tr>
            <Th label="Company" sortKey="company" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Role" sortKey="title" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Status" sortKey="status" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Priority" sortKey="priority" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Platform" sortKey="platform" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Applied" sortKey="dateApplied" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <Th label="Follow-up" sortKey="followUpDate" current={sort.key} dir={sort.dir} onSort={handleSort} />
            <th className="px-3 py-2.5 bg-slate-50/80 border-b border-slate-100" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((a, i) => {
            const overdue = isOverdue(a.followUpDate);
            return (
              <tr
                key={a.id}
                className="group border-b border-slate-50 last:border-0 hover:bg-indigo-50/30 transition-colors"
                style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}
              >
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    {a.pinned && <span className="text-[11px]">⭐</span>}
                    <button onClick={() => onView(a)} className="text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors text-left">
                      {a.company}
                    </button>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs text-slate-500 max-w-[180px] truncate block">{a.title}</span>
                </td>
                <td className="px-3 py-3">
                  <StatusBadge status={a.status} small />
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1.5">
                    <PriorityDot priority={a.priority} />
                    <span className="text-xs text-slate-400">{a.priority}</span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs text-slate-400">{a.platform}</span>
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs text-slate-500">{formatDate(a.dateApplied)}</span>
                </td>
                <td className="px-3 py-3">
                  <span className={`text-xs font-${overdue ? "bold" : "normal"}`} style={{ color: overdue ? "#dc2626" : "#64748b" }}>
                    {a.followUpDate ? `${formatDate(a.followUpDate)}${overdue ? " ⚠" : ""}` : "—"}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-0.5 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onTogglePin(a.id, !a.pinned)} title="Pin" className="p-1.5 rounded-lg hover:bg-amber-50 transition-colors" style={{ color: a.pinned ? "#f59e0b" : "#cbd5e1" }}>
                      <Star size={13} />
                    </button>
                    <button onClick={() => onView(a)} className="p-1.5 rounded-lg text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 transition-colors">
                      <Eye size={13} />
                    </button>
                    <button onClick={() => onEdit(a)} className="p-1.5 rounded-lg text-slate-300 hover:text-slate-600 hover:bg-slate-100 transition-colors">
                      <Edit2 size={13} />
                    </button>
                    <button onClick={() => onDelete(a.id)} className="p-1.5 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {apps.length === 0 && (
        <div className="py-16 text-center">
          <div className="text-4xl mb-3">📋</div>
          <p className="text-sm text-slate-400">No applications found</p>
        </div>
      )}
    </div>
  );
}
