// Portada: el visitante escoge su tipo de negocio y entra a su página.
import { ArrowRight, CarFront, Check, ShoppingBag, Stethoscope } from "lucide-react";
import Reveal from "@/components/Reveal";
import { MotionRoot, OrbixNav, WhatsAppFab } from "./client";
import DemoModal from "./DemoModal";
import { DEMO_URL } from "./orbix.config";
import { CHOOSER, ROOT_NAV } from "./content";
import { BODY, CARD, DemoButton, Eyebrow, Glow, SiteFooter, WRAP } from "./ui";

const ICONS = { CarFront, ShoppingBag, Stethoscope };

export default function OrbixHome() {
  return (
    <MotionRoot>
      <OrbixNav links={ROOT_NAV} />
      <main>
        <section id="inicio" className="relative overflow-hidden bg-bg px-5 md:px-8 pt-36 md:pt-48 pb-24 md:pb-36">
          <Glow className="top-[45%] h-[620px] w-[min(1100px,120vw)]" />
          <div className={`${WRAP} relative`}>
            <Reveal className="mx-auto max-w-[900px] text-center">
              <Eyebrow>{CHOOSER.eyebrow}</Eyebrow>
              <h1 className="text-[clamp(38px,6.4vw,78px)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance">{CHOOSER.title}</h1>
              <p className={`${BODY} mx-auto mt-6 max-w-[680px] text-muted`}>{CHOOSER.subtitle}</p>
            </Reveal>
            <ul className="mt-16 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
              {CHOOSER.cards.map((card, i) => {
                const Icon = ICONS[card.icon];
                return (
                  <Reveal as="li" key={card.href} delay={i * 0.08}>
                    <a href={card.href} className={`${CARD} group flex h-full flex-col p-7 md:p-8 transition-shadow hover:shadow-[var(--shadow)]`}>
                      <span className="grid size-12 place-items-center rounded-[14px] bg-[#6C63FF]/10 text-accent-text">
                        <Icon size={24} aria-hidden="true" />
                      </span>
                      <h2 className="mt-6 text-[24px] font-semibold leading-[1.15] tracking-[-0.02em]">{card.title}</h2>
                      <p className="mt-3 text-[16px] leading-[1.5] text-muted">{card.body}</p>
                      <ul className="mt-5 space-y-2">
                        {card.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-[15px]">
                            <Check size={18} aria-hidden="true" className="mt-[2px] shrink-0 text-accent-text" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto flex items-center gap-2 pt-8 text-[15px] font-medium text-accent-text">
                        {card.cta}
                        <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </a>
                  </Reveal>
                );
              })}
            </ul>
            <Reveal className="mt-14 text-center">
              <p className={`${BODY} text-muted`}>{CHOOSER.other}</p>
              <DemoButton href={DEMO_URL} className="mt-6">{CHOOSER.otherCta}</DemoButton>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <DemoModal />
    </MotionRoot>
  );
}
