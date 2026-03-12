"use client";

import { useState } from "react";
import { useApplications } from "@/hooks/useApplications";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { FiltersBar } from "@/components/FiltersBar";
import { DashboardView } from "@/components/views/DashboardView";
import { TableView } from "@/components/views/TableView";
import { KanbanView } from "@/components/views/KanbanView";
import { AppForm } from "@/components/AppForm";
import { AppDetail } from "@/components/AppDetail";
import { Modal } from "@/components/ui/Modal";
import { isOverdue } from "@/lib/utils";
import type { Application, ApplicationFormData, ApplicationStatus, ViewMode } from "@/types";

export default function TrackerPage() {
  const {
    apps, filtered, loading, error,
    filters, setFilters, hasActiveFilters, clearFilters,
    create, update, remove, changeStatus, pin,
  } = useApplications();

  const [view, setView] = useState<ViewMode>("dashboard");
  const [modal, setModal] = useState<"add" | "edit" | "view" | null>(null);
  const [selected, setSelected] = useState<Application | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const overdueCount = apps.filter((a) => isOverdue(a.followUpDate)).length;

  const openView = (app: Application) => { setSelected(app); setModal("view"); };
  const openEdit = (app: Application) => { setSelected(app); setModal("edit"); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleSave = async (data: ApplicationFormData) => {
    setFormLoading(true);
    try {
      if (selected?.id) {
        await update(selected.id, data);
      } else {
        await create(data);
      }
      closeModal();
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    await remove(id);
    setConfirmDeleteId(null);
    if (modal === "view") closeModal();
  };

  const handleStatusChange = async (id: string, status: ApplicationStatus) => {
    await changeStatus(id, status);
    // Update selected if in view
    if (selected?.id === id) setSelected((s) => s ? { ...s, status } : s);
  };

  const handleTogglePin = async (id: string, pinned: boolean) => {
    await pin(id, pinned);
  };

  // The live app from store (in case it changed while modal is open)
  const liveSelected = selected ? apps.find((a) => a.id === selected.id) ?? selected : null;

  return (
    <div className="min-h-screen">
      <Sidebar
        view={view}
        onViewChange={setView}
        onNewApp={() => { setSelected(null); setModal("add"); }}
        totalApps={apps.length}
        overdueCount={overdueCount}
      />
      <MobileNav
        view={view}
        onViewChange={setView}
        onNewApp={() => { setSelected(null); setModal("add"); }}
      />

      {/* Main content area */}
      <main className="md:ml-52 pt-[60px] md:pt-0 pb-20 md:pb-0 px-4 md:px-8 py-6 md:py-8">
        <div className="max-w-[1100px] mx-auto">

          {/* Error state */}
          {error && (
            <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="flex items-center justify-center py-32">
              <div className="text-center">
                <div className="text-4xl mb-3 animate-pulse">🛡️</div>
                <p className="text-sm text-slate-400">Loading your applications…</p>
              </div>
            </div>
          )}

          {!loading && (
            <>
              {/* Filters (not on dashboard) */}
              {view !== "dashboard" && (
                <FiltersBar
                  filters={filters}
                  onChange={setFilters}
                  onClear={clearFilters}
                  hasActive={hasActiveFilters}
                  count={filtered.length}
                />
              )}

              {/* Views */}
              {view === "dashboard" && (
                <DashboardView
                  apps={apps}
                  onView={openView}
                />
              )}
              {view === "list" && (
                <TableView
                  apps={filtered}
                  onView={openView}
                  onEdit={openEdit}
                  onDelete={(id) => setConfirmDeleteId(id)}
                  onStatusChange={handleStatusChange}
                  onTogglePin={handleTogglePin}
                />
              )}
              {view === "kanban" && (
                <KanbanView
                  apps={filtered}
                  onView={openView}
                  onStatusChange={handleStatusChange}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* ─── Modals ─────────────────────────────────────────────────────── */}

      {/* Add */}
      <Modal open={modal === "add"} onClose={closeModal} wide>
        <AppForm onSave={handleSave} onClose={closeModal} loading={formLoading} />
      </Modal>

      {/* Edit */}
      <Modal open={modal === "edit"} onClose={closeModal} wide>
        {liveSelected && (
          <AppForm
            initial={liveSelected}
            onSave={handleSave}
            onClose={closeModal}
            loading={formLoading}
          />
        )}
      </Modal>

      {/* View detail */}
      <Modal open={modal === "view"} onClose={closeModal} wide>
        {liveSelected && (
          <AppDetail
            app={liveSelected}
            onEdit={(app) => { setSelected(app); setModal("edit"); }}
            onClose={closeModal}
            onStatusChange={handleStatusChange}
          />
        )}
      </Modal>

      {/* Confirm delete */}
      <Modal open={!!confirmDeleteId} onClose={() => setConfirmDeleteId(null)}>
        <div className="p-8 text-center">
          <div className="text-4xl mb-3">🗑️</div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Delete this application?</h3>
          <p className="text-sm text-slate-500 mb-6">This cannot be undone.</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setConfirmDeleteId(null)} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-500 text-sm font-semibold hover:bg-slate-50 transition-colors">
              Cancel
            </button>
            <button onClick={() => confirmDeleteId && handleDelete(confirmDeleteId)} className="px-5 py-2.5 rounded-xl bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-colors">
              Delete
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
