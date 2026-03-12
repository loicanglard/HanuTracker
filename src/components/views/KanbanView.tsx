"use client";

import { STATUSES, KANBAN_STATUSES } from "@/lib/constants";
import { formatDate, isOverdue } from "@/lib/utils";
import { PriorityDot } from "@/components/ui/PriorityDot";
import type { Application, ApplicationStatus } from "@/types";

interface Props {
  apps: Application[];
  onView: (app: Application) => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}

export function KanbanView({ apps, onView }: Props) {
  const columns = KANBAN_STATUSES.map((id) => {
    const config = STATUSES.find((s) => s.id === id)!;
    return { ...config, apps: apps.filter((a) => a.status === id) };
  });

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex gap-3 items-start" style={{ minWidth: "max-content" }}>
        {columns.map((col) => (
          <div key={col.id} className="w-52 flex-shrink-0">
            {/* Column header */}
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{col.label}</span>
              </div>
              <span
                className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                style={{ color: col.color, background: col.bg }}
              >
                {col.apps.length}
              </span>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2 min-h-[80px]">
              {col.apps.map((a) => {
                const overdue = isOverdue(a.followUpDate);
                return (
                  <button
                    key={a.id}
                    onClick={() => onView(a)}
                    className="bg-white rounded-xl p-3.5 text-left border transition-all hover:-translate-y-0.5 hover:shadow-md w-full"
                    style={{ borderColor: overdue ? "#fca5a5" : "#f1f5f9" }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-[13px] font-bold text-slate-900 leading-tight">{a.company}</span>
                      <PriorityDot priority={a.priority} />
                    </div>
                    <div className="text-[11px] text-slate-400 mb-2.5 leading-snug">{a.title}</div>
                    {a.nextAction && (
                      <div className="text-[10px] text-violet-600 bg-violet-50 px-2 py-1 rounded-md mb-2 leading-snug">
                        → {a.nextAction}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-300">{a.platform}</span>
                      {a.followUpDate && (
                        <span className="text-[10px] font-semibold" style={{ color: overdue ? "#dc2626" : "#94a3b8" }}>
                          {formatDate(a.followUpDate)}{overdue ? " ⚠" : ""}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

              {col.apps.length === 0 && (
                <div className="border-[1.5px] border-dashed border-slate-200 rounded-xl py-5 text-center">
                  <span className="text-[11px] text-slate-300">Empty</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
