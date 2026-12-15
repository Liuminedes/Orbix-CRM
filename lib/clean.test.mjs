// Prueba del filtro: node lib/clean.test.mjs
import assert from "node:assert/strict";
import { findProfanity } from "./clean.js";

const bad = [
  "esto es una mierda", "Hijueputa", "malparidos todos", "p u t a", "P.U.T.A", "puuuuta", "m1erd4",
  "HPTA", "que gonorrea", "qué marica tan lento", "fucking service", "you are an asshole", "COÑO", "pendejadas",
];
const good = [
  "Hola, quiero una demo de Orbix para mi clínica", "Vendemos computadores y portátiles HP", "Tengo un concesionario en Cali",
  "Necesito calcular el envío a Barranquilla", "Somos una clínica de estética con 3 sedes", "Me interesa la agenda de citas",
  "We sell sneakers and shirts", "Disputa con la competencia", "Reputación de la marca", "Mi correo es ana.torres@empresa.co",
  "Cuántos carros tienen en inventario", "Pollo y carne a domicilio", "Calculadora de cuotas", "Español, inglés y portugués",
];

for (const t of bad) assert.ok(findProfanity(t), `debería bloquear: ${t}`);
for (const t of good) assert.equal(findProfanity(t), null, `no debería bloquear: ${t}`);
assert.ok(findProfanity("", null, "nombre ok", "mensaje con mierda"));
console.log(`ok: ${bad.length} bloqueados, ${good.length} permitidos`);
