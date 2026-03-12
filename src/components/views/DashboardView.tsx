"use client";

import { Zap, Bell, Star } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PriorityDot } from "@/components/ui/PriorityDot";
import { STATUSES } from "@/lib/constants";
import { isOverdue, isDueToday, isDueSoon, formatDate } from "@/lib/utils";
import type { Application } from "@/types";

interface Props {
  apps: Application[];
  onView: (app: Application) => void;
}

function StatCard({ label, value, sub, accent }: { label: string; value: number; sub?: string; accent?: string }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="text-3xl font-extrabold leading-none mb-1" style={{ color: accent ?? "#0f172a" }}>
        {value}
      </div>
      <div className="text-xs font-semibold text-slate-500">{label}</div>
      {sub && <div className="text-[11px] text-slate-400 mt-0.5">{sub}</div>}
    </div>
  );
}

export function DashboardView({ apps, onView }: Props) {
  const total = apps.length;
  const active = apps.filter((a) => !["rejected", "archived", "wishlist"].includes(a.status)).length;
  const offers = apps.filter((a) => a.status === "offer").length;
  const overdueItems = apps.filter((a) => isOverdue(a.followUpDate));
  const todayActions = apps.filter((a) => isDueToday(a.followUpDate) || isOverdue(a.followUpDate));
  const upcoming = apps
    .filter((a) => isDueSoon(a.followUpDate) && !isOverdue(a.followUpDate))
    .sort((a, b) => (a.followUpDate ?? "").localeCompare(b.followUpDate ?? ""));
  const pinned = apps.filter((a) => a.pinned);
  const statusCounts = STATUSES.map((s) => ({
    ...s,
    count: apps.filter((a) => a.status === s.id).length,
  })).filter((s) => s.count > 0);

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Dashboard</h1>
        <p className="text-sm text-slate-400">Your apprenticeship search — at a glance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
        <StatCard label="Total applications" value={total} />
        <StatCard label="Active pipeline" value={active} sub="in progress" />
        <StatCard label="Offers received" value={offers} accent={offers > 0 ? "#059669" : undefined} />
        <StatCard label="Overdue follow-ups" value={overdueItems.length} accent={overdueItems.length > 0 ? "#dc2626" : undefined} />
      </div>

      {/* Urgent */}
      {todayActions.length > 0 && (
        <div className="rounded-2xl p-5 mb-5 border border-red-200 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="flex items-center gap-2 mb-4">
            <Zap size={15} className="text-red-500" />
            <h3 className="text-xs font-bold text-red-500 uppercase tracking-wider">
              Needs action today ({todayActions.length})
            </h3>
          </div>
          <div className="flex flex-col gap-2">
            {todayActions.map((a) => (
              <button
                key={a.id}
                onClick={() => onView(a)}
                className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow text-left w-full"
              >
                <PriorityDot priority={a.priority} />
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-sm text-slate-900">{a.company}</span>
                  <span className="text-xs text-slate-400 ml-2">{a.title}</span>
                </div>
                <span className="text-xs font-semibold text-red-400 flex-shrink-0">
                  {a.nextAction || "Follow up"}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lower grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {upcoming.length > 0 && (
          <div className="bg-white border border-slate-100 rounded-2xl p-5">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Bell size={12} /> Upcoming follow-ups
            </h3>
            <div className="flex flex-col gap-3">
              {upcoming.slice(0, 4).map((a) => (
                <button key={a.id} onClick={() => onView(a)} className="flex justify-between items-start text-left hover:opacity-80 transition-opacity">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{a.company}</div>
                    <div className="text-xs text-slate-400">{a.nextAction || "Follow up"}</div>
                  </div>
                  <span className="text-[11px] font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                    {formatDate(a.followUpDate)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4">Pipeline overview</h3>
          <div className="flex flex-col gap-2">
            {statusCounts.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className="w-12 text-right text-xs font-bold" style={{ color: s.color }}>{s.count}</div>
                <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (s.count / total) * 100 * 2.5)}%`, background: s.color }}
                  />
                </div>
                <div className="text-[10px] text-slate-400 w-28 flex-shrink-0">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div className="bg-white border border-slate-100 rounded-2xl p-5">
          <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Star size={12} /> Pinned applications
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {pinned.map((a) => (
              <button key={a.id} onClick={() => onView(a)} className="text-left bg-slate-50 rounded-xl p-3 hover:bg-slate-100 transition-colors border border-slate-100">
                <div className="font-bold text-sm text-slate-800 mb-1">{a.company}</div>
                <div className="text-xs text-slate-400 mb-2 truncate">{a.title}</div>
                <StatusBadge status={a.status} small />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
