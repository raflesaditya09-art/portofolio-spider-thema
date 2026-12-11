import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { FALLBACK_SKILL_CATEGORIES, FALLBACK_SKILLS } from "../data/skills";

export function useSkills() {
  const [categories, setCategories] = useState(
    isSupabaseConfigured ? [] : FALLBACK_SKILL_CATEGORIES,
  );
  const [skills, setSkills] = useState(
    isSupabaseConfigured ? [] : FALLBACK_SKILLS,
  );
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    const [c, s] = await Promise.all([
      supabase
        .from("skill_categories")
        .select("*")
        .order("sort_order")
        .order("created_at"),
      supabase
        .from("skills")
        .select("*")
        .order("sort_order")
        .order("created_at"),
    ]);
    const err = c.error || s.error;
    if (err) {
      setError(err.message);
      setCategories(FALLBACK_SKILL_CATEGORIES);
      setSkills(FALLBACK_SKILLS);
    } else {
      setError("");
      setCategories(c.data);
      setSkills(s.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  // Gabungkan: tiap kategori berisi daftar skill-nya
  const grouped = useMemo(
    () =>
      categories
        .map((cat) => ({
          ...cat,
          items: skills.filter((s) => s.category_id === cat.id),
        }))
        .filter((cat) => cat.items.length > 0),
    [categories, skills],
  );

  return { categories, skills, grouped, loading, error, reload };
}
