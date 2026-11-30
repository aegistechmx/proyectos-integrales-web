/* Componentes y lógica compartidos por todas las páginas del sitio:
   idioma (localStorage pi-lang), barra de progreso de scroll, header,
   footer y flotante de WhatsApp. */
import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { UI } from "./i18n.js";

export const HOME_META = { title: "docTitle", description: "docDescription" };
export const SERVICIOS_META = { title: "servicesDocTitle", description: "servicesDocDescription" };
export const SECTORES_META = { title: "sectorsDocTitle", description: "sectorsDocDescription" };
export const EXPERIENCIA_META = { title: "experienciaDocTitle", description: "experienciaDocDescription" };
export const NOSOTROS_META = { title: "nosotrosDocTitle", description: "nosotrosDocDescription" };
export const CONTACTO_META = { title: "contactoDocTitle", description: "contactoDocDescription" };

export function useLang(metaKeys = HOME_META) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("pi-lang") === "en" ? "en" : "es";
    } catch {
      return "es";
    }
  });

  const t = UI[lang];
  const pick = (obj) => obj[lang];

  useEffect(() => {
    try {
      localStorage.setItem("pi-lang", lang);
    } catch {
      /* localStorage no disponible: el idioma solo vive en esta sesión */
    }
    document.documentElement.lang = t.docLang;
    document.title = t[metaKeys.title];
    const setMeta = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', t[metaKeys.description]);
    setMeta('meta[property="og:description"]', t[metaKeys.description]);
    setMeta('meta[property="og:title"]', t[metaKeys.title]);
    setMeta('meta[property="og:locale"]', t.ogLocale);
    setMeta('meta[name="twitter:title"]', t[metaKeys.title]);
  }, [lang, t, metaKeys]);

  return { lang, setLang, t, pick };
}

/* Barra de progreso de scroll: se llena conforme se baja en la página. */
export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return scrollProgress;
}

export function ScrollProgress({ value }) {
  return (
    <div className="scroll-progress" style={{ width: `${value}%` }} aria-hidden="true" />
  );
}

/* Animación de aparición al hacer scroll (misma que en la página única). */
export function useReveal(deps) {
  useEffect(() => {
    const selectors = [
      ".intro",
      ".section-heading",
      ".interactive-card",
      ".method-step",
      ".cta-content",
      ".data-card"
    ];

    const elements = document.querySelectorAll(selectors.join(","));

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px"
      }
    );

    elements.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 3) * 85}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, deps);
}

/* Encabezado. page: "home" | "servicios" | "sectores" | "experiencia" | "nosotros" | "contacto".
   Todos los enlaces del menú van a las páginas (/nosotros/, /servicios/, /experiencia/, /sectores/, /contacto/).
   En el celular el menú es una barra deslizable (mobile-nav-strip) en vez de hamburguesa. */
export function Header({ lang, setLang, t, page }) {
  const home = page === "home";
  const brandHref = home ? "#inicio" : "/";
  const nav = ["/nosotros/", "/servicios/", "/experiencia/", "/sectores/", "/contacto/"];
  const ctaHref = "/contacto/";
  const stripLinks = [{ href: "/", label: t.navHome }, ...nav.map((href, i) => ({ href, label: t.nav[i] }))];
  const currentHref = home ? "/" : `/${page}/`;

  return (
    <>
      <header className="topbar">
        <a
          className="brand"
          href={brandHref}
          aria-label={t.brandAria}
        >
          <img src="/logo-pi.png" alt="Proyectos Integrales" className="brand-logo" />
          <span className="brand-name">
            PROYECTOS<br />INTEGRALES
          </span>
        </a>

        <nav
          className="nav-links"
          aria-label={t.navAria}
        >
          {nav.map((href, i) => (
            <a key={href} href={href}>{t.nav[i]}</a>
          ))}
        </nav>

        <div className="lang-switch" role="group" aria-label={t.langLabel}>
          <button
            type="button"
            className={lang === "es" ? "active" : ""}
            aria-pressed={lang === "es"}
            onClick={() => setLang("es")}
          >
            ES
          </button>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>

        <a className="nav-cta button-glow" href={ctaHref}>
          <Sparkles size={14} className="icon-pulse" /> {t.navCta} <ArrowUpRight size={16} />
        </a>
      </header>

      <nav className="mobile-nav-strip" aria-label={t.navAria}>
        {stripLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={href === currentHref ? "active" : ""}
            aria-current={href === currentHref ? "page" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}

export function Footer({ t, page }) {
  const brandHref = page === "home" ? "#inicio" : "/";
  return (
    <footer className="footer">
      <a className="brand footer-brand" href={brandHref}>
        <img src="/logo-pi.png" alt="Proyectos Integrales" className="brand-logo" />
        <span className="brand-name">
          PROYECTOS<br />INTEGRALES
        </span>
      </a>

      <span className="footer-motto">
        {t.heroEyebrow}
      </span>

      <span className="copyright">
        © {new Date().getFullYear()} Proyectos Integrales
      </span>
    </footer>
  );
}

export function WhatsAppFloat({ t }) {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/523222456322?text=${t.whatsappText}`}
      target="_blank"
      rel="noreferrer"
      aria-label={t.whatsappAria}
    >
      <MessageCircle size={26} />
    </a>
  );
}
