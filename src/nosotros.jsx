import React from "react";
import { createRoot } from "react-dom/client";
import { Activity, Layers } from "lucide-react";
import "./styles.css";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, NOSOTROS_META
} from "./shared.jsx";

function NosotrosApp() {
  const { lang, setLang, t } = useLang(NOSOTROS_META);
  const scrollProgress = useScrollProgress();

  useReveal([lang]);

  return (
    <div className="site-shell">
      <ScrollProgress value={scrollProgress} />

      <Header lang={lang} setLang={setLang} t={t} page="nosotros" />

      <main>

        {/* NOSOTROS (CON DATA CARDS ESTILO CUADRO DE MANDO) */}
        <section className="intro section-wrap" id="nosotros">
          <div className="section-kicker">
            <Layers size={13} /> {t.aboutKicker}
          </div>

          <div className="intro-content intro-content--single">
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
              </div>
            </div>

          </div>
        </section>

        <div className="energy-divider" />

        {/* METODOLOGÍA */}
        <section className="method section-wrap" id="enfoque">
          <div className="section-kicker">
            <Activity size={13} /> {t.philosophyKicker}
          </div>

          <div className="philosophy-only">
            <h2>
              {t.philosophyTitleA}<br />
              <span>{t.philosophyTitleB}</span>
            </h2>
            <p className="philosophy-copy">
              {t.philosophyCopy}
            </p>
          </div>
        </section>

      </main>

      <Footer t={t} page="nosotros" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<NosotrosApp />);
