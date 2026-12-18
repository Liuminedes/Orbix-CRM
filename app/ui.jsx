// Piezas compartidas por la portada y las páginas de nicho.
import { OrbixMark, OrbixWordmark } from "./client";
import { FOOTER } from "./content";
import { CONTACT, DEMO_URL } from "./orbix.config";

export const SECTION = "px-5 md:px-8 py-24 md:py-[140px]";
export const WRAP = "mx-auto max-w-[1200px]";
export const H2 = "text-[clamp(32px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.03em] text-balance";
export const BODY = "text-[17px] md:text-[18px] leading-[1.5]";
export const CARD = "rounded-[24px] border border-line bg-surface";

export function Eyebrow({ children }) {
  return <p className="mb-4 text-[14px] font-medium tracking-[-0.01em] text-accent-text">{children}</p>;
}

export function DemoButton({ href = "#agendar", children, className = "" }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex h-12 items-center justify-center rounded-full bg-[#5B52F0] px-7 text-[16px] font-medium text-white transition-colors hover:bg-[#4C43E0] ${className}`}
    >
      {children}
    </a>
  );
}

export function Glow({ className }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl ${className}`}
    />
  );
}

export function SiteFooter({ href = DEMO_URL }) {
  return (
    <footer className="bg-bg border-t border-line px-5 md:px-8 pt-12 pb-28 md:pb-12">
      <div className={`${WRAP} flex flex-col gap-8 md:flex-row md:items-start md:justify-between`}>
        <div>
          <p className="flex items-center gap-2.5 text-[19px] font-semibold tracking-[-0.03em]">
            <OrbixMark size={24} />
            <OrbixWordmark height={20} /> <span className="text-[14px] font-normal text-muted">{FOOTER.by}</span>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">
            <a href="/clinicas" className="hover:text-fg">Clínicas</a>
            <a href="/concesionarios" className="hover:text-fg">Concesionarios</a>
            <a href="/tiendas" className="hover:text-fg">Tiendas</a>
            <a href={CONTACT.vyntraUrl} target="_blank" rel="noopener noreferrer" className="hover:text-fg">vyntraorbit.com</a>
          </p>
        </div>
        <ul className="flex flex-col gap-2 text-[15px] text-muted md:items-end">
          <li><a href={`mailto:${CONTACT.email}`} className="hover:text-fg">{CONTACT.email}</a></li>
          <li><a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">WhatsApp {CONTACT.whatsappLabel}</a></li>
          <li className="flex gap-5 pt-2">
            <a href={CONTACT.privacyHref} className="hover:text-fg">{FOOTER.privacy}</a>
            <a href={CONTACT.termsHref} className="hover:text-fg">{FOOTER.terms}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
