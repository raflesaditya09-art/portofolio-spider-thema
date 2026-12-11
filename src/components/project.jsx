import { Link } from "react-router-dom";
import { useProjects } from "../hooks/useProjects";
import { useAuth } from "../context/AuthContext";

const GITHUB_URL = "https://github.com/raflesaditya09-art";

/* Small radiating web-corner accent */
function WebCorner() {
  return (
    <svg
      className="corner-web-icon"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M40 0L0 40"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />

      <path
        d="M40 10L10 40"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />

      <path
        d="M40 20L20 40"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />

      <path
        d="M24 0Q33 7 40 16"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />

      <path
        d="M12 0Q28 10 40 28"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.35"
      />
    </svg>
  );
}

export default function Project() {
  const { projects, loading } = useProjects();
  const { isAdmin } = useAuth();

  return (
    <section className="project-sec" id="project">
      <div className="section-title">
        <h2>Selected Project</h2>

        <p>
          Berikut beberapa project yang saya kerjakan dalam proses belajar dan
          pengembangan kemampuan saya.
        </p>
      </div>

      {isAdmin && (
        <div className="admin-inline-bar">
          <Link to="/admin" className="btn-project btn-link">
            <i className="fa-solid fa-pen-to-square"></i> Kelola Project
          </Link>
        </div>
      )}

      {loading && <p className="project-empty">Memuat project...</p>}

      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            {/* PROJECT IMAGE */}
            <div className="project-img">
              <span
                className={`project-status status-${project.status.toLowerCase()}`}
              >
                <span className="dot"></span>
                {project.status}
              </span>

              <WebCorner />

              <img src={project.image_url} alt={project.title} />
            </div>

            {/* PROJECT INFO */}
            <div className="project-info">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* TAGS */}
              <div className="project-tags">
                {(project.tags || []).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {/* BUTTON */}
              <div className="project-actions">
                <a
                  href={project.link_url || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-project btn-link"
                >
                  Link{" "}
                  <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>

                <a
                  href="#"
                  className="btn-project btn-detail"
                  data-project={project.id}
                >
                  Detail <i className="fa-solid fa-circle-info"></i>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="project-more">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-github"
        >
          <i className="fa-brands fa-github"></i> Lihat Project Lengkap di
          GitHub
        </a>
      </div>
    </section>
  );
}
