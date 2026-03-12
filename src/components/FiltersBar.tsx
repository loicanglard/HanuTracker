"use client";

import { Search, X } from "lucide-react";
import { STATUSES, PLATFORMS, PRIORITIES } from "@/lib/constants";
import type { ApplicationFilters } from "@/types";

interface Props {
  filters: ApplicationFilters;
  onChange: (f: ApplicationFilters) => void;
  onClear: () => void;
  hasActive: boolean;
  count: number;
}

const selectCls =
  "px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-500 bg-white cursor-pointer focus:outline-none focus:border-indigo-300 hover:border-slate-300 transition-colors";

export function FiltersBar({ filters, onChange, onClear, hasActive, count }: Props) {
  const set = <K extends keyof ApplicationFilters>(k: K, v: ApplicationFilters[K]) =>
    onChange({ ...filters, [k]: v });

  return (
    <div className="flex flex-wrap gap-2 items-center mb-5">
      {/* Search */}
      <div className="relative flex-1 min-w-[180px]">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          placeholder="Search company, role, tags…"
          className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-sm bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-300 transition-colors"
        />
      </div>

      {/* Status */}
      <select className={selectCls} value={filters.status} onChange={(e) => set("status", e.target.value as never)}>
        <option value="all">All statuses</option>
        {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>

      {/* Platform */}
      <select className={selectCls} value={filters.platform} onChange={(e) => set("platform", e.target.value as never)}>
        <option value="all">All platforms</option>
        {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>

      {/* Priority */}
      <select className={selectCls} value={filters.priority} onChange={(e) => set("priority", e.target.value as never)}>
        <option value="all">All priorities</option>
        {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>

      {/* Clear */}
      {hasActive && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-500 text-xs font-semibold hover:bg-red-100 transition-colors"
        >
          <X size={12} /> Clear
        </button>
      )}

      <span className="text-xs text-slate-400 ml-auto">
        {count} result{count !== 1 ? "s" : ""}
      </span>
    </div>
  );
}
