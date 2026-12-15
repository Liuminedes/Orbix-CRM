// Página de un nicho (clínicas, concesionarios, tiendas). Todo el texto sale de PAGES en content.js.
import {
  BellRing, Calculator, CalendarDays, CarFront, ChartLine, Check, ChevronDown, ClipboardCheck, ClipboardList, CreditCard,
  GraduationCap, Headset, Inbox, KeyRound, Landmark, Megaphone, Package, Plug, RotateCcw, ShieldCheck, ShoppingCart, Truck, Users, Zap,
} from "lucide-react";
import Demo from "./Demo";
import Reveal from "@/components/Reveal";
import { MotionRoot, OrbixNav, Shot, WhatsAppFab } from "./client";
import DemoModal from "./DemoModal";
import { VIDEO, DEMO, SHOTS_HEADING, FEATURES, OFFER, FAQ, NAV } from "./content";
import { VIDEO_URL, demoUrl } from "./orbix.config";
import { BODY, CARD, DemoButton, Eyebrow, Glow, H2, SECTION, SiteFooter, WRAP } from "./ui";

const ICONS = {
  BellRing, Calculator, CalendarDays, CarFront, ChartLine, ClipboardCheck, ClipboardList, CreditCard,
  GraduationCap, Headset, Inbox, KeyRound, Landmark, Megaphone, Package, Plug, RotateCcw, ShieldCheck, ShoppingCart, Truck, Users, Zap,
};

// Recortes CSS de s-chat (bandeja) y s-quote (solo el modal), en fracciones de la imagen.
const CROPS = {
  bandeja: { x: 0.175, y: 0, w: 0.62, h: 0.72 },
  cotizador: { x: 0.175, y: 0.145, w: 0.65, h: 0.71 },
};

