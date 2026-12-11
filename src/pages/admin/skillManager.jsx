import { useState } from "react";
import { useSkills } from "../../hooks/useSkills";
import { supabase } from "../../lib/supabase";

const EMPTY_CAT = { heading: "", icon: "fa-solid fa-code", sort_order: 0 };
const EMPTY_SKILL = {
  category_id: "",
  name: "",
  description: "",
  icon: "fa-solid fa-star",
  level: 50,
  sort_order: 0,
};

const ICON_HELP = "https://fontawesome.com/search?o=r&m=free";

export default function SkillManager() {
  const { categories, skills, error, loading, reload } = useSkills();

  const [cat, setCat] = useState(EMPTY_CAT);
  const [editingCat, setEditingCat] = useState(null);
  const [skill, setSkill] = useState(EMPTY_SKILL);
  const [editingSkill, setEditingSkill] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const setC = (k) => (e) => setCat((f) => ({ ...f, [k]: e.target.value }));
  const setS = (k) => (e) => setSkill((f) => ({ ...f, [k]: e.target.value }));

  const run = async (fn, okText) => {
    setBusy(true);
    setMsg("");
    try {
      const { error: err } = await fn();
      if (err) throw err;
      setMsg(okText);
      reload();
      return true;
    } catch (err) {
      setMsg("Gagal: " + err.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  /* ---------- kategori ---------- */
  const saveCategory = async (e) => {
    e.preventDefault();
    const payload = {
      heading: cat.heading.trim(),
      icon: cat.icon.trim() || "fa-solid fa-code",
      sort_order: Number(cat.sort_order) || 0,
    };
    const ok = await run(
      () =>
        editingCat
          ? supabase
              .from("skill_categories")
              .update(payload)
              .eq("id", editingCat)
          : supabase.from("skill_categories").insert(payload),
      editingCat ? "Kategori diperbarui." : "Kategori ditambahkan.",
    );
    if (ok) {
      setCat(EMPTY_CAT);
      setEditingCat(null);
    }
  };

  const editCategory = (c) => {
    setEditingCat(c.id);
    setCat({ heading: c.heading, icon: c.icon, sort_order: c.sort_order ?? 0 });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteCategory = async (c) => {
    const count = skills.filter((s) => s.category_id === c.id).length;
    if (
      !window.confirm(
        `Hapus kategori "${c.heading}" beserta ${count} skill di dalamnya?`,
      )
    )
      return;
    run(
      () => supabase.from("skill_categories").delete().eq("id", c.id),
      "Kategori dihapus.",
    );
  };

  /* ---------- skill ---------- */
  const saveSkill = async (e) => {
    e.preventDefault();
    if (!skill.category_id) return setMsg("Pilih kategori dulu.");
    const payload = {
      category_id: skill.category_id,
      name: skill.name.trim(),
      description: skill.description.trim(),
      icon: skill.icon.trim() || "fa-solid fa-star",
      level: Math.min(100, Math.max(0, Number(skill.level) || 0)),
      sort_order: Number(skill.sort_order) || 0,
    };
    const ok = await run(
      () =>
        editingSkill
          ? supabase.from("skills").update(payload).eq("id", editingSkill)
          : supabase.from("skills").insert(payload),
      editingSkill ? "Skill diperbarui." : "Skill ditambahkan.",
    );
    if (ok) {
      // kategori dibiarkan terpilih supaya bisa tambah beberapa skill berurutan
      setSkill({ ...EMPTY_SKILL, category_id: skill.category_id });
      setEditingSkill(null);
    }
  };

  const editSkill = (s) => {
    setEditingSkill(s.id);
    setSkill({
      category_id: s.category_id,
      name: s.name,
      description: s.description || "",
      icon: s.icon,
      level: s.level,
      sort_order: s.sort_order ?? 0,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteSkill = (s) => {
    if (!window.confirm(`Hapus skill "${s.name}"?`)) return;
    run(
      () => supabase.from("skills").delete().eq("id", s.id),
      "Skill dihapus.",
    );
  };

  return (
    <>
      {error && (
        <p className="auth-error">
          Tabel skill belum ada atau gagal dimuat ({error}). Jalankan
          supabase/skills.sql di Supabase SQL Editor dulu.
        </p>
      )}
      {msg && <p className="admin-msg">{msg}</p>}

      {/* FORM SKILL */}
      <form className="admin-form" onSubmit={saveSkill}>
        <h3>{editingSkill ? "Edit Skill" : "Tambah Skill"}</h3>
        <div className="admin-grid">
          <div className="form-group">
            <label>KATEGORI</label>
            <select
              required
              value={skill.category_id}
              onChange={setS("category_id")}
            >
              <option value="">-- pilih kategori --</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.heading}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>NAMA SKILL</label>
            <input
              required
              value={skill.name}
              onChange={setS("name")}
              placeholder="Python"
            />
          </div>
          <div className="form-group">
            <label>KETERANGAN SINGKAT</label>
            <input
              value={skill.description}
              onChange={setS("description")}
              placeholder="PROGRAMMING"
            />
          </div>
          <div className="form-group">
            <label>URUTAN</label>
            <input
              type="number"
              value={skill.sort_order}
              onChange={setS("sort_order")}
            />
          </div>
        </div>
        <div className="form-group">
          <label>
            ICON (class Font Awesome){" "}
            <a
              href={ICON_HELP}
              target="_blank"
              rel="noreferrer"
              className="admin-link"
            >
              cari icon
            </a>
          </label>
          <div className="admin-icon-row">
            <input
              value={skill.icon}
              onChange={setS("icon")}
              placeholder="fa-brands fa-python"
            />
            <span className="admin-icon-preview">
              <i className={skill.icon}></i>
            </span>
          </div>
        </div>
        <div className="form-group">
          <label>LEVEL: {skill.level}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={skill.level}
            onChange={setS("level")}
          />
        </div>
        <div className="admin-form-actions">
          <button className="btn-submit" disabled={busy}>
            {busy
              ? "MENYIMPAN..."
              : editingSkill
                ? "SIMPAN PERUBAHAN"
                : "TAMBAH SKILL"}
          </button>
          {editingSkill && (
            <button
              type="button"
              className="btn-project btn-detail"
              onClick={() => {
                setEditingSkill(null);
                setSkill(EMPTY_SKILL);
              }}
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* DAFTAR SKILL PER KATEGORI */}
      <section className="admin-list">
        <h3>Daftar Skill ({skills.length})</h3>
        {loading && <p>Memuat...</p>}
        {categories.map((c) => (
          <div key={c.id} className="admin-skill-group">
            <div className="admin-skill-group-head">
              <strong>
                <i className={c.icon}></i> {c.heading}
              </strong>
              <span>
                <button
                  className="btn-project btn-detail"
                  onClick={() => editCategory(c)}
                >
                  Edit
                </button>
                <button
                  className="btn-project btn-link"
                  onClick={() => deleteCategory(c)}
                >
                  Hapus
                </button>
              </span>
            </div>
            {skills
              .filter((s) => s.category_id === c.id)
              .map((s) => (
                <div className="admin-row" key={s.id}>
                  <span className="admin-icon-preview">
                    <i className={s.icon}></i>
                  </span>
                  <div className="admin-row-info">
                    <strong>{s.name}</strong>
                    <small>
                      {s.description} · {s.level}% · urutan {s.sort_order}
                    </small>
                  </div>
                  <button
                    className="btn-project btn-detail"
                    onClick={() => editSkill(s)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-project btn-link"
                    onClick={() => deleteSkill(s)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
          </div>
        ))}
      </section>

      {/* FORM KATEGORI */}
      <form className="admin-form" onSubmit={saveCategory}>
        <h3>{editingCat ? "Edit Kategori" : "Tambah Kategori Skill"}</h3>
        <div className="admin-grid">
          <div className="form-group">
            <label>NAMA KATEGORI</label>
            <input
              required
              value={cat.heading}
              onChange={setC("heading")}
              placeholder="Programming & Computer Vision"
            />
          </div>
          <div className="form-group">
            <label>URUTAN</label>
            <input
              type="number"
              value={cat.sort_order}
              onChange={setC("sort_order")}
            />
          </div>
        </div>
        <div className="form-group">
          <label>ICON KATEGORI</label>
          <div className="admin-icon-row">
            <input
              value={cat.icon}
              onChange={setC("icon")}
              placeholder="fa-solid fa-brain"
            />
            <span className="admin-icon-preview">
              <i className={cat.icon}></i>
            </span>
          </div>
        </div>
        <div className="admin-form-actions">
          <button className="btn-submit" disabled={busy}>
            {editingCat ? "SIMPAN KATEGORI" : "TAMBAH KATEGORI"}
          </button>
          {editingCat && (
            <button
              type="button"
              className="btn-project btn-detail"
              onClick={() => {
                setEditingCat(null);
                setCat(EMPTY_CAT);
              }}
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </>
  );
}
