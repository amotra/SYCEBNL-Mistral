import { StatementLine } from '@prisma/client';

export function statementLineFor(code: string): StatementLine {
  const c = code.slice(0, 2);
  if (c >= '20' && c <= '29') return 'BILAN_ACTIF_IMMO';
  if (c >= '31' && c <= '39') return 'BILAN_ACTIF_CIRCULANT';
  if (['50', '51', '52', '53', '55', '57', '58'].includes(c)) {
    return 'BILAN_TRESORERIE_ACTIF';
  }
  if (c === '56') return 'BILAN_TRESORERIE_PASSIF';
  if (c >= '10' && c <= '15') return 'BILAN_FONDS_PROPRES';
  if (c === '16' || c === '17') return 'BILAN_FONDS_AFFECTES';
  if (c === '18' || c === '19') return 'BILAN_DETTES_FIN';
  if (c >= '40' && c <= '49') return 'BILAN_PASSIF_CIRCULANT';
  if (c >= '60' && c <= '69') return 'CR_CHARGES';
  if (c >= '70' && c <= '79') return 'CR_REVENUS';
  if (c >= '81' && c <= '88') return 'CR_HAO';
  return 'AUTRE';
}