function Video({ url }) {
  const isFile = /\.(mp4|webm)(\?|$)/i.test(url);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[24px] border border-line bg-black">
      {isFile ? (
        <video src={url} controls preload="metadata" playsInline className="absolute inset-0 size-full" />
      ) : (
        <iframe
          src={url}
          title={VIDEO.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}

export default function NichePage({ c }) {
  const href = demoUrl(c.demoMessage);
  const faq = [...c.faq, ...FAQ.items];
  return (
    <MotionRoot>
      <OrbixNav links={[...NAV.links, { href: "/", label: "Otros negocios" }]} />
      <main>
        {/* Hero: la demo en vivo del nicho es la imagen */}
        <section id="inicio" className="relative overflow-hidden bg-bg px-5 md:px-8 pt-36 md:pt-48 pb-20 md:pb-32">
          <Glow className="top-[40%] h-[620px] w-[min(1100px,120vw)]" />
          <div className={`${WRAP} relative`}>
            <Reveal className="mx-auto max-w-[900px] text-center">
              <Eyebrow>{c.hero.eyebrow}</Eyebrow>
              <h1 className="text-[clamp(38px,6.4vw,78px)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance">{c.hero.title}</h1>
              <p className={`${BODY} mx-auto mt-6 max-w-[660px] text-muted`}>{c.hero.subtitle}</p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <DemoButton className="w-full sm:w-auto">{NAV.cta}</DemoButton>
                <a
                  href={VIDEO_URL ? "#video" : "#funciones"}
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-fg/15 px-7 text-[16px] font-medium text-fg transition-colors hover:bg-fg/[0.05]"
                >
                  {c.hero.secondary}
                </a>
              </div>
            </Reveal>
            <div id="demo" className="mt-16 md:mt-24">
              <Reveal delay={0.1}>
                <p className="mb-5 text-center text-[15px] text-muted">{DEMO.hint}</p>
                <Demo niche={c.demo} />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Problemas del nicho */}
        <section className="bg-bg-alt px-5 md:px-8 py-20 md:py-28">
          <ul className={`${WRAP} grid gap-10 md:grid-cols-3 md:gap-12`}>
            {c.problems.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.08} className="border-t border-fg/15 pt-6">
                <p className="text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.2] tracking-[-0.02em]">{p}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {VIDEO_URL && (
          <section id="video" className={`bg-bg ${SECTION}`}>
            <div className={WRAP}>
              <Reveal className="mb-12 text-center">
                <Eyebrow>{VIDEO.eyebrow}</Eyebrow>
                <h2 className={H2}>{VIDEO.title}</h2>
              </Reveal>
              <Reveal delay={0.1}>
                <Video url={VIDEO_URL} />
              </Reveal>
            </div>
          </section>
        )}

        {/* Funciones propias del nicho */}
        <section id="funciones" className={`bg-bg ${SECTION}`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{c.features.eyebrow}</Eyebrow>
              <h2 className={H2}>{c.features.title}</h2>
            </Reveal>
            <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
              {c.features.items.map((f, i) => {
                const Icon = ICONS[f.icon];
                return (
                  <Reveal as="li" key={f.title} delay={(i % 3) * 0.06} className={`${CARD} p-7`}>
                    <span className="grid size-11 place-items-center rounded-[12px] bg-[#6C63FF]/10 text-accent-text">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em]">{f.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.5] text-muted">{f.body}</p>
                    <ul className="mt-5 space-y-2">
                      {f.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5 text-[15px]">
                          <Check size={18} aria-hidden="true" className="mt-[2px] shrink-0 text-accent-text" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Capturas reales: solo en tiendas, que es el negocio que muestran */}
        {c.shots && (
          <div className="border-t border-line">
            {FEATURES.map((f, i) => (
              <section key={f.id} className={`${i % 2 ? "bg-bg" : "bg-bg-alt"} ${SECTION}`}>
                <div className={WRAP}>
                  {i === 0 && (
                    <Reveal className="mb-16 md:mb-24 max-w-[760px]">
                      <Eyebrow>{SHOTS_HEADING.eyebrow}</Eyebrow>
                      <p className="text-[clamp(22px,2.6vw,32px)] font-medium leading-[1.2] tracking-[-0.02em] text-muted">{SHOTS_HEADING.title}</p>
                    </Reveal>
                  )}
                  <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                      <Eyebrow>{f.eyebrow}</Eyebrow>
                      <h2 className={H2}>{f.title}</h2>
                      <p className={`${BODY} mt-6 text-muted`}>{f.body}</p>
                      <ul className="mt-8 space-y-3">
                        {f.points.map((pt) => (
                          <li key={pt} className={`flex gap-3 ${BODY}`}>
                            <Check size={20} aria-hidden="true" className="mt-[3px] shrink-0 text-accent-text" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                    <Reveal delay={0.1} className="lg:col-span-7">
                      <Shot src={f.image} alt={f.alt} crop={CROPS[f.id]} />
                    </Reveal>
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Cómo funciona */}
        <section id="como-funciona" className={`bg-bg-alt ${SECTION}`}>
          <div className={WRAP}>
            <Reveal className="max-w-[760px]">
              <Eyebrow>{c.how.eyebrow}</Eyebrow>
              <h2 className={H2}>{c.how.title}</h2>
            </Reveal>
            <ol className="mt-14 grid gap-4 md:grid-cols-3 md:gap-6">
              {c.how.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.08} className={`${CARD} p-7 md:p-8`}>
                  <span className="text-[14px] font-medium text-accent-text">0{i + 1}</span>
                  <h3 className="mt-6 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em]">{s.title}</h3>
                  <p className={`${BODY} mt-3 text-muted`}>{s.body}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-14">
              <p className="text-[clamp(22px,2.6vw,32px)] font-medium tracking-[-0.02em]">{c.how.closing}</p>
            </Reveal>
          </div>
        </section>

        {/* Para quién */}
        <section className={`bg-bg ${SECTION}`}>
          <Reveal className={`${WRAP} max-w-[900px] text-center`}>
            <Eyebrow>{c.audience.eyebrow}</Eyebrow>
            <h2 className={H2}>{c.audience.title}</h2>
            <ul className="mt-12 flex flex-wrap justify-center gap-3">
              {c.audience.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-line bg-bg-alt px-5 py-2.5 text-[16px] md:text-[17px]">{chip}</li>
              ))}
            </ul>
            <p className={`${BODY} mx-auto mt-10 max-w-[600px] text-muted`}>{c.audience.body}</p>
          </Reveal>
        </section>

        {/* Qué incluye (común) */}
        <section id="incluye" className={`bg-bg-alt ${SECTION}`}>
          <div className={WRAP}>
            <Reveal className="mx-auto max-w-[720px] text-center">
              <Eyebrow>{OFFER.eyebrow}</Eyebrow>
              <h2 className={H2}>{OFFER.title}</h2>
              <p className={`${BODY} mt-5 text-muted`}>{OFFER.body}</p>
            </Reveal>
            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
              {OFFER.items.map((it, i) => {
                const Icon = ICONS[it.icon];
                return (
                  <Reveal as="li" key={it.title} delay={(i % 4) * 0.05} className={`${CARD} p-6`}>
                    <span className="grid size-10 place-items-center rounded-[12px] bg-[#6C63FF]/10 text-accent-text">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.02em]">{it.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-[1.5] text-muted">{it.body}</p>
                  </Reveal>
                );
              })}
            </ul>
            <div className="mt-12 text-center">
              <DemoButton>{OFFER.cta}</DemoButton>
            </div>
          </div>
        </section>

        {/* FAQ: primero las del nicho */}
        <section id="faq" className={`bg-bg ${SECTION}`}>
          <div className={`${WRAP} max-w-[820px]`}>
            <Reveal>
              <Eyebrow>{FAQ.eyebrow}</Eyebrow>
              <h2 className={H2}>{FAQ.title}</h2>
            </Reveal>
            <Reveal className="mt-12 border-t border-fg/10">
              {faq.map((it) => (
                <details key={it.q} className="group border-b border-fg/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] md:text-[20px] font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                    {it.q}
                    <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className={`${BODY} pb-6 pr-10 text-muted`}>{it.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section className={`relative overflow-hidden bg-bg-alt ${SECTION}`}>
          <Glow className="top-1/2 -translate-y-1/2 h-[420px] w-[min(900px,110vw)]" />
          <Reveal className={`${WRAP} relative max-w-[820px] text-center`}>
            <h2 className="text-[clamp(36px,6vw,72px)] font-semibold leading-[1.03] tracking-[-0.035em] text-balance">{c.final.title}</h2>
            <p className={`${BODY} mx-auto mt-6 max-w-[520px] text-muted`}>{c.final.body}</p>
            <DemoButton className="mt-10">{NAV.cta}</DemoButton>
          </Reveal>
        </section>
      </main>
      <SiteFooter href={href} />
      <WhatsAppFab href={href} />
      <DemoModal niche={c.demo} />
    </MotionRoot>
  );
}

// Metadatos por nicho, para cada ruta.
export function nicheMetadata(c) {
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title: c.meta.title, description: c.meta.description, url: `/${c.slug}`, images: [{ url: "/og.png", width: 1080, height: 1350, alt: "Orbix" }] },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: ["/og.png"] },
  };
}
