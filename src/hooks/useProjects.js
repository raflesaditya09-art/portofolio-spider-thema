import { useCallback, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { FALLBACK_PROJECTS } from "../data/projects";

export function useProjects() {
  const [projects, setProjects] = useState(
    isSupabaseConfigured ? [] : FALLBACK_PROJECTS,
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    const { data, error: err } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (err) {
      setError(err.message);
      setProjects(FALLBACK_PROJECTS);
    } else {
      setError("");
      setProjects(data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { projects, loading, error, reload };
}
