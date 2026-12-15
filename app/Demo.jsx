"use client";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Bell, BellRing, Bot, CalendarDays, CarFront, ClipboardCheck, ClipboardList, Columns3, House, Inbox, KeyRound, Landmark, Megaphone, Package, Search, Send, ShoppingBag, TriangleAlert, Truck, Users } from "lucide-react";
import { NICHES } from "./demo-data";
import { DEMO } from "./content";
import { OrbixMark } from "./client";

const money = (n) => "$" + n.toLocaleString("es-CO");
const initials = (name) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");
const AV_COLORS = ["#6C63FF", "#0E7490", "#C2410C", "#15803D", "#BE185D", "#7E22CE", "#1D4ED8"];
const CH = { wa: { c: "#25D366", l: "WhatsApp" }, ig: { c: "#E1306C", l: "Instagram" }, ms: { c: "#0084FF", l: "Messenger" } };
const STAGE_DOT = ["#B91C1C", "#3B82F6", "#F59E0B", "#EF4444", "#22C55E"];

const ICONS = { House, Inbox, Users, Columns3, Megaphone, Bot, CalendarDays, CarFront, ShoppingBag, BellRing, ClipboardList, KeyRound, ClipboardCheck, Landmark, Package, Truck };
const BASE = {
  dash: { label: "Inicio", icon: "House" },
  chat: { label: "Mensajes", icon: "Inbox" },
  contacts: { label: "Contactos", icon: "Users" },
  pipe: { label: "Embudo", icon: "Columns3" },
  mkt: { label: "Marketing", icon: "Megaphone" },
  agent: { label: "Agente IA", icon: "Bot" },
};
// Cada nicho define su propio menú (n.nav); "t:clave" es una tabla de n.tables, "module" es n.module.
const viewsFor = (n) =>
  n.nav.map((e) => {
    const base = e.id === "module" ? { label: n.module.label, icon: n.module.icon } : BASE[e.id] || {};
    const v = { ...base, ...e };
    return { ...v, icon: ICONS[v.icon] };
  });

// Vocabulario del nicho: nombre del agente y del equipo.
const Words = createContext({ agent: "Agente IA", team: "Asesores" });

/* ---------- piezas pequeñas ---------- */

function Avatar({ name, i, size = 40 }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.34, background: AV_COLORS[i % AV_COLORS.length] }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

function Pill({ tone = "accent", children }) {
  const tones = {
    accent: "bg-[#6C63FF]/10 text-[var(--app-accent)]",
    ai: "bg-[#7E22CE]/10 text-[var(--app-purple)]",
    ok: "bg-[#15803D]/10 text-[var(--app-ok)]",
    warn: "bg-[#B45309]/10 text-[var(--app-warn)]",
    danger: "bg-[#B91C1C]/10 text-[var(--app-danger)]",
  };
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${tones[tone]}`}>{children}</span>;
}

function OwnerPill({ owner }) {
  const w = useContext(Words);
  if (owner === "ia") return <Pill tone="ai"><Bot size={12} aria-hidden="true" />{w.agent}</Pill>;
  if (!owner) return <Pill tone="danger">Esperando asesor</Pill>;
  return <Pill>{owner}</Pill>;
}

function Box({ className = "", children }) {
  return <div className={`rounded-[16px] border border-[var(--app-line)] bg-[var(--app-paper)] ${className}`}>{children}</div>;
}

function Stat({ s }) {
  const tone = s.tone === "ok" ? "text-[var(--app-ok)]" : s.tone === "accent" ? "text-[var(--app-accent)]" : "";
  return (
    <Box className="p-4">
      <p className="text-[12px] text-[var(--app-greige)]">{s.label}</p>
      <p className={`mt-1 text-[24px] font-bold tracking-[-0.02em] tabular-nums ${tone}`}>{s.value}</p>
      <p className="mt-0.5 text-[11.5px] text-[var(--app-greige)]">{s.hint}</p>
    </Box>
  );
}

function Toggle({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-semibold ${on ? "bg-[#15803D]/10 text-[var(--app-ok)]" : "bg-[var(--app-muted)] text-[var(--app-greige)]"}`}
    >
      <Bot size={14} aria-hidden="true" />
      {label}
      <span className={`relative h-5 w-9 rounded-full transition-colors ${on ? "bg-[#15803D]" : "bg-[#A1A1AA]"}`}>
        <span className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </span>
    </button>
  );
}

