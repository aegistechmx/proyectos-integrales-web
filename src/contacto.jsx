import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import "./styles.css";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, CONTACTO_META
} from "./shared.jsx";

function ContactoApp() {
  const { lang, setLang, t } = useLang(CONTACTO_META);
  const scrollProgress = useScrollProgress();
  const [form, setForm] = useState({ nombre: "", empresa: "", contacto: "", mensaje: "" });
  const [formSent, setFormSent] = useState(false);

  const updateForm = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const submitForm = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${t.formSubject} - ${form.nombre}${form.empresa ? ` (${form.empresa})` : ""}`);
    const body = encodeURIComponent(
      `${t.formBodyLabels[0]}: ${form.nombre}\n${t.formBodyLabels[1]}: ${form.empresa}\n${t.formBodyLabels[2]}: ${form.contacto}\n\n${form.mensaje}`
    );
    window.location.href = `mailto:proyectosintegralespv@gmail.com?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  useReveal([lang]);

  return (
    <div className="site-shell">
      <ScrollProgress value={scrollProgress} />

      <Header lang={lang} setLang={setLang} t={t} page="contacto" />

      <main>

        {/* CONTACTO */}
        <section className="cta-section" id="contacto">
          <div className="cta-glow" />

          <div className="section-wrap cta-content">
            <div className="section-kicker">
              <Mail size={13} /> {t.contactKicker}
            </div>

            <h2>
              {t.contactTitleA}<br />
              <span>{t.contactTitleB}</span>
            </h2>

            <p>
              {t.contactIntro}
            </p>

            <form className="contact-form" onSubmit={submitForm}>
              <div className="form-grid">
                <label>
                  {t.formName}
                  <input type="text" value={form.nombre} onChange={updateForm("nombre")} placeholder={t.formNamePh} required />
                </label>
                <label>
                  {t.formCompany}
                  <input type="text" value={form.empresa} onChange={updateForm("empresa")} placeholder={t.formCompanyPh} />
                </label>
                <label>
                  {t.formContact}
                  <input type="text" value={form.contacto} onChange={updateForm("contacto")} placeholder={t.formContactPh} required />
                </label>
                <label className="form-full">
                  {t.formMessage}
                  <textarea value={form.mensaje} onChange={updateForm("mensaje")} rows={4} placeholder={t.formMessagePh} required />
                </label>
              </div>
              <button className="button button-primary button-glow" type="submit">
                <Send size={16} /> {t.formSubmit}
              </button>
              {formSent && (
                <p className="form-note">{t.formNote}</p>
              )}
            </form>

            <div className="contact-details">
              <a href="mailto:proyectosintegralespv@gmail.com">
                <Mail size={17} />
                proyectosintegralespv@gmail.com
              </a>
              <a href="tel:+523222456322">
                <Phone size={17} />
                +52 322 245 6322 · {t.contactCell}
              </a>
              <span>
                <MapPin size={17} />
                {t.contactLocation}
              </span>
            </div>
          </div>
        </section>

      </main>

      <Footer t={t} page="contacto" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ContactoApp />);
