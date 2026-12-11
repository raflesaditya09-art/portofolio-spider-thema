export default function About() {
  return (
    <section className="about-sec" id="about">
      <div className="about-card about-card--split">
        <div className="about-photo">
          {/* Ganti src ini dengan path foto kamu sendiri */}
          <img src="/foto/about.jpeg" alt="Foto Rafles Aditya" />

          <span className="photo-badge">
            <i className="fa-solid fa-star"></i>
          </span>
        </div>

        <div className="about-content">
          <h2 className="about-name">
            RAFLES <span className="highlight">ADITYA</span>
          </h2>

          <p className="about-tagline">
            Kekuatan sejati bukan datang dari bakat sejak lahir, tapi dari{" "}
            <span className="accent-red">KONSISTENSI</span> dan{" "}
            <span className="accent-blue">KEMAUAN BELAJAR</span> untuk terus
            berkembang.
          </p>

          <div className="about-body">
            <p>
              Saya adalah mahasiswa Sistem Informasi yang memiliki ketertarikan
              pada teknologi dan pengembangan website. Saat ini saya sedang
              terus belajar dan mengembangkan kemampuan melalui berbagai
              project.
            </p>

            <p>
              Saya percaya bahwa tidak ada orang yang tidak bisa, tetapi hanya
              orang yang belum mencoba. Bagi saya, setiap proses adalah
              kesempatan untuk belajar dan menjadi lebih baik.
            </p>
          </div>

          <div className="info-cards">
            <div className="info-card">
              <small>SEJAK</small>
              <strong>2025+</strong>
            </div>

            <div className="info-card">
              <small>STATUS</small>
              <strong>ON GOING</strong>
            </div>

            <div className="info-card">
              <small>DEDIKASI</small>
              <strong>100%</strong>
            </div>
          </div>

          <div className="about-buttons">
            {/* Tombol Download CV */}
            <a href="#" className="btn-cv">
              Unduh CV <i className="fa-solid fa-download"></i>
            </a>

            {/* Tombol GitHub */}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="btn-github"
            >
              <i className="fa-brands fa-github"></i> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
