// Filtro de lenguaje para formularios: devuelve la palabra ofensiva encontrada o null.
// Misma copia en Vyntra-Orbit-Portfolio/lib/clean.js; si cambias una, cambia la otra.
// shortcut: lista fija ES/EN, sin contexto; si se cuelan casos nuevos, súmalos a WORDS o STEMS.

// Palabra completa (tras normalizar).
const WORDS = [
  "puta", "puto", "putas", "putos", "hpta", "hp ta", "ptm", "ctm", "mierda", "verga", "vergas", "culo", "culos",
  "marica", "marico", "maricon", "maricones", "chimba", "gonorrea", "carajo", "joder", "jodido", "jodida",
  "pendejo", "pendeja", "huevon", "huevona", "guevon", "guevona", "weon", "webon", "pichurria", "zorra",
  "coño", "pinga", "mamon", "mamona", "malparido", "malparida", "lambon",
  "idiota", "idiotas", "imbecil", "imbeciles", "estupido", "estupida", "tarado", "tarada", "retrasado", "mongolo",
  "fuck", "shit", "bitch", "asshole", "dick", "cunt", "bastard", "pussy", "slut", "whore", "wtf", "stfu",
];
// Raíz al inicio de la palabra (cubre plurales y derivados: hijueputas, malparidos, fucking, mierdero...).
const STEMS = [
  "hijueput", "hijuepu", "hijodeput", "malparid", "gonorre", "mierd", "pendej", "cabron", "culer", "maricon",
  "gilipoll", "fuck", "motherfuck", "shit", "bullshit", "asshol", "bitch", "verga", "chimbo", "putisim",
];

const LEET = { 0: "o", 1: "i", 3: "e", 4: "a", 5: "s", 7: "t", "@": "a", $: "s", "!": "i" };

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/ñ/g, "\u0000") // protege la ñ de "coño" antes de quitar tildes
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\u0000/g, "ñ")
    .replace(/[013457@$!]/g, (c) => LEET[c]);
}

// Junta letras sueltas separadas por espacios o signos: "p u t a", "p.u.t.a" -> "puta".
const joinSpelled = (s) => s.replace(/\b(?:[a-zñ][\s._*-]+){2,}[a-zñ]\b/g, (m) => m.replace(/[\s._*-]+/g, ""));
// "puuuuta" -> "puta"
const squeeze = (s) => s.replace(/([a-zñ])\1+/g, "$1");

const SQ_WORDS = new Set(WORDS.map((w) => squeeze(normalize(w))));
const SQ_STEMS = STEMS.map((w) => squeeze(normalize(w)));

export function findProfanity(...texts) {
  for (const text of texts) {
    if (!text) continue;
    const base = joinSpelled(normalize(text));
    const tokens = base.split(/[^a-zñ]+/).filter(Boolean);
    // también pares de palabras ("hijo de puta" queda cubierto por "puta"; "hp ta" por el par)
    for (let i = 0; i < tokens.length; i++) {
      const t = squeeze(tokens[i]);
      const pair = i + 1 < tokens.length ? squeeze(tokens[i] + " " + tokens[i + 1]) : "";
      if (SQ_WORDS.has(t) || (pair && SQ_WORDS.has(pair))) return tokens[i];
      if (SQ_STEMS.some((s) => t.startsWith(s))) return tokens[i];
    }
  }
  return null;
}

export const PROFANITY_MESSAGE = {
  es: "Por favor usa un lenguaje profesional.",
  en: "Please keep the language professional.",
};
