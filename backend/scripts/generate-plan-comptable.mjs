import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REF = process.env.SYCEBNL_PLAN_REF ?? join(process.cwd(), '..', 'skills', 'sycebnl-comptabilite', 'references', 'plan-comptable.md');
const md = readFileSync(REF, 'utf8');
const seen = new Map();
const patterns = [
  /^\|\s*\*{0,2}(\d{2,5})\*{0,2}\s*\|\s*(.+?)\s*\|?\s*$/gm,
  /^\s*-\s+\*{0,2}(\d{2,5})\*{0,2}\s+(.+?)\s*$/gm,
];
for (const re of patterns) {
  let m;
  while ((m = re.exec(md))) {
    const code = m[1];
    const label = m[2].replace(/\*\*/g, '').replace(/\(1\).*/, '').trim();
    if (!/^[\p{L}]/u.test(label)) continue;
    if (label.length < 3 || label.length > 95) continue;
    if (/[|:;]/.test(label)) continue;
    if (!seen.has(code)) seen.set(code, label);
  }
}
function fullLabel(code) {
  const parts = [];
  for (let i = 2; i <= code.length; i++) {
    const l = seen.get(code.slice(0, i));
    if (l && !parts.includes(l)) parts.push(l);
  }
  return parts.join(' - ');
}
const natureByClass = { 1: 'LIABILITY_OR_EQUITY', 2: 'ASSET', 3: 'ASSET', 4: 'LIABILITY_OR_EQUITY', 5: 'ASSET', 6: 'EXPENSE', 7: 'REVENUE', 8: 'HAO', 9: 'ANALYTIC' };
const plan = [...seen.keys()].sort().map(code => ({ code, label: fullLabel(code), class: Number(code[0]), nature: natureByClass[code[0]] }));
function emitRows(rows) {
  return "type Row = [string, string, number, AccountNatureSeed];\n\nconst ROWS: Row[] = [\n" +
    rows.map(r => ` ["${r.code}",${JSON.stringify(r.label)},${r.class},"${r.nature}"],`).join("\n") +
    "\n];\n\n";
}
writeFileSync(join(process.cwd(), 'src', 'accounting', 'data', 'plan-comptable-sycebnl.ts'),
  "// Généré depuis l'Acte uniforme SYCEBNL (Journal Officiel OHADA 22/02/2023) — ne pas éditer à la main.\n" +
  "// Régénérer avec : node scripts/generate-plan-comptable.mjs\n\n" +
  "export interface PlanAccount { code: string; label: string; class: number; nature: AccountNatureSeed; }\n\n" +
  "export type AccountNatureSeed =\n  | \"ASSET\"\n  | \"LIABILITY_OR_EQUITY\"\n  | \"EXPENSE\"\n  | \"REVENUE\"\n  | \"HAO\"\n  | \"ANALYTIC\";\n\n" +
  emitRows(plan) +
  "export const PLAN_COMPTABLE_SYCEBNL: PlanAccount[] = ROWS.map(([code, label, classe, nature]) => ({ code, label, class: classe, nature }));\n");
console.log(`Generated ${plan.length} accounts`);
