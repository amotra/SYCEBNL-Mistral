# Architecture SYCEBNL-ERP

## Vue d'ensemble

Solution SaaS **multi-tenant** de comptabilité OHADA pour entités à but non
lucratif (associations, ordres professionnels, fondations, ONG à projet),
de la saisie comptable à la clôture des comptes annuels.

- `backend/` — API NestJS (TypeScript) + Prisma ORM + PostgreSQL
- `frontend/` — Angular 18 + PrimeNG 18 (web app responsive)
- `skills/sycebnl-comptabilite/` — référentiel métier SYCEBNL (Acte uniforme
  OHADA du 22/02/2023 OCR intégré + guide d'application + plan de comptes)

## Multi-tenant

- Une table `tenants` ; chaque donnée métier porte `tenantId`.
- Le JWT porte le `tenantId` ; tous les services filtrent par `tenantId`
  (guards + services). L'isolation peut être renforcée par Row-Level
  Security PostgreSQL (migrations à ajouter).

## Multi-exercices

- `fiscal_years` chaînés (`previousFiscalYearId`), 12 `periods` mensuelles par
  exercice, statuts OPEN / CLOSING / CLOSED.
- Aucune saisie hors période ouverte ; exercice précédent à clôturer avant
  ouverture du suivant.

## Cycle de clôture (`ClosingService`)

1. Checklist : brouillons restants, périodes ouvertes, résultat net.
2. Écriture de clôture : soldes des classes 6/7/8 vers 131 (excédent) ou
   139 (déficit).
3. Affectation du résultat : 131 → 128 (association, affectation statutaire
   en AG) ou 131 → 165 (ONG à projet, fonds affectés) ; déficit → 129.
4. À-nouveaux : si l'exercice suivant existe, ouverture des comptes de bilan
   (classes 1 à 5) au journal AN.
5. Fermeture des périodes, verrouillage de l'exercice, journal d'audit.

Les rapports excluent les écritures de clôture (`isClosing`) : le compte de
résultat et le TER restent lisibles après clôture.

## États financiers produits

| Entité | États |
| --- | --- |
| Association / Ordre professionnel | Bilan, Compte de résultat, (Tableau des flux de trésorerie prévu), Notes annexes |
| ONG à projet | Tableau emplois-ressources, Tableau d'exécution budgétaire (budgets), Tableau de réconciliation de trésorerie (prévu), Bilan, Compte d'exploitation |
| SMT | Bilan simplifié, Compte de résultat trésorerie |

Rapports disponibles aujourd'hui : `GET /api/reports/bilan`,
`compte-de-resultat`, `tableau-emplois-ressources`, `smt`, `bailleur`.

## Démarrage

```bash
docker compose up -d db
cd backend && cp .env.example .env && npm install
npx prisma migrate dev && npm run start:dev
cd ../frontend && npm install && npm start
```

Frontend : http://localhost:4200 (proxy /api → http://localhost:3000).

## Modules prévus (feuille de route)

Paie/RH, immobilisations, stocks, achats/fournisseurs, ventes/clients,
projets & bailleurs (rapports détaillés), dons, cotisations, registre des
entités par type, Notes annexes complètes, tableaux de correspondance
SYSCOHADA → SYCEBNL.
