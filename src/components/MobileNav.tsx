"use client";

import { LayoutDashboard, LayoutGrid, List, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ViewMode } from "@/types";

interface Props {
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  onNewApp: () => void;
}

const NAV = [
  { id: "dashboard" as ViewMode, label: "Dashboard", icon: LayoutDashboard },
  { id: "kanban" as ViewMode, label: "Kanban", icon: LayoutGrid },
  { id: "list" as ViewMode, label: "Apps", icon: List },
];

export function MobileNav({ view, onViewChange, onNewApp }: Props) {
  return (
    <>
      {/* Top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🛡️</span>
          <span className="text-base font-extrabold text-slate-900">CyberTrack</span>
        </div>
        <button
          onClick={onNewApp}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-md"
        >
          <Plus size={13} /> Add
        </button>
      </div>

      {/* Bottom tab bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 flex pb-safe">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors"
              style={{ color: isActive ? "#4f46e5" : "#94a3b8" }}
            >
              <Icon size={18} />
              <span className={cn("text-[10px]", isActive ? "font-bold" : "font-medium")}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
