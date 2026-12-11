import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isSupabaseConfigured } from "../lib/supabase";

export default function Login() {
  const { user, isAdmin, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user && isAdmin) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const { error: err } = await signIn(email, password);
    setBusy(false);
    if (err) return setError("Email atau password salah.");
    navigate("/admin");
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="status-badge">
          <span className="dot"></span> ADMIN ACCESS
        </div>
        <h2>Login Admin</h2>

        {!isSupabaseConfigured && (
          <p className="auth-error">
            Supabase belum dikonfigurasi. Isi file .env (lihat .env.example).
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">EMAIL</label>
            <input id="email" type="email" required value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="admin@email.com" />
          </div>
          <div className="form-group">
            <label htmlFor="password">PASSWORD</label>
            <input id="password" type="password" required value={password}
              onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          {error && <p className="auth-error">{error}</p>}
          <button className="btn-submit" disabled={busy || !isSupabaseConfigured}>
            {busy ? "MASUK..." : "LOGIN"}
          </button>
        </form>

        {user && !isAdmin && !loading && (
          <p className="auth-error">Akun ini bukan admin, jadi tidak punya akses ubah.</p>
        )}

        <Link to="/" className="auth-back">&larr; Kembali ke portofolio</Link>
      </div>
    </main>
  );
}
