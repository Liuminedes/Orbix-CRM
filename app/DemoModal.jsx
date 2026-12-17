"use client";
// Popup "Agenda una demo": misma estética que el de vyntraorbit.com. Se abre con cualquier enlace a #agendar
// y envía al mismo /api/contact del portafolio, que manda el correo.
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Send, X } from "lucide-react";
import { findProfanity, PROFANITY_MESSAGE } from "@/lib/clean";
import { DEMO_FORM } from "./content";
import SendAnimation from "./SendAnimation";
import { CONTACT_API, demoUrl } from "./orbix.config";

const HASH = "#agendar";
const MIN_SENDING = 1900; // ms que dura como mínimo la animación de envío
const isEmail = (s = "") => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
const EMPTY = { firstname: "", lastname: "", business: "", type: "", phone: "", email: "", message: "", website: "" };

const inp =
  "w-full rounded-[14px] border border-white/12 bg-white/[0.04] px-4 py-3 text-[15px] text-[#E8E8F0] outline-none transition placeholder:text-[#E8E8F0]/35 focus:border-[#8B5CF6] focus:bg-[#8B5CF6]/[0.07] focus:ring-[3px] focus:ring-[#8B5CF6]/15";

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C4B5FD]">{label}</span>
      {children}
    </label>
  );
}

export default function DemoModal({ niche = "otro" }) {
  const f = DEMO_FORM;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...EMPTY, type: f.types[niche] || f.types.otro });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState("");
  const first = useRef(null);

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === HASH);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const close = useCallback(() => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpen(false);
    if (status === "sent") { setStatus("idle"); setForm({ ...EMPTY, type: f.types[niche] || f.types.otro }); }
  }, [status, niche, f.types]);
  const closeRef = useRef(close);
  useEffect(() => { closeRef.current = close; }, [close]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => first.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);


  const set = (k) => (e) => { setForm((s) => ({ ...s, [k]: e.target.value })); setError(""); };

  async function onSubmit(e) {
    e.preventDefault();
    const missing = [];
    if (!form.firstname.trim()) missing.push(f.fields.firstname);
    if (!form.lastname.trim()) missing.push(f.fields.lastname);
    if (!form.business.trim()) missing.push(f.fields.business);
    if (!/^\d{7,15}$/.test(form.phone.replace(/\D/g, ""))) missing.push(f.fields.phone);
    if (!isEmail(form.email)) missing.push(f.fields.email);
    if (form.message.trim().length < 5) missing.push(f.fields.message);
    if (missing.length) return setError(`${f.errors.missing}: ${missing.join(", ")}.`);
    if (findProfanity(form.firstname, form.lastname, form.business, form.message)) return setError(PROFANITY_MESSAGE.es);

    setStatus("sending");
    const t0 = Date.now();
    try {
      const res = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "orbix",
          firstname: form.firstname.trim(),
          lastname: form.lastname.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: `Orbix · ${form.type} · ${form.business.trim()}`,
          message: form.message.trim(),
          website: form.website, // trampa para bots
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        // La animación se ve completa aunque el servidor responda al instante.
        await new Promise((r) => setTimeout(r, Math.max(0, MIN_SENDING - (Date.now() - t0))));
        return setStatus("sent");
      }
      setError(json.error || f.errors.server);
    } catch {
      setError(f.errors.server);
    }
    setStatus("idle");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-[200] flex overflow-y-auto bg-black/80 p-4 backdrop-blur-[8px] sm:p-8"
        >
          <motion.div
            role="dialog" aria-modal="true" aria-labelledby="demo-title"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } }}
            onClick={(e) => e.stopPropagation()}
            className="relative m-auto w-full max-w-[560px] overflow-hidden rounded-[24px] border border-[#8B5CF6]/20 bg-[#0c0c18] text-[#E8E8F0] shadow-[0_0_80px_rgba(139,92,246,0.15),0_24px_64px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-6 pb-4 pt-5">
              <div>
                <h2 id="demo-title" className="text-[18px] font-bold text-white">{f.title}</h2>
                <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-white/40">{f.subtitle}</p>
              </div>
              <button type="button" onClick={close} aria-label={f.close} className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/50 transition hover:bg-white/10 hover:text-white">
                <X size={14} />
              </button>
            </div>

            {status === "sent" ? (
              <div className="px-6 py-10 text-center">
                <SendAnimation phase="sent" />
                <span className="mt-1 inline-flex items-center gap-2 rounded-full border border-[#7CFFB8]/30 bg-[#7CFFB8]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#7CFFB8]" role="status">{f.sent.badge}</span>
                <p className="mt-4 text-[24px] font-semibold text-white">{f.sent.title.replace("{name}", form.firstname.trim())}</p>
                <p className="mx-auto mt-2 max-w-[360px] text-[15px] leading-[1.6] text-white/60">{f.sent.body}</p>
                <p className="mx-auto mt-5 max-w-[380px] rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-4 py-3 text-[13px] leading-[1.55] text-[#E4DDFF]">{f.sent.spam}</p>
                <a href={demoUrl()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex font-mono text-[12px] tracking-[0.08em] text-[#C4B5FD] hover:text-white">{f.sent.whatsapp} →</a>
              </div>
            ) : status === "sending" ? (
              <div className="px-6 py-12 text-center" role="status" aria-live="polite">
                <SendAnimation phase="sending" />
                <p className="mt-4 text-[18px] font-semibold text-white">{f.sendingTitle}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 px-6 py-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={`${f.fields.firstname} *`}><input ref={first} className={inp} value={form.firstname} onChange={set("firstname")} autoComplete="given-name" maxLength={80} /></Field>
                  <Field label={`${f.fields.lastname} *`}><input className={inp} value={form.lastname} onChange={set("lastname")} autoComplete="family-name" maxLength={80} /></Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={`${f.fields.business} *`}><input className={inp} value={form.business} onChange={set("business")} autoComplete="organization" maxLength={120} placeholder={f.placeholders.business} /></Field>
                  <Field label={f.fields.type}>
                    <select className={`${inp} [&>option]:bg-[#08070C]`} value={form.type} onChange={set("type")}>
                      {Object.values(f.types).map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={`${f.fields.phone} *`}><input className={inp} type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" maxLength={20} placeholder="300 000 0000" /></Field>
                  <Field label={`${f.fields.email} *`}><input className={inp} type="email" value={form.email} onChange={set("email")} autoComplete="email" maxLength={120} placeholder="tucorreo@empresa.com" /></Field>
                </div>
                <Field label={`${f.fields.message} *`}>
                  <textarea className={`${inp} min-h-[96px] resize-y`} value={form.message} onChange={set("message")} maxLength={2000} placeholder={f.placeholders.message} />
                </Field>
                {/* trampa para bots: invisible para personas */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")} className="absolute -left-[9999px] h-0 w-0 opacity-0" />

                {error && <p role="alert" className="rounded-[14px] border border-[#ff6060]/25 bg-[#ff6060]/[0.08] px-4 py-3 text-[14px] text-[#ffb4b4]">{error}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#6C63FF,#5a52e0)] px-7 font-mono text-[13px] uppercase tracking-[0.1em] text-white transition hover:-translate-y-px hover:shadow-[0_0_40px_rgba(108,99,255,0.5)] disabled:opacity-60"
                >
                  {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                  {status === "sending" ? f.sending : f.submit}
                </button>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white/35">
                  <span className="size-[5px] rounded-full bg-[#00ff88]" /> {f.footnote}
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
