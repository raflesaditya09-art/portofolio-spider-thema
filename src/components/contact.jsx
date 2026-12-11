import { useState } from "react";

const EMAIL = "rafles.aditya09@gmail.com";
const WHATSAPP = "+62 858-0566-5207";
const WHATSAPP_LINK = "https://wa.me/6285805665207";

export default function Contact() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    pesan: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { nama, email, pesan } = formData;
    const subject = `Pesan dari ${nama}`;
    const body = `Nama: ${nama}\nEmail: ${email}\n\nPesan:\n${pesan}`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact-sec" id="contact">
      <div className="section-title">
        <h2>Contact Me</h2>
        <p>
          Saya masih dalam proses belajar dan berkembang, tetapi terbuka
          untuk kesempatan dan project yang sesuai. Jika ada ide, kebutuhan,
          atau ingin berkolaborasi, jangan ragu untuk menghubungi saya.
        </p>
      </div>

      <div className="contact-box-wrapper">
        <div className="contact-left">
          <div className="status-badge">
            <span className="dot"></span> SYSTEM STATUS: ONLINE
          </div>
          <div className="contact-info-card">
            <i className="fa-solid fa-envelope"></i>

            <div className="contact-text">
              <small>EMAIL ME</small>
              <p>{EMAIL}</p>
            </div>

            <a href={`mailto:${EMAIL}`} className="contact-action">
              <i className="fa-solid fa-paper-plane"></i>
            </a>
          </div>

          <div className="contact-info-card">
            <i className="fa-brands fa-whatsapp"></i>

            <div className="contact-text">
              <small>CHAT WHATSAPP</small>
              <p>{WHATSAPP}</p>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="contact-action"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </a>
          </div>
        </div>

        <div className="contact-right">
          <h3>
            <i className="fa-solid fa-terminal"></i> INITIATE DATA
            TRANSMISSION
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>
                <i className="fa-regular fa-user"></i> ID Pengirim / Nama
              </label>
              <input
                type="text"
                id="nama"
                placeholder="Masukkan nama Anda..."
                value={formData.nama}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                <i className="fa-regular fa-envelope"></i> Your Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="nama@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Pesan</label>
              <textarea
                id="pesan"
                rows="4"
                placeholder="Tuliskan pesan atau detail proyek..."
                value={formData.pesan}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-submit">
              INISIASI TRANSMISI
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
