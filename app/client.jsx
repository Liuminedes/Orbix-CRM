"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV, FOOTER, SAMPLE_LABEL } from "./content";
import { DEMO_URL } from "./orbix.config";

/* reducedMotion="user" apaga los fade/translate de Reveal si el sistema pide menos movimiento. */
export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* Isotipo de Orbix (marca-orbix/svg). El borde del punto usa el fondo actual para verse bien en ambos temas. */
export function OrbixMark({ size = 26 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <circle cx="60" cy="60" r="38" fill="none" stroke="#8B5CF6" strokeWidth="9" />
      <path d="M34 87 L23 108 L50 97 Z" fill="#8B5CF6" />
      <circle cx="60" cy="60" r="10" fill="#C4B5FD" />
      <circle cx="87" cy="33" r="9" fill="#00D4FF" stroke="var(--bg)" strokeWidth="4" />
    </svg>
  );
}

/* Logotipo de Orbix: la "o" es la órbita con su satélite; las letras toman el color del texto. */
export function OrbixWordmark({ height = 22 }) {
  return (
    <svg viewBox="0 30 520 180" height={height} width={(height * 520) / 180} role="img" aria-label="Orbix">
      <defs>
        <linearGradient id="orbix-og" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round">
        <circle cx="52" cy="152" r="41" stroke="url(#orbix-og)" />
        <path d="M136 110V196M136 150C136 124 154 110 182 110" />
        <path d="M226 46V196" />
        <circle cx="268" cy="153" r="42" />
        <path d="M360 110V196" />
        <path d="M412 110L494 196M494 110L412 196" />
      </g>
      <circle cx="81" cy="123" r="11.5" fill="#22d3ee" stroke="var(--bg)" strokeWidth="9" />
      <circle cx="360" cy="62" r="15" fill="#22d3ee" />
    </svg>
  );
}

const IMG_W = 2880;
const IMG_H = 1800;

/*
 * Captura real dentro de un marco de ventana. `crop` = {x, y, w, h} en fracciones de la imagen:
 * se recorta solo con CSS (contenedor con overflow oculto), la imagen no se toca.
 */
export function Shot({ src, alt, priority = false, crop, sizes }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, -24]);

  const c = crop || { x: 0, y: 0, w: 1, h: 1 };
  const aspect = `${c.w * IMG_W} / ${c.h * IMG_H}`;
  // Recortada, la imagen se pinta más ancha que el marco: pedimos un archivo proporcionalmente mayor.
  const imgSizes = sizes || `(min-width: 1024px) ${Math.round(60 / c.w)}vw, ${Math.round(100 / c.w)}vw`;

  return (
    <motion.figure ref={ref} style={{ y }} className="m-0">
      <div className="overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-frame shadow-[var(--shadow)]">
        <div className="flex items-center gap-1.5 px-4 h-8 md:h-9" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
          <span className="size-2.5 rounded-full bg-fg/15" />
        </div>
        <div className="relative overflow-hidden bg-white" style={{ aspectRatio: aspect }}>
          <Image
            src={src}
            alt={alt}
            width={IMG_W}
            height={IMG_H}
            priority={priority}
            sizes={imgSizes}
            className="absolute max-w-none h-auto"
            style={{
              width: `${100 / c.w}%`,
              left: `${(-c.x / c.w) * 100}%`,
              top: `${(-c.y / c.h) * 100}%`,
            }}
          />
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-muted">{SAMPLE_LABEL}</figcaption>
    </motion.figure>
  );
}

/* El tema vive en la clase .dark de <html> (la pone el script del layout antes de pintar). */
function subscribeTheme(cb) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("orbix-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg"
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function OrbixNav({ links = NAV.links, href = "#agendar" }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--nav)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8" aria-label="Principal">
        <Link href="/" className="flex items-center gap-2.5 text-fg">
          <OrbixMark />
          <OrbixWordmark height={21} />
          <span className="hidden min-[400px]:inline text-[12px] text-muted">{FOOTER.by}</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-[14px] text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-fg">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="ml-1 hidden sm:inline-flex h-9 items-center rounded-full bg-[#5B52F0] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#4C43E0]"
          >
            {NAV.cta}
          </a>
          <button
            type="button"
            className="md:hidden inline-flex size-10 items-center justify-center rounded-full text-fg hover:bg-fg/[0.06]"
            aria-expanded={open}
            aria-controls="orbix-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="orbix-menu" className="md:hidden border-t border-line bg-bg px-5 pb-6 pt-2">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[17px] text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={href}
            onClick={() => setOpen(false)}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="mt-3 flex h-12 items-center justify-center rounded-full bg-[#5B52F0] text-[16px] font-medium text-white"
          >
            {NAV.cta}
          </a>
        </div>
      )}
    </header>
  );
}

function WhatsAppIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.29A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41" />
    </svg>
  );
}

export function WhatsAppFab({ href = DEMO_URL }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={FOOTER.whatsappAria}
      className="md:hidden fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-[#07070C] shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
    >
      <WhatsAppIcon />
    </a>
  );
}
