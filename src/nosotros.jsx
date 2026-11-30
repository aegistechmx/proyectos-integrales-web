import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Activity, Layers, Sparkles } from "lucide-react";
import "./styles.css";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, NOSOTROS_META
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

        {/* METODOLOGÍA */}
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

      </main>

      <Footer t={t} page="nosotros" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<NosotrosApp />);
