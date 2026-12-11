import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ProjectManager from "./admin/ProjectManager";
import SkillManager from "./admin/SkillManager";

export default function Admin() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const [tab, setTab] = useState("project");

  if (loading)
    return (
      <main className="auth-page">
        <p>Memuat...</p>
      </main>
    );
  if (!user || !isAdmin) return <Navigate to="/login" replace />;

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <div className="status-badge">
            <span className="dot"></span> ADMIN PANEL
          </div>
          <h2>Kelola Konten</h2>
          <small>{user.email}</small>
        </div>
        <div className="admin-header-actions">
          <Link to="/" className="btn-project btn-detail">
            Lihat Website
          </Link>
          <button className="btn-project btn-link" onClick={signOut}>
            Logout
          </button>
        </div>
      </header>

      <div className="admin-tabs">
        <button
          className={tab === "project" ? "active" : ""}
          onClick={() => setTab("project")}
        >
          <i className="fa-solid fa-folder-open"></i> Project
        </button>
        <button
          className={tab === "skill" ? "active" : ""}
          onClick={() => setTab("skill")}
        >
          <i className="fa-solid fa-bolt"></i> Skill
        </button>
      </div>

      {tab === "project" ? <ProjectManager /> : <SkillManager />}
    </main>
  );
}
