import profileImg from "../assets/image.png";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="bg-text-wrapper">
        <svg
          className="bg-text-svg"
          viewBox="0 0 1200 260"
          preserveAspectRatio="xMidYMid meet"
        >
          <path id="curve" d="M -50 220 Q 600 10 1250 220" fill="none" />
          <text className="bg-text-curved">
            <textPath href="#curve" startOffset="50%" textAnchor="middle">
              PORTOFOLIO
            </textPath>
          </text>
        </svg>
        <span className="my-badge">MY</span>
      </div>

      <div className="content">
        <div className="hero-text">
          <div className="greeting">Hello, I'm</div>
          <h1>RAFLES ADITYA</h1>
          <div className="title-job">Web Designer & UI/UX Creator</div>
          <p>
            Saya seorang mahasiswa Sistem Informasi yang sedang mengembangkan
            kemampuan coding dan membangun pengalaman web yang berfokus pada
            pengguna.
          </p>
          <div className="location">
            <span className="dot-red"></span>
            Available Worldwide
          </div>
        </div>

        {/* FOTO */}
        <div className="center-img">
          <img src={profileImg} className="original-img" alt="Rafles Aditya" />
        </div>

        <div className="right-col">
          <div className="badge-container">
            <div className="star-icon">✦</div>
            <span>Keep Learning, Keep Growing.</span>
          </div>

          <div className="stats">
            <div className="stat-item">
              <div className="number">1+</div>
              <div className="label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="number">10+</div>
              <div className="label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="number">☆☆☆☆</div>
              <div className="label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>

      <div className="ticker-strip">
        <div className="ticker-track">
          <span>WEB DEVELOPER</span>
          <span>•</span>
          <span>UI/UX DESIGNER</span>
          <span>•</span>
          <span>FRONTEND ENTHUSIAST</span>
          <span>•</span>
          <span>WEB DEVELOPER</span>
          <span>•</span>
          <span>UI/UX DESIGNER</span>
          <span>•</span>
          <span>FRONTEND ENTHUSIAST</span>
          <span>•</span>
        </div>
      </div>
    </section>
  );
}
