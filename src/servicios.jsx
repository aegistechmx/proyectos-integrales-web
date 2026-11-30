import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Cpu, Globe, Zap } from "lucide-react";
import "./styles.css";
import { SERVICES, SECTORS } from "./i18n.js";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, SERVICIOS_META
} from "./shared.jsx";

function ServiciosApp() {
  const { lang, setLang, t, pick } = useLang(SERVICIOS_META);
  const scrollProgress = useScrollProgress();
  useReveal([lang]);

  return (
    <div className="site-shell">
      <ScrollProgress value={scrollProgress} />

      <Header lang={lang} setLang={setLang} t={t} page="servicios" />

      <main>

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

                    <ul>
                      {pick(service.items).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <a href="/#contacto" aria-label={`${t.consultAria} ${pick(service.title)}`} className="card-arrow">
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

        {/* SECTORES */}
        <section className="sectors-section" id="sectores">
          <div className="section-wrap">

            <div className="section-heading">
              <div>
                <div className="section-kicker">
                  <Globe size={13} /> {t.sectorsKicker}
                </div>
                <h2>
                  {t.sectorsTitleA}<br />
                  <span>{t.sectorsTitleB}</span>
                </h2>
              </div>
              <p>
                {t.sectorsIntro}
              </p>
            </div>

            <div className="sector-grid">
              {SECTORS.map((sector) => {
                const Icon = sector.icon;
                return (
                  <article className="sector-card interactive-card" key={sector.number}>
                    <div className="sector-top">
                      <span>{sector.number}</span>
                    </div>
                    <div className="card-title">
                      <Icon size={24} strokeWidth={1.5} className="card-icon" />
                      <h3>{pick(sector.title)}</h3>
                    </div>
                    <p>{pick(sector.description)}</p>
                  </article>
                );
              })}
            </div>

          </div>
        </section>

      </main>

      <Footer t={t} page="servicios" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<ServiciosApp />);
