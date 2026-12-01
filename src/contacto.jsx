import React, { useEffect, useState } from "react";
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
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | sent | error
  const [isRevision, setIsRevision] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tema") === "revision") {
      setIsRevision(true);
      setForm((prev) => (prev.mensaje ? prev : { ...prev, mensaje: t.reviewPrefill }));
    }
  }, []);

  const updateForm = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (formStatus !== "idle") setFormStatus("idle");
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`${isRevision ? t.reviewSubject : t.formSubject} - ${form.nombre}${form.empresa ? ` (${form.empresa})` : ""}`);
    const body = encodeURIComponent(
      `${t.formBodyLabels[0]}: ${form.nombre}\n${t.formBodyLabels[1]}: ${form.empresa}\n${t.formBodyLabels[2]}: ${form.contacto}\n\n${form.mensaje}`
    );
    return `mailto:proyectosintegralespv@gmail.com?subject=${subject}&body=${body}`;
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (formStatus === "sending") return;
    setFormStatus("sending");
    const data = new FormData(e.target);
    data.set("_subject", `${isRevision ? t.reviewSubject : t.formSubject} - ${form.nombre}${form.empresa ? ` (${form.empresa})` : ""}`);
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contacto)) data.set("_replyto", form.contacto);
    try {
      const res = await fetch("https://formsubmit.co/ajax/proyectosintegralespv@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json().catch(() => ({}));
      const needsActivation = typeof json.message === "string" && /activation/i.test(json.message);
      if (res.ok && (json.success !== "false" || needsActivation)) {
        setFormStatus("sent");
        setForm({ nombre: "", empresa: "", contacto: "", mensaje: "" });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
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

            {isRevision && (
              <p className="review-scope">{t.reviewScope}</p>
            )}

            <form className="contact-form" action="https://formsubmit.co/proyectosintegralespv@gmail.com" method="POST" onSubmit={submitForm}>
              <input type="hidden" name="_subject" value={isRevision ? t.reviewSubject : t.formSubject} />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="form-honey" tabIndex={-1} autoComplete="off" />
              <div className="form-grid">
                <label>
                  {t.formName}
                  <input type="text" name="Nombre" value={form.nombre} onChange={updateForm("nombre")} placeholder={t.formNamePh} required />
                </label>
                <label>
                  {t.formCompany}
                  <input type="text" name="Empresa / Desarrollo" value={form.empresa} onChange={updateForm("empresa")} placeholder={t.formCompanyPh} />
                </label>
                <label>
                  {t.formContact}
                  <input type="text" name="Contacto" value={form.contacto} onChange={updateForm("contacto")} placeholder={t.formContactPh} required />
                </label>
                <label className="form-full">
                  {t.formMessage}
                  <textarea name="Mensaje" value={form.mensaje} onChange={updateForm("mensaje")} rows={4} placeholder={t.formMessagePh} required />
                </label>
              </div>
              <button className="button button-primary button-glow" type="submit" disabled={formStatus === "sending"}>
                <Send size={16} /> {formStatus === "sending" ? t.formSending : t.formSubmit}
              </button>
              {formStatus === "sent" && (
                <p className="form-note">{t.formNote}</p>
              )}
              {formStatus === "error" && (
                <p className="form-note form-note--error">
                  {t.formError} <a href={mailtoFallback()}>{t.formErrorMailto}</a>
                </p>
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
