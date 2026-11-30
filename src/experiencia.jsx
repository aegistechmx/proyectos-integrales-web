import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Award, MapPin, CheckCircle2, Download, ChevronLeft, ChevronRight, X } from "lucide-react";
import "./styles.css";
import { PROJECTS } from "./i18n.js";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, EXPERIENCIA_META
} from "./shared.jsx";

function ExperienciaApp() {
  const { lang, setLang, t, pick } = useLang(EXPERIENCIA_META);
  const scrollProgress = useScrollProgress();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeFilter, setActiveFilter] = useState("todos");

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

      <Header lang={lang} setLang={setLang} t={t} page="experiencia" />

      <main>

        {/* EXPERIENCIA */}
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

      </main>

      <Footer t={t} page="experiencia" />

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

createRoot(document.getElementById("root")).render(<ExperienciaApp />);
