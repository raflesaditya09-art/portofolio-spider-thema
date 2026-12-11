import { useState } from "react";
import { useProjects } from "../../hooks/useProjects";
import { supabase } from "../../lib/supabase";

const EMPTY = {
  title: "",
  description: "",
  link_url: "",
  tags: "",
  status: "Concept",
  sort_order: 0,
  image_url: "",
};

export default function ProjectManager() {
  const { projects, loading: listLoading, reload } = useProjects();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const reset = () => {
    setForm(EMPTY);
    setEditingId(null);
    setFile(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setFile(null);
    setForm({
      title: p.title,
      description: p.description || "",
      link_url: p.link_url || "",
      tags: (p.tags || []).join(", "),
      status: p.status,
      sort_order: p.sort_order ?? 0,
      image_url: p.image_url || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const uploadImage = async () => {
    const ext = file.name.split(".").pop();
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage
      .from("project-images")
      .upload(path, file);
    if (error) throw error;
    return supabase.storage.from("project-images").getPublicUrl(path).data
      .publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      let image_url = form.image_url;
      if (file) image_url = await uploadImage();

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        link_url: form.link_url.trim() || null,
        tags: form.tags
          .split(",")
          .map((t) => t.trim().toUpperCase())
          .filter(Boolean),
        status: form.status,
        sort_order: Number(form.sort_order) || 0,
        image_url: image_url || null,
      };

      const { error } = editingId
        ? await supabase.from("projects").update(payload).eq("id", editingId)
        : await supabase.from("projects").insert(payload);
      if (error) throw error;

      setMsg(editingId ? "Project diperbarui." : "Project ditambahkan.");
      reset();
      reload();
    } catch (err) {
      setMsg("Gagal: " + err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (p) => {
    if (!window.confirm(`Hapus project "${p.title}"?`)) return;
    const { error } = await supabase.from("projects").delete().eq("id", p.id);
    setMsg(error ? "Gagal hapus: " + error.message : "Project dihapus.");
    reload();
  };

  return (
    <>
      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Project" : "Tambah Project"}</h3>

        <div className="form-group">
          <label>JUDUL</label>
          <input required value={form.title} onChange={set("title")} />
        </div>
        <div className="form-group">
          <label>DESKRIPSI</label>
          <textarea
            rows="3"
            value={form.description}
            onChange={set("description")}
          />
        </div>
        <div className="admin-grid">
          <div className="form-group">
            <label>LINK PROJECT (opsional)</label>
            <input
              type="url"
              value={form.link_url}
              onChange={set("link_url")}
              placeholder="https://..."
            />
          </div>
          <div className="form-group">
            <label>TAG (pisahkan dengan koma)</label>
            <input
              value={form.tags}
              onChange={set("tags")}
              placeholder="HTML, CSS, REACT"
            />
          </div>
          <div className="form-group">
            <label>STATUS</label>
            <select value={form.status} onChange={set("status")}>
              <option>Live</option>
              <option>Prototype</option>
              <option>Concept</option>
            </select>
          </div>
          <div className="form-group">
            <label>URUTAN</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={set("sort_order")}
            />
          </div>
        </div>
        <div className="form-group">
          <label>FOTO PROJECT</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
          {form.image_url && !file && (
            <img className="admin-preview" src={form.image_url} alt="preview" />
          )}
        </div>

        <div className="admin-form-actions">
          <button className="btn-submit" disabled={busy}>
            {busy
              ? "MENYIMPAN..."
              : editingId
                ? "SIMPAN PERUBAHAN"
                : "TAMBAH PROJECT"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-project btn-detail"
              onClick={reset}
            >
              Batal
            </button>
          )}
        </div>
        {msg && <p className="admin-msg">{msg}</p>}
      </form>

      <section className="admin-list">
        <h3>Daftar Project ({projects.length})</h3>
        {listLoading && <p>Memuat...</p>}
        {projects.map((p) => (
          <div className="admin-row" key={p.id}>
            {p.image_url && <img src={p.image_url} alt="" />}
            <div className="admin-row-info">
              <strong>{p.title}</strong>
              <small>
                {p.status} · urutan {p.sort_order}
              </small>
            </div>
            <button
              className="btn-project btn-detail"
              onClick={() => startEdit(p)}
            >
              Edit
            </button>
            <button
              className="btn-project btn-link"
              onClick={() => handleDelete(p)}
            >
              Hapus
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
