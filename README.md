# SYCEBNL-Mistral

Comptabilité multi-tenant **OHADA SYCEBNL** pour entités à but non lucratif :
associations, ordres professionnels, fondations, ONG à projets de
développement. De la saisie comptable à la clôture des comptes annuels.

## Contenu du dépôt

| Dossier | Rôle |
| --- | --- |
| `backend/` | API NestJS + Prisma + PostgreSQL : tenancy, exercices, plan de comptes SYCEBNL (949 comptes classes 1–9), écritures en partie double, journaux, clôture, états financiers |
| `frontend/` | Angular 18 + PrimeNG 18 : saisie, journaux, exercices, clôture, états |
| `skills/sycebnl-comptabilite/` | Skill métier : Acte uniforme SYCEBNL (JO OHADA 22/02/2023) OCR, guide d'application (22 cas corrigés), plan de comptes, modèles d'états |
| `docs/architecture.md` | Architecture technique et cycle de clôture |
| `install.bat` | Installation des prérequis puis lancement (Windows) |
| `start.bat` | Démarrage seul, sans réinstallation (Windows) |

## Fonctionnalités livrées

- **Multi-tenant** (JWT + `tenantId` sur toutes les données) et **multi-exercices** (périodes mensuelles, chaînage N-1)
- **Plan de comptes SYCEBNL officiel** installé par entité (949 comptes, classes 1 à 9)
- **Saisie en partie double** avec contrôle d'équilibre, journaux (OD, BQ, CA, ACH, VTE, trésorerie SMT, à-nouveaux), pièces, analytique projet/bailleur
- **Clôture automatisée** : checklist, soldes des comptes de gestion, résultat (131/139), affectation selon le type d'entité (128 association / 165 ONG à projet), à-nouveaux, verrouillage + audit
- **États financiers** : Bilan, Compte de résultat (+ HAO), Tableau emplois-ressources (projets), variante SMT, rapport par bailleur
- Refus de saisie sur exercice clôturé, périodes fermées, écritures déséquilibrées

## Démarrage rapide

**Windows** : double-cliquez sur `install.bat`. Le script vérifie et installe
les prérequis (Node.js LTS via winget ; base de données via Docker en
priorité, sinon PostgreSQL local), crée l'utilisateur et la base `sycebnl`,
installe les dépendances backend et frontend, applique les migrations
Prisma, puis lance l'application via `start.bat` : API
(http://localhost:3000) et interface (http://localhost:4200) dans deux
fenêtres. Idempotent : relancez-le sans risque.

Les fois suivantes, double-cliquez directement sur `start.bat` : il démarre
la base de données (Docker ou PostgreSQL local), vérifie l'installation,
applique les migrations Prisma puis lance l'API et l'interface.

**Linux / macOS** : voir `docs/architecture.md`.

## Statut

Socle validé par un scénario fonctionnel de bout en bout (inscription →
entité ONG → exercice 2024 → écritures → clôture → états équilibrés).
