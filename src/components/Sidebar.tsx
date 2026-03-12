"use client";

import { LayoutDashboard, LayoutGrid, List, Plus, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import type { ViewMode } from "@/types";

interface Props {
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  onNewApp: () => void;
  totalApps: number;
  overdueCount: number;
}

const NAV = [
  { id: "dashboard" as ViewMode, label: "Dashboard", icon: LayoutDashboard },
  { id: "kanban" as ViewMode, label: "Kanban", icon: LayoutGrid },
  { id: "list" as ViewMode, label: "Applications", icon: List },
];

export function Sidebar({ view, onViewChange, onNewApp, totalApps, overdueCount }: Props) {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-52 bg-white border-r border-slate-100 z-40 py-5">
      {/* Logo */}
      <div className="px-5 pb-5 border-b border-slate-50 mb-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-[0_4px_10px_rgba(79,70,229,0.3)]">
            <span className="text-lg">🛡️</span>
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900 leading-none">CyberTrack</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Job Search HQ</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pt-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium mb-1 transition-all text-left",
                isActive
                  ? "bg-indigo-50 text-indigo-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              )}
            >
              <Icon size={15} />
              {item.label}
              {item.id === "dashboard" && overdueCount > 0 && (
                <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {overdueCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pt-3 border-t border-slate-50">
        <button
          onClick={onNewApp}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-sm font-bold shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:shadow-[0_6px_18px_rgba(79,70,229,0.4)] hover:scale-[1.01] transition-all mb-3"
        >
          <Plus size={14} /> New Application
        </button>
        <div className="text-center text-[11px] text-slate-400 mb-3">
          {totalApps} application{totalApps !== 1 ? "s" : ""} tracked
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <LogOut size={12} /> Sign out
        </button>
      </div>
    </aside>
  );
}
