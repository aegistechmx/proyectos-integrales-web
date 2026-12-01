import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Cpu } from "lucide-react";
import "./styles.css";
import { SERVICES } from "./i18n.js";
import {
  useLang, useScrollProgress, useReveal,
  Header, Footer, WhatsAppFloat, ScrollProgress, SERVICIOS_META
} from "./shared.jsx";

function ServiciosApp() {
  const { lang, setLang, t, pick } = useLang(SERVICIOS_META);
  const scrollProgress = useScrollProgress();
  useReveal([lang]);

  const flowRef = useRef(null);
  useEffect(() => {
    const el = flowRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("services-flow--live");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add("services-flow--live");
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

            <div className="service-grid services-flow" ref={flowRef}>
              <div className="services-flow-line" aria-hidden="true">
                <div className="services-flow-line-fill" />
                <span className="services-flow-pulse" />
              </div>
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card interactive-card services-flow-card" key={service.number}>
                    <span className="services-flow-num">{service.number}</span>
                    <div className="services-flow-node">
                      <Icon size={25} strokeWidth={1.5} className="icon-float" />
                    </div>
                    <h3>{pick(service.title)}</h3>
                    <p className="service-lead">{pick(service.lead)}</p>

                    <a href="/contacto/" aria-label={`${t.consultAria} ${pick(service.title)}`} className="card-arrow">
                      <ArrowUpRight size={19} />
                    </a>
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
