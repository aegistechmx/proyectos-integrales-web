import React from "react";
import { createRoot } from "react-dom/client";
import { Globe } from "lucide-react";
import "./styles.css";
import { SECTORS } from "./i18n.js";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, SECTORES_META
} from "./shared.jsx";

function SectoresApp() {
  const { lang, setLang, t, pick } = useLang(SECTORES_META);
  const scrollProgress = useScrollProgress();
  useReveal([lang]);

  return (
    <div className="site-shell">
      <ScrollProgress value={scrollProgress} />

      <Header lang={lang} setLang={setLang} t={t} page="sectores" />

      <main>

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

      <Footer t={t} page="sectores" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<SectoresApp />);
