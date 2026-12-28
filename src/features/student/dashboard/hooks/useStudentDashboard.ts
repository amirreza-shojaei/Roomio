"use client";
import { useCallback, useEffect, useState } from "react";
import { dashboardApi } from "../api/dashboardApi";
import type { StudentDashboard } from "../types/dashboard.types";
export function useStudentDashboard() {
  const [dashboard, setDashboard] = useState<StudentDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const refresh = useCallback(() => setReloadKey(value => value + 1), []);
  useEffect(() => {
    let active = true;
    setLoading(true);
    dashboardApi.getOverview().then(result => { if (active) { setDashboard(result); setError(null); } })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : "دریافت اطلاعات داشبورد ناموفق بود."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [reloadKey]);
  return { dashboard, loading, error, refresh };
}