function Title({ title, sub, right }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="text-[22px] font-bold tracking-[-0.01em]">{title}</h3>
        {sub && <p className="mt-0.5 text-[13px] text-[var(--app-greige)]">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

/* ---------- vistas ---------- */

function Dashboard({ n, openChat }) {
  const words = useContext(Words);
  const max = Math.max(...n.week.map((w) => w.ia + w.team));
  const attention = n.leads.filter((l) => l.late || l.unread);
  const perStage = n.stages.map((_, i) => n.leads.filter((l) => l.stage === i).length);
  const maxStage = Math.max(...perStage, 1);
  return (
    <>
      <Title title="Buenos días, Valentina" sub={`Esto pasó hoy en ${n.business}.`} />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {n.kpis.map((s) => <Stat key={s.label} s={s} />)}
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-5">
        <Box className="p-5 lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--app-gink)]">Conversaciones, últimos 7 días</p>
          <div className="mt-4 flex h-[150px] items-end gap-3" role="img" aria-label="Conversaciones por día, atendidas por la IA y por el equipo">
            {n.week.map((w) => (
              <div key={w.d} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full max-w-[34px] flex-col-reverse overflow-hidden rounded-[6px]" style={{ height: `${((w.ia + w.team) / max) * 120}px` }}>
                  <span className="bg-[#6C63FF]" style={{ flex: w.ia }} />
                  <span className="bg-[#C4B5FD]" style={{ flex: w.team }} />
                </div>
                <span className="text-[11px] text-[var(--app-greige)]">{w.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-4 text-[11.5px] text-[var(--app-greige)]">
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#6C63FF]" />{words.agent}</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#C4B5FD]" />Tu equipo</span>
          </div>
        </Box>
        <Box className="p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--app-gink)]">{n.funnelLabel}</p>
          <ul className="mt-4 space-y-2.5">
            {n.stages.map((s, i) => (
              <li key={s} className="text-[12.5px]">
                <div className="flex justify-between"><span>{s}</span><span className="font-semibold tabular-nums">{perStage[i]}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-[var(--app-muted)]">
                  <div className="h-full rounded-full bg-[#6C63FF]" style={{ width: `${(perStage[i] / maxStage) * 100}%`, opacity: 1 - i * 0.12 }} />
                </div>
              </li>
            ))}
          </ul>
        </Box>
      </div>
      <Box className="mt-3 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--app-gink)]">Requieren atención</p>
        <ul className="mt-3 divide-y divide-[var(--app-soft)]">
          {attention.map((l) => (
            <li key={l.id} className="flex items-center gap-3 py-2.5">
              <Avatar name={l.name} i={n.leads.indexOf(l)} size={32} />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold">{l.name}</p>
                <p className="truncate text-[12px] text-[var(--app-greige)]">{l.preview}</p>
              </div>
              {l.late ? <Pill tone="danger"><TriangleAlert size={12} aria-hidden="true" />{l.ago}</Pill> : <Pill tone="warn">{l.unread} sin leer</Pill>}
              <button type="button" onClick={() => openChat(l.id)} className="text-[12px] font-semibold text-[var(--app-accent)] hover:underline">Ir al chat</button>
            </li>
          ))}
        </ul>
      </Box>
    </>
  );
}

function Chat({ n, v, selected, setSelected, agentOn, setAgentOn, extra, send }) {
  const w = useContext(Words);
  const [filter, setFilter] = useState("todos");
  const [draft, setDraft] = useState("");
  const [mobileThread, setMobileThread] = useState(false);
  const lead = n.leads.find((l) => l.id === selected) || n.leads[0];
  const li = n.leads.indexOf(lead);
  const on = agentOn[lead.id] ?? lead.owner === "ia";
  const msgs = [...(n.threads[lead.id] || [{ from: "in", text: lead.preview, t: "9:30" }]), ...(extra[lead.id] || [])];
  const endRef = useRef(null);
  useEffect(() => {
    const el = endRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs.length, lead.id, mobileThread]);
  const list = n.leads.filter((l) => (filter === "ia" ? l.owner === "ia" : filter === "unread" ? l.unread : true));

  const submit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    send(lead.id, draft.trim());
    setDraft("");
  };

  return (
    <div className="flex h-full">
      {/* lista */}
      <div className={`${mobileThread ? "hidden" : "flex"} w-full flex-col border-r border-[var(--app-line)] bg-[var(--app-paper)] md:flex md:w-[300px] md:shrink-0`}>
        <div className="p-4 pb-3">
          <h3 className="text-[20px] font-bold">{v.title || v.label}</h3>
          <div className="mt-3 flex items-center gap-2 rounded-[12px] border border-[var(--app-line)] px-3 py-2 text-[12.5px] text-[var(--app-greige)]">
            <Search size={14} aria-hidden="true" /> Buscar nombre, número o mensaje
          </div>
          <div className="mt-3 flex gap-1.5">
            {[["todos", "Todos"], ["unread", "No leídos"], ["ia", w.agent]].map(([k, l]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilter(k)}
                aria-pressed={filter === k}
                className={`rounded-full border px-3 py-1 text-[12px] font-semibold ${filter === k ? "border-[var(--app-ink)] bg-[var(--app-ink)] text-[var(--app-paper)]" : "border-[var(--app-line)] text-[var(--app-gink)]"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <ul className="flex-1 overflow-y-auto">
          {list.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => { setSelected(l.id); setMobileThread(true); }}
                className={`flex w-full gap-3 border-t border-[var(--app-soft)] px-4 py-3 text-left ${l.id === lead.id ? "bg-[#6C63FF]/10" : "hover:bg-[var(--app-muted)]"}`}
              >
                <Avatar name={l.name} i={n.leads.indexOf(l)} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-[13px] font-semibold">
                    <span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: CH[l.ch].c }} />{l.name}</span>
                    <span className="text-[11px] font-normal text-[var(--app-greige)]">{l.ago.replace("hace ", "")}</span>
                  </span>
                  <span className="mb-1.5 mt-0.5 block truncate text-[12px] text-[var(--app-greige)]">{l.preview}</span>
                  <OwnerPill owner={agentOn[l.id] === false && l.owner === "ia" ? "Tú" : l.owner} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* hilo */}
      <div className={`${mobileThread ? "flex" : "hidden"} min-w-0 flex-1 flex-col bg-[var(--app-thread)] md:flex`}>
        <div className="flex flex-wrap items-center gap-3 border-b border-[var(--app-line)] bg-[var(--app-paper)] px-4 py-3">
          <button type="button" onClick={() => setMobileThread(false)} className="md:hidden text-[var(--app-gink)]" aria-label="Volver a la lista"><ArrowLeft size={18} /></button>
          <Avatar name={lead.name} i={li} size={36} />
          <div className="mr-auto">
            <p className="text-[14px] font-semibold">{lead.name}</p>
            <p className="flex items-center gap-1.5 text-[11.5px] text-[var(--app-greige)]"><span className="size-2 rounded-full" style={{ background: CH[lead.ch].c }} />{CH[lead.ch].l} · {n.business}</p>
          </div>
          <Toggle on={on} onChange={(v) => setAgentOn(lead.id, v)} label={w.agent} />
        </div>
        <div ref={endRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 md:p-6" aria-live="polite">
          {msgs.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] md:max-w-[72%] rounded-[16px] px-3.5 py-2.5 text-[13px] leading-[1.45] shadow-[0_1px_2px_rgba(0,0,0,0.05)] ${
                m.from === "in" ? "self-start rounded-bl-[5px] bg-[var(--app-paper)]" : m.from === "ia" ? "self-end rounded-br-[5px] bg-gradient-to-br from-[#6C63FF] to-[#5B4FE0] text-white" : "self-end rounded-br-[5px] bg-[#1D1D1F] text-white dark:bg-[#3F3F46]"
              }`}
            >
              {m.from === "ia" && <p className="mb-1 flex items-center gap-1 text-[10px] font-bold tracking-[0.06em] opacity-90"><Bot size={11} aria-hidden="true" />{w.agent.toUpperCase()}</p>}
              {m.from === "me" && <p className="mb-1 text-[10px] font-bold tracking-[0.06em] opacity-80">TÚ</p>}
              {m.text}
              {m.pay && <span className="mt-2 block w-fit rounded-[10px] bg-white/20 px-3 py-1.5 text-[12.5px] font-semibold">Pagar {m.pay} →</span>}
              <span className="mt-1 block text-right text-[10.5px] opacity-70">{m.t}</span>
            </div>
          ))}
        </div>
        <p className="border-t border-[var(--app-line)] bg-[#6C63FF]/[0.07] px-4 py-2 text-[12px] text-[var(--app-gink)]">
          {on ? <>{w.agent} está atendiendo este chat. <b>Si escribes tú, la IA se detiene</b> y te deja el turno.</> : <>Estás atendiendo tú. Activa {w.agent} para que retome el chat.</>}
        </p>
        <form onSubmit={submit} className="flex items-center gap-2 bg-[var(--app-paper)] p-3">
          <label htmlFor="demo-msg" className="sr-only">Escribe tu respuesta</label>
          <input
            id="demo-msg"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Escribe tu respuesta como asesor…"
            className="min-w-0 flex-1 rounded-full border border-[var(--app-line)] bg-transparent px-4 py-2 text-[13px] outline-none focus:border-[#6C63FF]"
          />
          <button type="submit" aria-label="Enviar" className="grid size-9 place-items-center rounded-full bg-[#5B52F0] text-white"><Send size={15} /></button>
        </form>
      </div>

      {/* ficha */}
      <aside className="hidden w-[230px] shrink-0 border-l border-[var(--app-line)] bg-[var(--app-paper)] p-5 xl:block">
        <div className="text-center">
          <div className="mx-auto w-fit"><Avatar name={lead.name} i={li} size={56} /></div>
          <p className="mt-2 text-[14px] font-semibold">{lead.name}</p>
          <p className="text-[11.5px] text-[var(--app-greige)]">+57 300 000 0000</p>
        </div>
        <dl className="mt-5 space-y-3 text-[12.5px]">
          {[["Etapa", n.stages[lead.stage]], ["Ciudad", lead.city], ["Llegó por", lead.source], ["Le interesa", lead.interest], ...(lead.amount ? [["Valor", money(lead.amount)]] : [])].map(([k, v]) => (
            <div key={k}><dt className="text-[var(--app-greige)]">{k}</dt><dd className="font-medium">{v}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

function Pipeline({ n, v, openChat, agentOn }) {
  const w = useContext(Words);
  const [who, setWho] = useState("todos");
  const leads = n.leads.filter((l) => (who === "ia" ? l.owner === "ia" : who === "team" ? l.owner && l.owner !== "ia" : true));
  return (
    <>
      <Title
        title={v.title || "Embudo de ventas"}
        sub={v.sub || "Se mueve solo con lo que pasa en cada chat."}
        right={
          <div className="flex gap-1.5">
            {[["todos", "Todos"], ["ia", w.agent], ["team", w.team]].map(([k, l]) => (
              <button key={k} type="button" aria-pressed={who === k} onClick={() => setWho(k)} className={`rounded-full border px-3 py-1 text-[12px] font-semibold ${who === k ? "border-[#6C63FF] bg-[#6C63FF]/10 text-[var(--app-accent)]" : "border-[var(--app-line)] text-[var(--app-gink)]"}`}>{l}</button>
            ))}
          </div>
        }
      />
      <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:-mx-6 md:px-6">
        {n.stages.map((s, i) => {
          const col = leads.filter((l) => l.stage === i);
          return (
            <div key={s} className="w-[220px] shrink-0 rounded-[16px] border border-[var(--app-line)] bg-[var(--app-muted)] p-2.5">
              <p className="flex items-center gap-2 px-1 pb-2 text-[13px] font-semibold">
                <span className="size-2 rounded-full" style={{ background: STAGE_DOT[i] }} />{s}
                <span className="ml-auto rounded-full border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[11.5px] text-[var(--app-gink)]">{col.length}</span>
              </p>
              <div className="space-y-2.5">
                {col.map((l) => (
                  <div key={l.id} className={`rounded-[12px] border p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ${l.late ? "border-[#B91C1C]/25 bg-[var(--app-late)]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                    <p className="flex items-center gap-1.5 text-[13px] font-semibold">
                      <span className="size-2 rounded-full" style={{ background: CH[l.ch].c }} />{l.name}
                      {l.unread && <span className="ml-auto grid size-[18px] place-items-center rounded-full bg-[#F59E0B] text-[10.5px] font-bold text-white">{l.unread}</span>}
                    </p>
                    <p className="mb-2 mt-1 truncate text-[12px] text-[var(--app-greige)]">{l.preview}</p>
                    <div className="flex flex-wrap gap-1.5">
                      <OwnerPill owner={agentOn[l.id] === false && l.owner === "ia" ? "Tú" : l.owner} />
                      {l.amount && <Pill tone={l.paid ? "ok" : "warn"}>{money(l.amount)}</Pill>}
                    </div>
                    <div className="mt-2.5 flex justify-between text-[11.5px]">
                      <span className={l.late ? "font-semibold text-[var(--app-danger)]" : "text-[var(--app-greige)]"}>{l.ago}</span>
                      <button type="button" onClick={() => openChat(l.id)} className="font-semibold text-[var(--app-accent)] hover:underline">Ir al chat</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function AdsPanel({ n }) {
  const spend = n.ads.reduce((a, b) => a + b.spend, 0);
  const sales = n.ads.reduce((a, b) => a + b.sales, 0);
  const clients = n.ads.reduce((a, b) => a + b.clients, 0);
  // ROAS acumulado de 30 días (vendido ÷ invertido hasta ese día): arranca bajo y sube hasta el total del periodo.
  const total = sales / spend;
  const yMax = Math.max(total * 1.15, 1.5);
  const y = (v) => 150 - (v / yMax) * 140;
  const roasPts = Array.from({ length: 31 }, (_, d) => [d * 20, y(total * Math.pow(d / 30, 0.6))]);
  const line = roasPts.map(([px, py]) => `${px},${py}`).join(" ");
  const roas = (a) => a.sales / a.spend;
  const TONE_TEXT = { ok: "text-[var(--app-ok)]", warn: "text-[var(--app-warn)]", danger: "text-[var(--app-danger)]" };
  const eff = (r) => (r >= 3 ? ["ok", "Rinde"] : r >= 1 ? ["warn", "Parejo"] : ["danger", "Gasta de más"]);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat s={{ label: "Invertido", value: money(spend), hint: "anuncios con gasto" }} />
        <Stat s={{ label: "Vendido por anuncios", value: money(sales), hint: "ventas atribuidas", tone: "ok" }} />
        <Stat s={{ label: "ROAS", value: `${(sales / spend).toFixed(2).replace(".", ",")}x`, hint: "vendido ÷ invertido", tone: "accent" }} />
        <Stat s={{ label: "Clientes que llegaron", value: clients.toLocaleString("es-CO"), hint: "por chat desde anuncios" }} />
      </div>
      <Box className="mt-3 p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--app-gink)]">Retorno acumulado (ROAS), día a día</p>
        <svg viewBox="0 0 600 160" className="mt-3 h-[150px] w-full" preserveAspectRatio="none" role="img" aria-label={`El retorno acumulado sube hasta ${total.toFixed(1)} veces lo invertido`}>
          {[40, 80, 120].map((gy) => <line key={gy} x1="0" x2="600" y1={gy} y2={gy} stroke="var(--app-line)" strokeWidth="1" />)}
          <polygon points={`0,150 ${line} 600,150`} fill="#22C55E" opacity="0.08" />
          <line x1="0" x2="600" y1={y(1)} y2={y(1)} stroke="#F59E0B" strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
          <polyline points={line} fill="none" stroke="#22C55E" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mt-2 flex gap-4 text-[11.5px] text-[var(--app-greige)]">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#22C55E]" />ROAS acumulado</span>
          <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 bg-[#F59E0B]" />1x: recuperas lo invertido</span>
        </div>
      </Box>
      <Box className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[560px] text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-[var(--app-gink)]">
              {["Anuncio", "Invertido", "Clientes", "Vendido", "Eficiencia", "ROAS"].map((h, i) => <th key={h} className={`px-4 py-3 font-semibold ${i ? "text-right" : ""}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {n.ads.map((a) => {
              const r = roas(a);
              const [tone, label] = eff(r);
              return (
                <tr key={a.name} className="border-t border-[var(--app-soft)]">
                  <td className="px-4 py-3 font-medium">{a.name}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{money(a.spend)}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{a.clients}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{money(a.sales)}</td>
                  <td className="px-4 py-3 text-right"><Pill tone={tone}>{label}</Pill></td>
                  <td className={`px-4 py-3 text-right font-semibold tabular-nums ${TONE_TEXT[tone]}`}>{r.toFixed(2).replace(".", ",")}x</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Box>
    </>
  );
}

function Agent({ n, v, learned, learn }) {
  const [on, setOn] = useState(true);
  const [answer, setAnswer] = useState("");
  const pending = n.agent.pending.filter((q) => !learned.some((l) => l.q === q));
  const q = pending[0];
  return (
    <>
      <Title title={v.title || v.label} sub={v.sub} right={<Toggle on={on} onChange={setOn} label={on ? "Activo en todas las líneas" : "Pausado"} />} />
      <div className="grid gap-3 sm:grid-cols-3">
        {n.agent.stats.map((s) => <Stat key={s.label} s={s} />)}
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Box className="p-5">
          <p className="text-[14px] font-semibold">Lo que ya sabe por tu sistema</p>
          <p className="text-[12px] text-[var(--app-greige)]">Consulta en tiempo real tu inventario, precios y clientes.</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {n.agent.knows.map((k) => (
              <div key={k.l} className="rounded-[12px] border border-[var(--app-line)] p-3">
                <p className="text-[20px] font-bold tabular-nums">{k.v}</p>
                <p className="text-[11px] leading-tight text-[var(--app-greige)]">{k.l}</p>
              </div>
            ))}
          </div>
        </Box>
        <Box className="p-5">
          <p className="text-[14px] font-semibold">Tus reglas</p>
          <p className="text-[12px] text-[var(--app-greige)]">La IA las sigue siempre.</p>
          <ul className="mt-3 space-y-2 text-[12.5px]">
            {n.agent.rules.map((r) => <li key={r} className="rounded-[10px] bg-[var(--app-muted)] px-3 py-2">{r}</li>)}
          </ul>
        </Box>
      </div>
      <Box className="mt-3 p-5">
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-semibold">Lo que no supo responder</p>
          {pending.length > 0 && <Pill tone="warn">{pending.length} pendientes</Pill>}
        </div>
        <p className="text-[12px] text-[var(--app-greige)]">Respóndelas una vez y la IA lo aprende para la próxima.</p>
        {q ? (
          <form
            className="mt-3"
            onSubmit={(e) => { e.preventDefault(); if (answer.trim()) { learn(q, answer.trim()); setAnswer(""); } }}
          >
            <label htmlFor="demo-learn" className="text-[13px] font-semibold">{q}</label>
            <div className="mt-2 flex gap-2">
              <input id="demo-learn" value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Escribe la respuesta correcta…" className="min-w-0 flex-1 rounded-[12px] border border-[var(--app-line)] bg-transparent px-3 py-2 text-[13px] outline-none focus:border-[#6C63FF]" />
              <button type="submit" className="rounded-[12px] bg-[#5B52F0] px-4 text-[13px] font-semibold text-white">Guardar</button>
            </div>
          </form>
        ) : (
          <p className="mt-3 text-[13px] text-[var(--app-ok)]">Todo respondido. La IA ya sabe qué decir.</p>
        )}
        {learned.length > 0 && (
          <ul className="mt-4 space-y-2">
            {learned.map((l) => (
              <li key={l.q} className="rounded-[10px] border border-[var(--app-line)] px-3 py-2 text-[12.5px]">
                <Pill tone="ok">Aprendido</Pill> <b className="ml-1">{l.q}</b>
                <p className="mt-1 text-[var(--app-greige)]">{l.a}</p>
              </li>
            ))}
          </ul>
        )}
      </Box>
    </>
  );
}


function Marketing({ n }) {
  const [tab, setTab] = useState("ads");
  return (
    <>
      <Title title="Marketing" sub="Qué anuncio trae ventas y qué campañas responden tus clientes · últimos 30 días" />
      <div className="mb-4 inline-flex rounded-[12px] border border-[var(--app-line)] bg-[var(--app-paper)] p-1" role="tablist" aria-label="Marketing">
        {[["ads", "Anuncios de Meta"], ["camp", "Campañas por WhatsApp"]].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-[9px] px-3.5 py-1.5 text-[12.5px] font-semibold ${tab === k ? "bg-[#6C63FF] text-white" : "text-[var(--app-gink)]"}`}>{l}</button>
        ))}
      </div>
      {tab === "ads" ? <AdsPanel n={n} /> : <Campaigns n={n} />}
    </>
  );
}

function Campaigns({ n }) {
  const pct = (a, b) => (b ? Math.round((a / b) * 100) + " %" : "—");
  return (
    <>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat s={{ label: "Mensajes enviados", value: n.campaigns.reduce((a, c) => a + c.sent, 0).toLocaleString("es-CO"), hint: "con plantillas aprobadas" }} />
        <Stat s={{ label: "Leídos", value: pct(n.campaigns.reduce((a, c) => a + c.read, 0), n.campaigns.reduce((a, c) => a + c.sent, 0)), hint: "promedio de las campañas", tone: "accent" }} />
        <Stat s={{ label: "Respuestas", value: n.campaigns.reduce((a, c) => a + c.replies, 0).toLocaleString("es-CO"), hint: "las atiende la IA", tone: "ok" }} />
        <Stat s={{ label: "Programadas", value: String(n.campaigns.filter((c) => !c.sent).length), hint: "próximos envíos" }} />
      </div>
      <Box className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[620px] text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-[var(--app-gink)]">
              {["Campaña", "Estado", "Enviados", "Leídos", "Respuestas", "Resultado"].map((h, i) => <th key={h} className={`px-4 py-3 font-semibold ${i > 1 ? "text-right" : ""}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {n.campaigns.map((c) => (
              <tr key={c.name} className="border-t border-[var(--app-soft)]">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3"><Pill tone={c.sent ? "ok" : "accent"}>{c.st}</Pill></td>
                <td className="px-4 py-3 text-right tabular-nums">{c.sent ? c.sent.toLocaleString("es-CO") : "—"}</td>
                <td className="px-4 py-3 text-right tabular-nums">{pct(c.read, c.sent)}</td>
                <td className="px-4 py-3 text-right tabular-nums">{c.sent ? c.replies : "—"}</td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums">{c.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </>
  );
}

function Contacts({ n, v, openChat }) {
  const [q, setQ] = useState("");
  const rows = n.leads.filter((l) => (l.name + " " + l.tags.join(" ") + " " + l.city).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Title title={v.title || v.label} sub={v.sub} />
      <label className="mb-3 flex max-w-[360px] items-center gap-2 rounded-[12px] border border-[var(--app-line)] bg-[var(--app-paper)] px-3 py-2 text-[12.5px]">
        <Search size={14} aria-hidden="true" className="text-[var(--app-greige)]" />
        <span className="sr-only">Buscar contactos</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={n.search} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--app-greige)]" />
      </label>
      <Box className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-[var(--app-gink)]">
              {["Contacto", "Canal", "Etapa", "Etiquetas", "Llegó por", "Atiende", ""].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-t border-[var(--app-soft)]">
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-2.5">
                    <Avatar name={l.name} i={n.leads.indexOf(l)} size={28} />
                    <span><b className="block font-semibold">{l.name}</b><span className="text-[11.5px] text-[var(--app-greige)]">{l.city}</span></span>
                  </span>
                </td>
                <td className="px-4 py-2.5"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: CH[l.ch].c }} />{CH[l.ch].l}</span></td>
                <td className="px-4 py-2.5">{n.stages[l.stage]}</td>
                <td className="px-4 py-2.5"><span className="flex flex-wrap gap-1">{l.tags.map((t) => <span key={t} className="rounded-[6px] bg-[var(--app-muted)] px-1.5 py-0.5 text-[11px]">{t}</span>)}</span></td>
                <td className="max-w-[180px] truncate px-4 py-2.5 text-[var(--app-greige)]">{l.source}</td>
                <td className="px-4 py-2.5"><OwnerPill owner={l.owner} /></td>
                <td className="px-4 py-2.5 text-right"><button type="button" onClick={() => openChat(l.id)} className="font-semibold text-[var(--app-accent)] hover:underline">Abrir chat</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </>
  );
}

const ST_TONE = { Confirmada: "ok", "Por confirmar": "warn", "Agendada por IA": "ai", Libre: "accent", Disponible: "ok", Reservado: "warn", Vendido: "accent" };

function NicheModule({ n }) {
  const m = n.module;
  return (
    <>
      <Title title={m.title} sub={m.sub} />
      {m.kind === "agenda" && (
        <div className="grid gap-3 lg:grid-cols-2">
          {m.cols.map((doc, ci) => (
            <Box key={doc} className="p-4">
              <p className="mb-3 flex items-center gap-2 text-[13.5px] font-semibold"><CalendarDays size={15} aria-hidden="true" className="text-[var(--app-accent)]" />{doc}</p>
              <ul className="space-y-2">
                {m.items.filter((it) => it.col === ci).map((it) => (
                  <li key={it.time} className={`flex items-center gap-3 rounded-[12px] border px-3 py-2.5 ${it.st === "Libre" ? "border-dashed border-[var(--app-line)]" : "border-[var(--app-line)] bg-[var(--app-bg)]"}`}>
                    <span className="w-[72px] shrink-0 text-[12px] font-semibold tabular-nums text-[var(--app-gink)]">{it.time}</span>
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-[13px] font-semibold">{it.who || "—"}</b>
                      <span className="block truncate text-[12px] text-[var(--app-greige)]">{it.what}</span>
                    </span>
                    <Pill tone={ST_TONE[it.st]}>{it.st === "Agendada por IA" && <Bot size={12} aria-hidden="true" />}{it.st}</Pill>
                  </li>
                ))}
              </ul>
            </Box>
          ))}
        </div>
      )}
      {m.kind === "inventory" && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {m.items.map((v) => (
            <Box key={v.name} className="overflow-hidden">
              <div className="grid h-[92px] place-items-center" style={{ background: `linear-gradient(135deg, ${v.tone[0]}, ${v.tone[1]})` }}>
                <CarFront size={40} strokeWidth={1.5} className="text-white/85" aria-hidden="true" />
              </div>
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <b className="text-[13px] font-semibold leading-tight">{v.name}</b>
                  <Pill tone={ST_TONE[v.st]}>{v.st}</Pill>
                </div>
                <p className="mt-1 text-[12px] text-[var(--app-greige)]">{v.meta}</p>
                <div className="mt-2.5 flex items-center justify-between text-[12.5px]">
                  <b className="tabular-nums">{money(v.price)}</b>
                  <span className="text-[var(--app-greige)]">{v.leads} interesados</span>
                </div>
              </div>
            </Box>
          ))}
        </div>
      )}
      {m.kind === "catalog" && (
        <Box className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-[12.5px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-[var(--app-gink)]">
                {["Producto", "Precio", "Promoción", "Precio final", "Existencias por sede"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {m.items.map((p) => (
                <tr key={p.sku} className="border-t border-[var(--app-soft)]">
                  <td className="px-4 py-2.5">
                    <span className="flex items-center gap-2.5">
                      <span className="size-9 shrink-0 rounded-[8px]" style={{ background: `linear-gradient(135deg, ${p.tone[0]}, ${p.tone[1]})` }} aria-hidden="true" />
                      <span><b className="font-semibold">{p.sku}</b> {p.name}<span className="block text-[11.5px] text-[var(--app-greige)]">{p.meta}</span></span>
                    </span>
                  </td>
                  <td className="px-4 py-2.5 tabular-nums">{money(p.price)}</td>
                  <td className="px-4 py-2.5">{p.promo ? <Pill tone="danger">-{p.promo} %</Pill> : <span className="text-[var(--app-greige)]">—</span>}</td>
                  <td className="px-4 py-2.5 font-semibold tabular-nums">{money(Math.round(p.price * (1 - p.promo / 100)))}</td>
                  <td className="px-4 py-2.5">
                    <span className="flex gap-1">
                      {p.stock.map(([sede, q]) => <span key={sede} className={`rounded-[6px] px-1.5 py-0.5 text-[11px] ${q ? "bg-[#15803D]/10 text-[var(--app-ok)]" : "bg-[var(--app-muted)] text-[var(--app-greige)] line-through"}`}>{sede} {q}</span>)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      )}
    </>
  );
}

function Cell({ c }) {
  if (c == null || c === "") return <span className="text-[var(--app-greige)]">—</span>;
  if (typeof c !== "object") return c;
  if (c.pill) return <Pill tone={c.tone}>{c.ai && <Bot size={12} aria-hidden="true" />}{c.pill}</Pill>;
  if (c.money != null) return <span className="tabular-nums">{money(c.money)}</span>;
  if (c.of) {
    const [a, b] = c.of;
    return (
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-14 rounded-full bg-[var(--app-muted)]"><span className="block h-full rounded-full bg-[#6C63FF]" style={{ width: `${(a / b) * 100}%` }} /></span>
        <span className="whitespace-nowrap tabular-nums text-[var(--app-gink)]">{c.label || `${a} de ${b}`}</span>
      </span>
    );
  }
  return <span><span className="block">{c.t}</span><span className="text-[11.5px] text-[var(--app-greige)]">{c.sub}</span></span>;
}

function TableView({ t }) {
  return (
    <>
      <Title title={t.title} sub={t.sub} />
      {t.kpis && <div className="mb-3 grid grid-cols-2 gap-3 xl:grid-cols-4">{t.kpis.map((k) => <Stat key={k.label} s={k} />)}</div>}
      <Box className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-[12.5px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.05em] text-[var(--app-gink)]">
              {t.cols.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, i) => (
              <tr key={i} className="border-t border-[var(--app-soft)]">
                {r.map((c, j) => <td key={j} className={`px-4 py-2.5 ${j === 0 ? "font-semibold" : ""}`}><Cell c={c} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
      {t.foot && <p className="mt-3 text-[12px] text-[var(--app-greige)]">{t.foot}</p>}
    </>
  );
}

/* ---------- contenedor ---------- */

export default function Demo({ niche }) {
  const [nicheKey, setNicheKey] = useState(niche || NICHES[0].key);
  const [view, setView] = useState("dash");
  const [state, setState] = useState({}); // por nicho: { selected, agentOn, extra, learned }
  const n = NICHES.find((x) => x.key === nicheKey);
  const s = useMemo(() => ({ selected: n.leads[0].id, agentOn: {}, extra: {}, learned: [], ...state[nicheKey] }), [state, nicheKey, n]);
  const patch = (p) => setState((st) => ({ ...st, [nicheKey]: { ...s, ...p } }));

  const openChat = (id) => { patch({ selected: id }); setView("chat"); };
  const send = (id, text) => {
    const now = new Date().toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" });
    patch({ extra: { ...s.extra, [id]: [...(s.extra[id] || []), { from: "me", text, t: now }] }, agentOn: { ...s.agentOn, [id]: false } });
  };
  const unread = n.leads.reduce((a, l) => a + (l.unread || 0), 0);
  const views = viewsFor(n);
  const v = views.find((x) => x.id === view) || views[0];

  return (
    <Words.Provider value={{ agent: n.agentName, team: n.teamLabel }}>
      {!niche && (
      <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
        <span className="text-[14px] text-muted">{DEMO.switchLabel}</span>
        <div className="inline-flex rounded-full border border-line bg-surface p-1" role="group" aria-label={DEMO.switchLabel}>
          {NICHES.map((x) => (
            <button
              key={x.key}
              type="button"
              aria-pressed={x.key === nicheKey}
              onClick={() => { setNicheKey(x.key); setView("dash"); }}
              className={`rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors ${x.key === nicheKey ? "bg-[#5B52F0] text-white" : "text-muted hover:text-fg"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
      )}

      <div className="overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-frame shadow-[var(--shadow)]">
        <div className="flex h-9 items-center gap-1.5 px-4">
          <span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" />
          <span className="ml-auto rounded-full bg-[#F59E0B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24]">{DEMO.badge}</span>
        </div>
        <div className="flex h-[640px] flex-col bg-[var(--app-bg)] text-[var(--app-ink)] md:h-[700px] md:flex-row">
          {/* riel de módulos: vertical en escritorio, horizontal en móvil */}
          <nav aria-label="Secciones de la demo" className="shrink-0 border-b border-[var(--app-line)] bg-[var(--app-paper)] md:flex md:w-[84px] md:flex-col md:items-center md:border-b-0 md:border-r md:py-3">
            <div className="hidden pb-3 md:block"><OrbixMark size={30} /></div>
            <ul className="flex gap-1 overflow-x-auto px-2 py-1.5 md:min-h-0 md:flex-col md:gap-1 md:overflow-y-auto md:px-0 md:py-0">
              {views.map((v) => {
                const Icon = v.icon;
                const active = v.id === view;
                const badge = v.id === "chat" ? unread : v.id === "pipe" ? n.leads.filter((l) => l.late).length : 0;
                return (
                  <li key={v.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setView(v.id)}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex w-[72px] flex-col items-center gap-1 rounded-[12px] px-0.5 py-2 text-[10px] font-medium leading-[1.15] ${active ? "bg-[#6C63FF]/12 text-[var(--app-accent)]" : "text-[var(--app-greige)] hover:bg-[var(--app-muted)] hover:text-[var(--app-ink)]"}`}
                    >
                      <Icon size={19} aria-hidden="true" strokeWidth={active ? 2.2 : 1.8} />
                      <span className="max-w-full text-center">{v.label}</span>
                      {badge > 0 && <span className="absolute right-2 top-1 grid min-w-4 place-items-center rounded-full bg-[#B91C1C] px-1 text-[9.5px] font-bold leading-4 text-white">{badge}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <span className="mt-auto hidden md:block"><Avatar name="Valentina Ortiz" i={0} size={34} /></span>
          </nav>

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            {/* barra superior */}
            <div className="flex items-center gap-3 border-b border-[var(--app-line)] bg-[var(--app-paper)] px-4 py-2.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-[#6C63FF] text-[12px] font-bold text-white" aria-hidden="true">{n.business[0]}</span>
              <span className="min-w-0">
                <b className="block truncate text-[13px] font-semibold">{n.business}</b>
                <span className="hidden text-[11px] text-[var(--app-greige)] sm:block">{n.team}</span>
              </span>
              <span className="ml-auto hidden items-center gap-2 rounded-[10px] border border-[var(--app-line)] px-3 py-1.5 text-[12px] text-[var(--app-greige)] lg:flex">
                <Search size={13} aria-hidden="true" /> {n.search}
              </span>
              <span className="ml-auto flex items-center gap-1.5 lg:ml-0" title="Canales conectados">
                {Object.values(CH).map((c) => <span key={c.l} className="size-2.5 rounded-full ring-2 ring-[var(--app-paper)]" style={{ background: c.c }} aria-label={`${c.l} conectado`} />)}
              </span>
              <span className="hidden items-center gap-1.5 rounded-full bg-[#15803D]/10 px-2.5 py-1 text-[11.5px] font-semibold text-[var(--app-ok)] sm:flex"><Bot size={13} aria-hidden="true" />{n.agentName} activo</span>
              <Bell size={17} className="hidden text-[var(--app-greige)] sm:block" aria-hidden="true" />
            </div>

            <div className={`min-h-0 flex-1 ${view === "chat" ? "overflow-hidden" : "overflow-y-auto p-4 md:p-6"}`}>
              {view === "dash" && <Dashboard n={n} openChat={openChat} />}
              {view === "chat" && (
                <Chat
                  n={n}
                  v={v}
                  selected={s.selected}
                  setSelected={(id) => patch({ selected: id })}
                  agentOn={s.agentOn}
                  setAgentOn={(id, v) => patch({ agentOn: { ...s.agentOn, [id]: v } })}
                  extra={s.extra}
                  send={send}
                />
              )}
              {view === "contacts" && <Contacts n={n} v={v} openChat={openChat} />}
              {view === "pipe" && <Pipeline n={n} v={v} openChat={openChat} agentOn={s.agentOn} />}
              {view === "module" && <NicheModule n={n} />}
              {view === "mkt" && <Marketing n={n} />}
              {view.startsWith("t:") && <TableView t={n.tables[view.slice(2)]} />}
              {view === "agent" && <Agent n={n} v={v} learned={s.learned} learn={(q, a) => patch({ learned: [...s.learned, { q, a }] })} />}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[13px] text-muted">{DEMO.note}</p>
    </Words.Provider>
  );
}
