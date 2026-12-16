import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import * as XLSX from 'xlsx';
import { PrismaService } from '../prisma/prisma.service';
import { ReportingService } from './reporting.service';
import { AnnexesService } from './annexes.service';

const PDF_NAMES = ['bilan', 'compte-de-resultat', 'tableau-emplois-ressources', 'annexes', 'annexes-smt', 'bailleur'] as const;
type PdfName = (typeof PDF_NAMES)[number];

const PAGE_WIDTH = 595.28;
const MARGIN = 40;

@Injectable()
export class ExportsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly reporting: ReportingService,
    private readonly annexes: AnnexesService,
  ) {}

  async pdf(
    tenantId: string,
    name: string,
    entityId: string,
    fiscalYearId: string,
    donorId?: string,
  ): Promise<{ buffer: Buffer; filename: string }> {
    if (!PDF_NAMES.includes(name as PdfName)) {
      throw new BadRequestException(`Rapport PDF inconnu : ${name}. Rapports disponibles : ${PDF_NAMES.join(', ')}`);
    }
    const fiscalYear = await this.prisma.fiscalYear.findFirst({ where: { tenantId, id: fiscalYearId, entityId } });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable pour cette entité');
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');

    const doc = new PDFDocument({ size: 'A4', margin: MARGIN });
    const chunks: Buffer[] = [];
    doc.on('data', (c: Buffer) => chunks.push(c));
    const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

    const periode = `Exercice ${fiscalYear.code} — du ${fiscalYear.startDate.toISOString().slice(0, 10)} au ${fiscalYear.endDate.toISOString().slice(0, 10)}`;

    if (name === 'bilan') {
      const r = await this.reporting.bilan(tenantId, entityId, fiscalYearId);
      this.header(doc, 'Bilan', `${entity.name}${entity.ninea ? ` — NINEA ${entity.ninea}` : ''} — ${periode}`);
      this.section(doc, 'ACTIF');
      this.kvTable(doc, [
        ['Actif immobilisations (net)', r.actif.immobilisations],
        ['Actif circulant', r.actif.actifCirculant],
        ['Trésorerie', r.actif.tresorerie],
        ['TOTAL ACTIF', r.actif.total],
      ], true);
      this.section(doc, 'PASSIF');
      this.kvTable(doc, [
        ['Fonds propres', r.passif.fondsPropres],
        ['Fonds affectés (dons, legs)', r.passif.fondsAffectes],
        ['Dettes financières', r.passif.dettesFinancieres],
        ['Passif circulant', r.passif.passifCirculant],
        ['TOTAL PASSIF', r.passif.total],
      ], true);
      this.section(doc, 'Détail actif immobilisé');
      this.lineTable(doc, ['Compte', 'Libellé', 'Solde net'], r.detail.immobilisations.map((l) => [l.code, l.label, l.net]));
      this.section(doc, 'Détail passif circulant');
      this.lineTable(doc, ['Compte', 'Libellé', 'Solde net'], r.detail.passifCirculant.map((l) => [l.code, l.label, -l.net]));
    } else if (name === 'compte-de-resultat') {
      const r = await this.reporting.compteResultat(tenantId, entityId, fiscalYearId);
      this.header(doc, 'Compte de résultat', `${entity.name}${entity.ninea ? ` — NINEA ${entity.ninea}` : ''} — ${periode}`);
      this.section(doc, 'Produits');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.revenus.map((l) => [l.code, l.label, -l.net]));
      this.section(doc, 'Charges');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.charges.map((l) => [l.code, l.label, l.net]));
      this.kvTable(doc, [
        ['Total produits', r.totalRevenus],
        ['Total charges', r.totalCharges],
        ['Résultat des activités ordinaires', r.resultatActivitesOrdinaires],
        ['Résultat HAO', r.resultatHao],
        ['RÉSULTAT NET', r.resultatNet],
      ], true);
    } else if (name === 'tableau-emplois-ressources') {
      const r = await this.reporting.tableauEmploisRessources(tenantId, entityId, fiscalYearId);
      this.header(doc, 'Tableau des emplois et ressources', `${entity.name} — ${periode}`);
      this.section(doc, 'Ressources');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.ressources.map((l) => [l.code, l.label, -l.net]));
      this.section(doc, 'Emplois — immobilisations');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.emploisImmobilisations.map((l) => [l.code, l.label, l.net]));
      this.kvTable(doc, [
        ['Total ressources', r.totals.ressources],
        ['Total emplois', r.totals.emplois],
        ['Excédent / déficit', r.totals.excedentDeficit],
      ], true);
    } else if (name === 'annexes') {
      const r = await this.annexes.annexes(tenantId, entityId, fiscalYearId);
      this.header(doc, 'Annexes aux états financiers', `${entity.name}${r.entity.ninea ? ` — NINEA ${r.entity.ninea}` : ''} — ${periode}`);
      this.section(doc, 'A. Immobilisations');
      this.lineTable(doc, ['Compte', 'Brut', 'Amortissements', 'Net'], r.immobilisations.lignes.map((l) => [l.code, l.brut, l.amortissements, l.net]));
      this.kvTable(doc, [
        ['Total brut', r.immobilisations.totaux.brut],
        ['Total amortissements', r.immobilisations.totaux.amortissements],
        ['Total net', r.immobilisations.totaux.net],
        ['Dotations de l\'exercice', r.amortissementsExercice.total],
      ], true);
      this.section(doc, 'B. Créances et dettes');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.creancesDettes.creances.map((l) => [l.code, l.label, l.net]));
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.creancesDettes.dettes.map((l) => [l.code, l.label, l.net]));
      this.section(doc, 'C. Fonds dédiés et subventions');
      this.lineTable(doc, ['Compte', 'Libellé', 'Solde créditeur'], r.fondsDedies.comptes.map((l) => [l.code, l.label, -l.net]));
      this.lineTable(doc, ['Bailleur', 'Fonds reçus sur l\'exercice'], r.fondsDedies.parBailleur.map((b) => [`${b.code} — ${b.name}`, b.montant]));
      this.section(doc, 'D. Trésorerie');
      this.lineTable(doc, ['Compte', 'Libellé', 'Solde'], r.tresorerie.comptes.map((l) => [l.code, l.label, l.net]));
      this.section(doc, 'E. Effectif et masse salariale');
      this.kvTable(doc, [
        ['Effectif payé', r.masseSalariale.effectif],
        ['Brut', r.masseSalariale.brut],
        ['CNSS salarié', r.masseSalariale.cnssEmployee],
        ['CNSS employeur', r.masseSalariale.cnssEmployer],
        ['ITS', r.masseSalariale.its],
        ['Net payé', r.masseSalariale.net],
        ['Coût employeur total', r.masseSalariale.coutEmployeur],
      ], true);
      this.section(doc, 'F. Dons reçus (registre Art. 17)');
      this.lineTable(doc, ['Nature', 'Valorisation FCFA'], r.donsRecus.parNature.map((n) => [n.nature, n.montant]));
      this.kvTable(doc, [['Nombre de dons', r.donsRecus.count], ['Total valorisé', r.donsRecus.total]], true);
    } else if (name === 'annexes-smt') {
      const r = await this.annexes.annexesSmt(tenantId, entityId, fiscalYearId);
      this.header(doc, 'Annexes SMT', `${entity.name}${r.entity.ninea ? ` — NINEA ${r.entity.ninea}` : ''} — ${periode}`);
      this.section(doc, 'Livre de trésorerie');
      this.lineTable(doc, ['Date', 'Pièce', 'Libellé', 'Entrées', 'Sorties'], r.livreTresorerie.map((l) => [l.date, l.piece ?? '—', l.description, l.entree, l.sortie]));
      this.kvTable(doc, [['Trésorerie fin d\'exercice', r.tresorerieFinExercice]], true);
      this.section(doc, 'Créances');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.creances.map((l) => [l.code, l.label, l.net]));
      this.section(doc, 'Dettes');
      this.lineTable(doc, ['Compte', 'Libellé', 'Montant'], r.dettes.map((l) => [l.code, l.label, l.net]));
    } else if (name === 'bailleur') {
      if (!donorId) throw new BadRequestException('Paramètre donorId requis pour le rapport bailleur');
      const r = await this.annexes.rapportBailleurFormate(tenantId, entityId, donorId, fiscalYearId);
      this.header(doc, r.entete.titre, `${r.entete.entity.name}${r.entete.entity.ninea ? ` — NINEA ${r.entete.entity.ninea}` : ''} — ${r.entete.exercice.startDate} au ${r.entete.exercice.endDate}`);
      this.section(doc, 'I. Synthèse financière');
      this.kvTable(doc, [
        ['Total engagé (conventions)', r.synthese.totalEngage],
        ['Fonds reçus', r.synthese.fondsRecus],
        ['Total dépensé', r.synthese.totalDepense],
        ['Solde disponible', r.synthese.solde],
        ...(r.synthese.tauxExecution !== null ? [['Taux d\'exécution', `${r.synthese.tauxExecution} %`] as [string, string | number]] : []),
      ], true);
      this.section(doc, 'II. Dépenses par nature économique');
      this.lineTable(doc, ['Classe', 'Nature', 'Montant'], r.depensesParNature.map((n) => [n.code, n.label, n.montant]));
      this.section(doc, 'III. Dépenses par projet');
      this.lineTable(doc, ['Projet', 'Libellé', 'Montant'], r.depensesParProjet.map((p) => [p.code, p.name, p.montant]));
      this.section(doc, 'IV. Chronologie des mouvements');
      this.lineTable(doc, ['Date', 'Pièce', 'Libellé', 'Projet', 'Montant'], r.chronologie.map((c) => [c.date, c.piece ?? '—', c.description, c.projet ?? '—', c.montant]));
      this.signatures(doc, r.signatures);
    }

    doc.end();
    const buffer = await done;
    return { buffer, filename: `${name}-${fiscalYear.code}.pdf` };
  }

  async excel(tenantId: string, entityId: string, fiscalYearId: string, donorId?: string): Promise<{ buffer: Buffer; filename: string }> {
    const fiscalYear = await this.prisma.fiscalYear.findFirst({ where: { tenantId, id: fiscalYearId, entityId } });
    if (!fiscalYear) throw new NotFoundException('Exercice introuvable pour cette entité');
    const entity = await this.prisma.entity.findFirst({ where: { tenantId, id: entityId } });
    if (!entity) throw new NotFoundException('Entité introuvable');

    const wb = XLSX.utils.book_new();
    const entityRow = [
      [entity.name],
      [entity.ninea ? `NINEA : ${entity.ninea}` : ''],
      [`Exercice ${fiscalYear.code} — du ${fiscalYear.startDate.toISOString().slice(0, 10)} au ${fiscalYear.endDate.toISOString().slice(0, 10)}`],
      [],
    ];

    const bilan = await this.reporting.bilan(tenantId, entityId, fiscalYearId);
    this.sheet(wb, 'Bilan', [
      ...entityRow,
      ['ACTIF', ''],
      ['Actif immobilisations (net)', bilan.actif.immobilisations],
      ['Actif circulant', bilan.actif.actifCirculant],
      ['Trésorerie', bilan.actif.tresorerie],
      ['TOTAL ACTIF', bilan.actif.total],
      [],
      ['PASSIF', ''],
      ['Fonds propres', bilan.passif.fondsPropres],
      ['Fonds affectés', bilan.passif.fondsAffectes],
      ['Dettes financières', bilan.passif.dettesFinancieres],
      ['Passif circulant', bilan.passif.passifCirculant],
      ['TOTAL PASSIF', bilan.passif.total],
      ['Résultat net', bilan.resultatNet],
    ]);

    const cr = await this.reporting.compteResultat(tenantId, entityId, fiscalYearId);
    this.sheet(wb, 'Compte de résultat', [
      ...entityRow,
      ['Compte', 'Libellé', 'Produits'],
      ...cr.revenus.map((l) => [l.code, l.label, -l.net]),
      [],
      ['Compte', 'Libellé', 'Charges'],
      ...cr.charges.map((l) => [l.code, l.label, l.net]),
      [],
      ['Total produits', cr.totalRevenus],
      ['Total charges', cr.totalCharges],
      ['Résultat des activités ordinaires', cr.resultatActivitesOrdinaires],
      ['Résultat HAO', cr.resultatHao],
      ['RÉSULTAT NET', cr.resultatNet],
    ]);

    const ter = await this.reporting.tableauEmploisRessources(tenantId, entityId, fiscalYearId);
    this.sheet(wb, 'Tableau emplois-ressources', [
      ...entityRow,
      ['Ressources'],
      ...ter.ressources.map((l) => [l.code, l.label, -l.net]),
      [],
      ['Emplois — immobilisations'],
      ...ter.emploisImmobilisations.map((l) => [l.code, l.label, l.net]),
      [],
      ['Total ressources', ter.totals.ressources],
      ['Total emplois', ter.totals.emplois],
      ['Excédent / déficit', ter.totals.excedentDeficit],
    ]);

    const annexes = await this.annexes.annexes(tenantId, entityId, fiscalYearId);
    this.sheet(wb, 'Annexe Immobilisations', [
      ...entityRow,
      ['Compte', 'Brut', 'Amortissements', 'Net'],
      ...annexes.immobilisations.lignes.map((l) => [l.code, l.brut, l.amortissements, l.net]),
      ['TOTAUX', annexes.immobilisations.totaux.brut, annexes.immobilisations.totaux.amortissements, annexes.immobilisations.totaux.net],
      [],
      ['Immobilisation', 'Compte', 'Acquisition', 'Brut', 'Amort. cumulés', 'Net', 'Statut'],
      ...annexes.immobilisations.detail.map((d) => [d.code, d.category, d.acquisitionDate, d.brut, d.amortissementsCumules, d.net, d.status]),
    ]);
    this.sheet(wb, 'Annexe Amortissements', [
      ...entityRow,
      ['Immobilisation', 'Compte', 'Dotation exercice'],
      ...annexes.amortissementsExercice.lignes.map((l) => [l.code, l.accountCode, l.dotation]),
      ['TOTAL', '', annexes.amortissementsExercice.total],
    ]);
    this.sheet(wb, 'Annexe Créances-Dettes', [
      ...entityRow,
      ['Créances (clients)'],
      ...annexes.creancesDettes.creances.map((l) => [l.code, l.label, l.net]),
      ['Total créances', '', annexes.creancesDettes.totaux.creances],
      [],
      ['Dettes (fournisseurs)'],
      ...annexes.creancesDettes.dettes.map((l) => [l.code, l.label, l.net]),
      ['Total dettes', '', annexes.creancesDettes.totaux.dettes],
      [],
      ['Personnel'],
      ...annexes.creancesDettes.personnel.map((l) => [l.code, l.label, l.net]),
      [],
      ['État'],
      ...annexes.creancesDettes.etat.map((l) => [l.code, l.label, l.net]),
    ]);
    this.sheet(wb, 'Annexe Fonds dédiés', [
      ...entityRow,
      ['Compte', 'Libellé', 'Solde créditeur'],
      ...annexes.fondsDedies.comptes.map((l) => [l.code, l.label, -l.net]),
      ['Total', '', annexes.fondsDedies.total],
      [],
      ['Bailleur', 'Fonds reçus sur l\'exercice'],
      ...annexes.fondsDedies.parBailleur.map((b) => [`${b.code} — ${b.name}`, b.montant]),
    ]);
    this.sheet(wb, 'Annexe Trésorerie', [
      ...entityRow,
      ['Compte', 'Libellé', 'Solde'],
      ...annexes.tresorerie.comptes.map((l) => [l.code, l.label, l.net]),
      ['Total', '', annexes.tresorerie.total],
    ]);
    this.sheet(wb, 'Annexe Masse salariale', [
      ...entityRow,
      ['Indicateur', 'Valeur'],
      ['Effectif payé', annexes.masseSalariale.effectif],
      ['Brut', annexes.masseSalariale.brut],
      ['CNSS salarié', annexes.masseSalariale.cnssEmployee],
      ['CNSS employeur', annexes.masseSalariale.cnssEmployer],
      ['ITS', annexes.masseSalariale.its],
      ['Net payé', annexes.masseSalariale.net],
      ['Coût employeur total', annexes.masseSalariale.coutEmployeur],
    ]);
    this.sheet(wb, 'Annexe Dons reçus', [
      ...entityRow,
      ['Nature', 'Valorisation FCFA'],
      ...annexes.donsRecus.parNature.map((n) => [n.nature, n.montant]),
      [`Total (${annexes.donsRecus.count} dons)`, '', annexes.donsRecus.total],
    ]);

    if (donorId) {
      const r = await this.annexes.rapportBailleurFormate(tenantId, entityId, donorId, fiscalYearId);
      this.sheet(wb, 'Rapport bailleur', [
        [r.entete.titre],
        [`${r.entete.entity.name}${r.entete.entity.ninea ? ` — NINEA ${r.entete.entity.ninea}` : ''}`],
        [],
        ['Synthèse', ''],
        ['Total engagé (conventions)', r.synthese.totalEngage],
        ['Fonds reçus', r.synthese.fondsRecus],
        ['Total dépensé', r.synthese.totalDepense],
        ['Solde disponible', r.synthese.solde],
        ['Taux d\'exécution (%)', r.synthese.tauxExecution ?? ''],
        [],
        ['Conventions'],
        ['N°', 'Catégorie', 'Devise', 'Montant origine', 'Taux', 'Engagé FCFA', 'Statut'],
        ...r.conventions.map((g) => [g.grantNumber, g.category, g.currency, g.originalAmount ?? '', g.exchangeRate ?? '', g.totalAmount, g.status]),
        [],
        ['Dépenses par nature'],
        ['Classe', 'Nature', 'Montant'],
        ...r.depensesParNature.map((n) => [n.code, n.label, n.montant]),
        [],
        ['Dépenses par projet'],
        ['Projet', 'Libellé', 'Montant'],
        ...r.depensesParProjet.map((p) => [p.code, p.name, p.montant]),
        [],
        ['Chronologie des mouvements'],
        ['Date', 'Pièce', 'Libellé', 'Projet', 'Montant'],
        ...r.chronologie.map((c) => [c.date, c.piece ?? '', c.description, c.projet ?? '', c.montant]),
      ]);
    }

    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
    return { buffer, filename: `etats-financiers-${fiscalYear.code}.xlsx` };
  }

  private sheet(wb: XLSX.WorkBook, name: string, rows: unknown[]) {
    const ws = XLSX.utils.aoa_to_sheet(rows as unknown[][]);
    XLSX.utils.book_append_sheet(wb, ws, name.slice(0, 31));
  }

  private header(doc: PDFKit.PDFDocument, title: string, subtitle: string) {
    doc.fontSize(16).text(title, { align: 'center' });
    doc.moveDown(0.3);
    doc.fontSize(9).text(subtitle, { align: 'center' });
    doc.moveDown(0.5);
    doc.moveTo(MARGIN, doc.y).lineTo(PAGE_WIDTH - MARGIN, doc.y).stroke();
    doc.moveDown(0.6);
  }

  private section(doc: PDFKit.PDFDocument, title: string) {
    doc.moveDown(0.5);
    doc.fontSize(11).text(title, { characterSpacing: 0.5 });
    doc.moveDown(0.3);
  }

  private kvTable(doc: PDFKit.PDFDocument, rows: Array<[string, string | number]>, boldLast: boolean) {
    rows.forEach(([label, value], i) => {
      const bold = boldLast && i === rows.length - 1;
      doc.fontSize(9).font(bold ? 'Helvetica-Bold' : 'Helvetica');
      const y = doc.y;
      doc.text(label, MARGIN, y, { width: 340 });
      doc.text(typeof value === 'number' ? value.toLocaleString('fr-FR') : String(value), MARGIN + 360, y, { width: 155, align: 'right' });
      doc.font('Helvetica');
      doc.moveDown(0.35);
    });
  }

  private lineTable(doc: PDFKit.PDFDocument, headers: string[], rows: Array<Array<string | number>>) {
    if (!rows.length) {
      doc.fontSize(9).fillColor('#888').text('Aucune donnée sur la période.').fillColor('#000');
      doc.moveDown(0.4);
      return;
    }
    const colCount = headers.length;
    const usable = PAGE_WIDTH - 2 * MARGIN;
    const widths = headers.map((h) => (h === 'Libellé' || h === 'Nature' || h === 'Description' || h === 'Pièce' ? 220 / Math.max(colCount - 1, 1) : (usable - 220) / colCount));
    const total = widths.reduce((s, w) => s + w, 0);
    const scale = usable / total;
    const finalWidths = widths.map((w) => w * scale);

    const drawRow = (cells: string[], bold = false) => {
      doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(8);
      const y = doc.y;
      let x = MARGIN;
      cells.forEach((cell, i) => {
        doc.text(cell, x, y, { width: finalWidths[i], lineBreak: false, ellipsis: true });
        x += finalWidths[i];
      });
      doc.font('Helvetica');
      doc.moveDown(0.3);
      doc.moveTo(MARGIN, doc.y).lineTo(PAGE_WIDTH - MARGIN, doc.y).strokeColor('#dddddd').stroke().strokeColor('#000');
    };

    doc.moveDown(0.1);
    drawRow(headers, true);
    for (const row of rows) {
      if (doc.y > 770) {
        doc.addPage();
        drawRow(headers, true);
      }
      drawRow(row.map((c) => (typeof c === 'number' ? c.toLocaleString('fr-FR') : c ?? '')));
    }
    doc.moveDown(0.5);
  }

  private signatures(doc: PDFKit.PDFDocument, labels: string[]) {
    doc.moveDown(1.5);
    const usable = PAGE_WIDTH - 2 * MARGIN;
    const width = usable / labels.length;
    labels.forEach((label, i) => {
      const x = MARGIN + i * width;
      doc.fontSize(9).font('Helvetica-Bold').text(label, x, doc.y, { width: width - 20, align: 'center' });
      doc.font('Helvetica');
      doc.moveDown(2.2);
      doc.moveTo(x + 10, doc.y).lineTo(x + width - 30, doc.y).stroke();
      doc.fontSize(7).fillColor('#666').text('Nom, date et signature', x, doc.y + 2, { width: width - 20, align: 'center' });
      doc.fillColor('#000');
      doc.moveDown(0.5);
    });
  }
}
