"use client";
// Animación de envío: un avión de papel vuela hacia un sobre abierto; al terminar, el sobre se cierra y aparece un check.
// phase: "sending" | "sent". Respeta "reducir movimiento": sin recorridos, solo el estado final de cada fase.
import { motion, useReducedMotion } from "framer-motion";

const ACCENT = "#8B5CF6";
const OPEN = "M40 64 L100 22 L160 64";
const CLOSED = "M40 60 L100 100 L160 60";

export default function SendAnimation({ phase = "sending" }) {
  const still = useReducedMotion();
  const sent = phase === "sent";
  const t = still ? { duration: 0 } : undefined;

  return (
    <svg viewBox="0 0 200 150" width="200" height="150" role="img" aria-label={sent ? "Correo enviado" : "Enviando correo"} className="mx-auto block overflow-visible">
      <defs>
        <radialGradient id="sa-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.35" />
          <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.ellipse cx="100" cy="92" rx="86" ry="46" fill="url(#sa-glow)"
        animate={still ? undefined : { opacity: sent ? [0.5, 1, 0.6] : [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }} />

      <motion.g animate={still || sent ? { y: 0 } : { y: [0, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
        {/* cuerpo del sobre */}
        <rect x="40" y="60" width="120" height="76" rx="12" fill="#14122a" stroke={ACCENT} strokeWidth="3" />
        {/* solapa: abierta mientras envía, cerrada al terminar */}
        <motion.path d={sent ? CLOSED : OPEN} animate={{ d: sent ? CLOSED : OPEN }} fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          transition={t || { type: "spring", stiffness: 140, damping: 14 }} />
        <path d="M44 128 L84 94 M156 128 L116 94" stroke={ACCENT} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {!sent && (
        <>
          {/* estela */}
          <motion.path d="M-8 52 Q 66 -34 100 62" fill="none" stroke="#C4B5FD" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 7"
            animate={still ? undefined : { pathLength: [0, 1, 1], opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut", times: [0, 0.6, 1] }} />
          {/* avión de papel */}
          <motion.g
            initial={{ x: -8, y: 52, scale: 1, opacity: 1, rotate: -20 }}
            animate={still ? { x: 70, y: 18, rotate: 10 } : { x: [-8, 62, 100], y: [52, 6, 58], rotate: [-25, 8, 62], scale: [1, 1.05, 0.35], opacity: [0, 1, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut", times: [0, 0.6, 1] }}
          >
            <path d="M0 0 L-34 -14 L-24 0 L-34 14 Z" fill="#C4B5FD" />
            <path d="M0 0 L-24 0 L-30 9 Z" fill={ACCENT} />
          </motion.g>
        </>
      )}

      {sent && (
        <motion.g initial={still ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ transformOrigin: "154px 56px" }}
          transition={t || { delay: 0.35, type: "spring", stiffness: 260, damping: 16 }}>
          <circle cx="154" cy="56" r="20" fill="#0c0c18" stroke="#7CFFB8" strokeWidth="3" />
          <motion.path d="M145 56 L152 63 L164 49" fill="none" stroke="#7CFFB8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
            initial={still ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={t || { delay: 0.6, duration: 0.45, ease: "easeOut" }} />
        </motion.g>
      )}
    </svg>
  );
}
