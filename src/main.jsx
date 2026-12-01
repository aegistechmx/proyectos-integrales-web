import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Cpu, Activity,
  Globe, Award, ChevronDown
} from "lucide-react";
import "./styles.css";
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
  const { lang, setLang, t } = useLang();
  const scrollProgress = useScrollProgress();

  useReveal([lang]);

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
              <a className="button button-primary button-glow" href="/contacto/?tema=revision">
                {t.heroCta}
                <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="/experiencia/">
                {t.heroSecondary} <ChevronDown size={14} className="icon-bounce" />
              </a>
            </div>

            <p className="hero-offer">{t.heroOffer}</p>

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

        {/* MARCAS */}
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
                <img className="brand-logo-item" src="/logos/nom.svg" alt="NOM" />
                <img className="brand-logo-item brand-logo-item--large" src="/logos/ance.png" alt="ANCE" />
                <img className="brand-logo-item" src="/logos/nec.png" alt="NEC" />
                <img className="brand-logo-item" src="/logos/nfpa.svg" alt="NFPA" />
                <img className="brand-logo-item" src="/logos/industronic.png" alt="Industronic" />
                <img className="brand-logo-item" src="/logos/planelec.png" alt="Planelec" />
                <img className="brand-logo-item" src="/logos/prolec-ge.png" alt="Prolec GE" />
                <img className="brand-logo-item" src="/logos/viakon.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/condumex.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/schneider-electric.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/abb.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/nom.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item brand-logo-item--large" src="/logos/ance.png" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/nec.png" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/nfpa.svg" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/industronic.png" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/planelec.png" alt="" aria-hidden="true" />
                <img className="brand-logo-item" src="/logos/prolec-ge.png" alt="" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* CONFIANZA */}
        <section className="trust-section">
          <div className="section-wrap">
            <span className="section-kicker" style={{ justifyContent: "center" }}>{t.trustKicker}</span>
            <div className="trust-names">
              <span>NAUKA</span>
              <span>MIKOH</span>
            </div>
            <p className="trust-note">{t.trustNote}</p>
          </div>
        </section>

      </main>

      <Footer t={t} page="home" />

      <WhatsAppFloat t={t} />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
