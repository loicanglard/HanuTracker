"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  fetchApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  patchStatus,
  togglePin,
} from "@/lib/api/applications";
import { filterApplications } from "@/lib/utils";
import type {
  Application,
  ApplicationFilters,
  ApplicationFormData,
  ApplicationStatus,
} from "@/types";

const DEFAULT_FILTERS: ApplicationFilters = {
  search: "",
  status: "all",
  platform: "all",
  priority: "all",
};

export function useApplications() {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ApplicationFilters>(DEFAULT_FILTERS);

  // ─── Load ────────────────────────────────────────────────────────────────

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchApplications();
      setApps(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // ─── Filtered view ───────────────────────────────────────────────────────

  const filtered = useMemo(
    () => filterApplications(apps, filters),
    [apps, filters]
  );

  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.platform !== "all" ||
    filters.priority !== "all";

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  // ─── Create ──────────────────────────────────────────────────────────────

  const create = useCallback(async (form: ApplicationFormData) => {
    const app = await createApplication(form);
    setApps((prev) => [app, ...prev]);
    return app;
  }, []);

  // ─── Update ──────────────────────────────────────────────────────────────

  const update = useCallback(
    async (id: string, updates: Partial<ApplicationFormData>) => {
      const updated = await updateApplication(id, updates);
      setApps((prev) => prev.map((a) => (a.id === id ? updated : a)));
      return updated;
    },
    []
  );

  // ─── Delete ──────────────────────────────────────────────────────────────

  const remove = useCallback(async (id: string) => {
    await deleteApplication(id);
    setApps((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // ─── Status ──────────────────────────────────────────────────────────────

  const changeStatus = useCallback(
    async (id: string, status: ApplicationStatus) => {
      setApps((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
      await patchStatus(id, status);
    },
    []
  );

  // ─── Pin ─────────────────────────────────────────────────────────────────

  const pin = useCallback(async (id: string, pinned: boolean) => {
    setApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, pinned } : a))
    );
    await togglePin(id, pinned);
  }, []);

  return {
    apps,
    filtered,
    loading,
    error,
    filters,
    setFilters,
    hasActiveFilters,
    clearFilters,
    create,
    update,
    remove,
    changeStatus,
    pin,
    reload: load,
  };
}
