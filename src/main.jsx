import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Zap, Mail, Phone, MapPin, CheckCircle2, Cpu, Activity,
  Globe, Award, Sparkles, Layers, ChevronDown, ChevronLeft, ChevronRight, Download, Send, X
} from "lucide-react";
import "./styles.css";
import { SERVICES, PROJECTS } from "./i18n.js";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress
} from "./shared.jsx";

/* Número que cuenta hacia arriba cuando entra en pantalla. */
function CountUp({ value, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState("0");
  const format = (n) => n.toLocaleString("es-MX", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(format(value));
      return;
    }
    const el = ref.current;
    if (!el) return;
    let raf;
    let started = false;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(format(value * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, decimals]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function App() {
  const { lang, setLang, t, pick } = useLang();
  const scrollProgress = useScrollProgress();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState("todos");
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

  const filteredProjects = activeFilter === "todos"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeFilter);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i + 1) % filteredProjects.length);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i - 1 + filteredProjects.length) % filteredProjects.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, filteredProjects.length]);

  useReveal([activeFilter, lang]);

  return (
    <div className="site-shell">
      <ScrollProgress value={scrollProgress} />

      <Header lang={lang} setLang={setLang} t={t} page="home" />

      <main>

        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="hero-grid" />

          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              <Cpu size={14} className="icon-spin-slow" /> {t.heroEyebrow}
            </div>

            <h1>
              {t.heroTitleA}{" "}
              <span>{t.heroTitleB}</span>
            </h1>

            <p className="hero-lead">
              {t.heroLead}
            </p>

            <div className="hero-actions">
              <a className="button button-primary button-glow" href="/contacto/">
                {t.heroCta}
                <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#experiencia">
                {t.heroSecondary} <ChevronDown size={14} className="icon-bounce" />
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot" />
              <Globe size={13} /> {t.heroNote}
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label={t.heroVisualAria}
          >
            <img
              className="hero-photo"
              src="/proyecto-mandarina.jpg"
              alt="One&Only Mandarina Private Homes — El Monteón, Riviera Nayarit"
            />
            <div className="hero-photo-overlay" aria-hidden="true" />

            <div className="visual-chip chip-left">
              <Activity size={12} className="icon-pulse" /> MT / BT
              <small>{t.chipLeftSmall}</small>
            </div>

            <div className="visual-chip chip-right">
              <Award size={12} /> PI / ENGINEERING
              <small>{t.chipRightSmall}</small>
            </div>

            <div className="visual-label label-bottom">
              <span>{t.focusLabel}</span>
              <b>{t.labelBottom}</b>
            </div>
          </div>

          <div className="hero-footer">
            <span>{t.heroFooterA}</span>
            <span className="footer-line" />
            <span>{t.heroFooterB}</span>
          </div>
        </section>

        {/* FRANJA DE NÚMEROS */}
        <div className="stats-strip">
          <div className="stats-strip-item">
            <span className="stats-strip-value"><CountUp value={30} /></span>
            <span className="stats-strip-label">{t.dataExperience}</span>
          </div>
          <div className="stats-strip-item">
            <span className="stats-strip-value"><CountUp value={157827} suffix=" m²" /></span>
            <span className="stats-strip-label">{t.dataNorm}</span>
          </div>
          <div className="stats-strip-item">
            <span className="stats-strip-value"><CountUp value={9} decimals={2} suffix=" MVA" /></span>
            <span className="stats-strip-label">{t.dataSpecialty}</span>
          </div>
        </div>

        <div className="energy-divider" />

        {/* NOSOTROS (CON DATA CARDS ESTILO CUADRO DE MANDO) */}
        <section className="intro section-wrap" id="nosotros">
          <div className="section-kicker">
            <Layers size={13} /> {t.aboutKicker}
          </div>

          <div className="intro-content">
            <div>
              <h2>
                {t.aboutTitleA}<br />
                <span>{t.aboutTitleB}</span>
              </h2>

              <div className="intro-text">
                <p>
                  {t.aboutP1}
                </p>
                <p>
                  {t.aboutP2}
                </p>
                <div className="signature">
                  <Sparkles size={16} /> {t.signature}
                </div>
              </div>
            </div>

            {/* TARJETAS DATA CARD TÉCNICAS */}
            <div className="data-cards-grid">
              <div className="data-card">
                <span className="data-card-label">{t.dataExperience}</span>
                <span className="data-card-value"><CountUp value={30} /> <br/><small style={{color: '#999'}}>{t.dataExperienceSub}</small></span>
              </div>

              <div className="data-card">
                <span className="data-card-label">{t.dataNorm}</span>
                <span className="data-card-value"><CountUp value={157827} suffix=" m²" /><br/><small style={{color: '#999'}}>{t.dataNormSub}</small></span>
              </div>

              <div className="data-card">
                <span className="data-card-label">{t.dataSpecialty}</span>
                <span className="data-card-value"><CountUp value={9} decimals={2} suffix=" MVA" /><br/><small style={{color: '#999'}}>{t.dataSpecialtySub}</small></span>
              </div>
            </div>

          </div>
        </section>

        <div className="energy-divider" />

        {/* SERVICIOS */}
        <section className="services-section" id="servicios">
          <div className="section-wrap">

            <div className="section-heading">
              <div>
                <div className="section-kicker">
                  <Cpu size={13} /> {t.servicesKicker}
                </div>
                <h2>
                  {t.servicesTitleA}<br />
                  <span>{t.servicesTitleB}</span>
                </h2>
              </div>

              <p>
                {t.servicesIntro}
              </p>
            </div>

            <div className="service-grid">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card interactive-card" key={service.number}>
                    <div className="service-top">
                      <span>{service.number}</span>
                    </div>

                    <div className="card-title">
                      <Icon size={25} strokeWidth={1.5} className="card-icon" />
                      <h3>{pick(service.title)}</h3>
                    </div>
                    <p className="service-lead">{pick(service.lead)}</p>

                    <a href="/contacto/" aria-label={`${t.consultAria} ${pick(service.title)}`} className="card-arrow">
                      <ArrowUpRight size={19} />
                    </a>
                  </article>
                );
              })}
            </div>

            <div className="service-note">
              <Zap size={17} className="icon-pulse" />
              {t.serviceNote}
            </div>

          </div>
        </section>

        <div className="energy-divider" />

        {/* EXPERIENCIA CON FILTROS */}
        <section className="experience section-wrap" id="experiencia">

          <div className="section-heading experience-heading">
            <div>
              <div className="section-kicker">
                <Award size={13} /> {t.experienceKicker}
              </div>
              <h2>
                {t.experienceTitleA}<br />
                <span>{t.experienceTitleB}</span>
              </h2>
            </div>

            <p>
              {t.experienceIntro}
            </p>
          </div>

          <div className="filter-tabs">
            <button className={`filter-btn ${activeFilter === "todos" ? "active" : ""}`} onClick={() => setActiveFilter("todos")}>
              {t.filterAll}
            </button>
            <button className={`filter-btn ${activeFilter === "residencial" ? "active" : ""}`} onClick={() => setActiveFilter("residencial")}>
              {t.filterResidential}
            </button>
            <button className={`filter-btn ${activeFilter === "comercial" ? "active" : ""}`} onClick={() => setActiveFilter("comercial")}>
              {t.filterCommercial}
            </button>
          </div>

          <div className="project-grid">
            {filteredProjects.map((project, idx) => (
              <article className="project-card interactive-card" key={project.number}>
                {project.image && (
                  <img className="project-image" src={project.image} alt={project.name} loading="lazy" onClick={() => setLightboxIndex(idx)} />
                )}
                <div className="project-number">
                  {project.number}<span>{t.projectSuffix}</span>
                </div>

                <h3>{project.name}</h3>

                <div className="project-location">
                  <MapPin size={13} />
                  {pick(project.location)}
                </div>

                <p>{pick(project.scope)}</p>

                {project.capacity && (
                  <ul className="capacity-list">
                    {pick(project.capacity).map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={13} />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <p className="experience-footnote">
            {t.experienceFootnote}
          </p>

          <div className="portfolio-download">
            <div>
              <h3>{t.portfolioTitle}</h3>
              <p>{t.portfolioText}</p>
            </div>
            <a className="button button-primary" href="/Curriculum-Empresarial-Proyectos-Integrales.pdf" download>
              <Download size={17} /> {t.portfolioBtn}
            </a>
          </div>
        </section>

        {/* BARRA DE MARCAS HOMOLOGADAS */}
        <section className="brands-section">
          <div className="section-wrap">
            <div style={{ textAlign: "center", marginBottom: "25px" }}>
              <span className="section-kicker" style={{ justifyContent: "center" }}>{t.brandsKicker}</span>
            </div>
            <div className="brands-marquee">
              <div className="brands-track">
                <img className="brand-logo-item" src="/logos/viakon.svg" alt="Viakon" />
                <img className="brand-logo-item" src="/logos/condumex.svg" alt="Condumex" />
                <img className="brand-logo-item" src="/logos/schneider-electric.svg" alt="Schneider Electric" />
                <img className="brand-logo-item" src="/logos/abb.svg" alt="ABB" />
                <img className="brand-logo-item" src="/logos/viakon.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/condumex.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/schneider-electric.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/abb.svg" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>


        <div className="energy-divider" />

        {/* FILOSOFÍA */}
        <section className="method section-wrap" id="enfoque">
          <div className="section-kicker">
            <Activity size={13} /> {t.philosophyKicker}
          </div>

          <div className="method-grid">
            <div>
              <h2>
                {t.philosophyTitleA}<br />
                <span>{t.philosophyTitleB}</span>
              </h2>
              <p className="philosophy-copy">
                {t.philosophyCopy}
              </p>
            </div>

            <div className="method-steps">
              <div className="method-step">
                <span>01</span>
                <div>
                  <h3>{t.step1Title}</h3>
                  <p>{t.step1Text}</p>
                </div>
              </div>
              <div className="method-step">
                <span>02</span>
                <div>
                  <h3>{t.step2Title}</h3>
                  <p>{t.step2Text}</p>
                </div>
              </div>
              <div className="method-step">
                <span>03</span>
                <div>
                  <h3>{t.step3Title}</h3>
                  <p>{t.step3Text}</p>
                </div>
              </div>
              <div className="method-step">
                <span>04</span>
                <div>
                  <h3>{t.step4Title}</h3>
                  <p>{t.step4Text}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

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

      <Footer t={t} page="home" />

      {lightboxIndex !== null && filteredProjects[lightboxIndex] && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)} role="dialog" aria-modal="true" aria-label={filteredProjects[lightboxIndex].name}>
          <button type="button" className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label={t.lightboxClose}>
            <X size={28} />
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + filteredProjects.length) % filteredProjects.length); }}
            aria-label={t.lightboxPrev}
          >
            <ChevronLeft size={32} />
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={filteredProjects[lightboxIndex].image} alt={filteredProjects[lightboxIndex].name} />
            <figcaption>
              <strong>{filteredProjects[lightboxIndex].name}</strong>
              <span>{pick(filteredProjects[lightboxIndex].location)}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % filteredProjects.length); }}
            aria-label={t.lightboxNext}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      )}

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
