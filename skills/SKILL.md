---
name: sycebnl-comptabilite
description: >-
  Gère toute la comptabilité OHADA SYCEBNL (Acte uniforme du 22/02/2023) pour
  les entités à but non lucratif : plan de comptes classes 1 à 9, saisie
  comptable (système normal ou SMT), opérations spécifiques (dons, cotisations,
  legs, subventions, bénévoles), clôture et états financiers annuels
  (Bilan, Compte de résultat, Tableau des flux de trésorerie, Tableau
  emplois-ressources, Tableau d'exécution budgétaire, Tableau de réconciliation
  de trésorerie, Notes annexes). À utiliser pour toute question ou
  implémentation liée à la comptabilité des EBNL (associations, ordres
  professionnels, ONG/projets de développement).
---

# SYCEBNL — Système Comptable des Entités à But Non Lucratif

## Sources officielles

Les deux références OCR intégrales sont dans `references/` :

- `references/acte-uniforme-syscebnl-2023.md` — Acte uniforme relatif au SYCEBNL,
  Journal Officiel OHADA n° spécial du 22/02/2023 (438 pages OCR) :
  cadre conceptuel, plan de comptes complet (classes 1 à 9), fonctionnement des
  comptes, opérations spécifiques, modèles d'états financiers.
- `references/guide-application-syscebnl.md` — Guide d'application SYCEBNL
  (22 cas pratiques corrigés avec écritures types).

**Avant toute écriture non triviale, chercher le cas dans ces deux fichiers**
(grep sur le numéro de compte, par exemple `grep -n "165" references/*.md`).
En cas de doute sur un traitement, citer la règle trouvée ; ne jamais inventer
un compte ou un schéma d'écriture.

## 1. Types d'entités et régimes

Deux familles d'EBNL, chacune avec ses états financiers propres :

| Type d'entité | Écritures | États financiers annuels |
| --- | --- | --- |
| Association, fondation, **Ordre professionnel** | Système normal | Bilan + Compte de résultat + Tableau des flux de trésorerie + Notes annexes |
| **Projet de développement / ONG à projet** (financés par bailleurs) | Système normal, sans amortissements ni dépréciations sur charges (compte d'exploitation soldé à zéro par les ressources) | Tableau emplois-ressources + Tableau d'exécution budgétaire + Tableau de réconciliation de trésorerie + Bilan + Compte d'exploitation + Notes annexes |
| **SMT** (Système Minimal de Trésorerie) — petites entités, comptabilité de trésorerie | Journal unique de trésorerie, encaissements/décaissements uniquement | Bilan simplifié + Compte de résultat + Notes annexes |

Seuils SMT (article 6) : éligible si chaque catégorie de ressources annuelles
(subventions, cotisations, dons/legs, ressources du projet, autres) ≤ 30 000 000
FCFA. Dépassement d'un seul seuil, ou cumul > 30 MFCFA sur deux exercices
consécutifs ⇒ Système normal. Option possible pour le Système normal.

## 2. Plan de comptes (résumé des masses)

Détail complet des comptes dans le fichier `references/acte-uniforme-syscebnl-2023.md`
(rechercher « CLASSE n »). Masses principales :

- **Classe 1 — Ressources durables** : 10 Dotations (101 sans droit de reprise
  numéraire/nature, 102 avec droit de reprise, 103 Droit d'entrée, 104
  Dotation consomptible + 1049 inscrite au compte de résultat) ; 11 Réserves ;
  12 Report à nouveau (121 excédents, 128 résultat en instance d'affectation,
  129 déficits) ; 13 Résultat net (131 excédent / 139 déficit, ou « solde des
  opérations de l'exercice » pour les projets) ; 14 Subventions
  d'investissement (1411 État … 1417 Organismes internationaux) ; 16 Fonds
  affectés (161 avances à justifier, 162/163/164 fonds d'investissement
  bailleurs/État/autres, 165 fonds affectés à un projet spécifique, 167 fonds
  provenant de dons et legs d'immobilisations, 169 fonds affectés à recevoir) ;
  17 Fonds reportés (171 donation temporaire d'usufruit, 172 dons/legs non
  encore reçus destinés à la vente) ; 18 emprunts ; 19 provisions.
- **Classe 2 — Actif immobilisé** : 20 immobilisations destinées à la vente
  provenant de dons/legs non encore reçus et usufruit temporaire ; 21
  incorporelles ; 22 terrains ; 23 bâtiments ; 24 matériel, mobilier, actifs
  biologiques ; 25 avances/acomptes ; 26 participations ; 27 autres
  immobilisations financières ; 28 amortissements ; 29 dépréciations.
- **Classe 3 — Stocks** : 34 Dons en nature, 38 Dons en nature HAO, 31/32/33/36
  autres stocks, 39 dépréciations.
- **Classe 4 — Tiers** : 40 fournisseurs ; 41 adhérents/clients-usagers ;
  42 personnel ; 43 organismes sociaux ; 44 État et collectivités ; 45
  fondateurs/apporteurs (4511 apporteurs en nature, 4512 en numéraire) ; 46
  **bailleurs, État et autres organismes, fonds d'administration** ; 47
  débiteurs/créditeurs divers ; 48 créances et dettes dons HAO ; 49
  dépréciations court terme.
- **Classe 5 — Trésorerie** : 50 titres de placement ; 51 valeurs à encaisser ;
  52 banques ; 53 établissements financiers ; 55 monnaie électronique ; 56
  crédits de trésorerie ; 57 caisse ; 58 virements internes.
- **Classe 6 — Charges AO** : 60 achats, 61 transports, 62/63 services
  extérieurs, 64 impôts et taxes, 65 autres charges, 66 charges de personnel,
  67 frais financiers, 68 dotations aux amortissements, 69 dotations aux
  provisions et dépréciations.
- **Classe 7 — Produits AO** : 70 revenus (cotisations, revenus de la
  générosité, ventes, manifestations…), 71 subventions d'exploitation, 72/73
  production immobilisée et stocks, 75 autres produits, 77 revenus financiers,
  78 transferts de charges, 79 reprises.
- **Classe 8 — Autres charges/produits (HAO)** : 81/82 cessions, 83/84 HAO,
  85/86 dotations et reprises HAO, 87 variations de stocks de dons en nature
  HAO, 88 subventions d'équilibre.
- **Classe 9 — Comptes dédiés** : 90x contributions volontaires en nature
  (miroir des charges), 92x comptabilité analytique (projets, centres de coûts).

Classement bilan : fonds propres et assimilés (10, 11, 12, 13, 14, 15) ≠
fonds affectés et reportés (16, 17) — deux totaux distincts au Bilan.

## 3. Écritures types par nature d'opération

Réf. : guide d'application (22 cas corrigés). Règles générales :

- **Apports / dotations initiales** : souscription éventuelle via 4511/4512
  puis libération ; définitif ⇒ 101 (sans reprise) ou 102 (avec reprise) ;
  numéraire ⇒ 104 si affecté au fonctionnement (consomptible) ;
  provisoire ⇒ 102 avec engagement de reprise.
- **Cotisations** (cas 13) : droit d'adhésion ⇒ 103 ; cotisations annuelles ⇒
  70 (revenus) ; appel de cotisations de nouveaux membres ⇒ 45/41 puis 70.
- **Subventions d'investissement** (cas 3) : 141x ; reprise au rythme des
  amortissements des biens financés.
- **Fonds affectés à un projet** (cas 4) : fonds non utilisés en fin d'exercice
  destinés à un projet ⇒ 165 ; consommation ⇒ compte de résultat.
- **Dons en nature à distribuer** (cas 9) : entrée en stock 341x (ou 381x si
  HAO) contre produit ; sortie par distribution.
- **Dons en nature à vendre** (cas 10) : stock 34x ; vente ⇒ 70/75 + 81/82 ou
  60/70 selon classification.
- **Frais de recherche de fonds** (cas 12) : charges de fonctionnement ;
  distinction par nature dans les Notes annexes.
- **Bénévoles** (cas 17) : abandons de frais engagés par les bénévoles ⇒
  comptabilisation en 90 (contributions volontaires en nature) en miroir d'une
  charge 6x ; mention en Notes annexes.
- **Mécénat** (cas 18), **restitution de subvention** (cas 19), **contributions
  volontaires en nature** (cas 20) : voir guide.
- **Projets de développement** (cas 8) : fonds bailleurs ⇒ 161/162 ;
  dépenses débitées directement en classes 6 ; aucune dotation aux
  amortissements ; solde des opérations de l'exercice nul (13 soldé par 16x).

## 4. Cycle de la saisie à la clôture

1. **Ouverture d'exercice** : report des soldes N-1 (ouverture automatique
   depuis les comptes de bilan), création du budget de l'exercice (projets).
2. **Saisie courante** : journaux (brouillard, achats, ventes, banque, caisse,
   OD), pièces justificatives, analytique projet/axe bailleur (classe 9).
3. **Rapprochements** : banque, caisse, tiers, bailleurs (161 à justifier).
4. **Régularisations de fin d'exercice** : amortissements (associations
   uniquement), dépréciations (stocks, créances), provisions, charges/produits
   constatés d'avance, intérêts courus, variation de stocks de dons en nature.
5. **Affectation du résultat** : 131/139 ⇒ 121/129/128 ou affectation
   statutaire ; pour les projets, solde ⇒ 16x (fonds affectés).
6. **Clôture** : verrouillage des périodes, génération des états financiers
   selon le type d'entité et le régime (normal/SMT), Notes annexes (déclaration
   explicite de conformité à l'Acte uniforme obligatoire), tableaux de
   correspondance si migration depuis SYSCOHADA.
7. **N-1 comparatif** : tous les états présentent les colonnes N et N-1 ;
   réadaptation de N-1 si non comparable (mention en Notes annexes).

## 5. Points de vigilance d'implémentation

- Un exercice comptable = période bornée, verrouillable ; aucune écriture
  modifiable après clôture (écritures d'ouverture et d'extra-clôture tracées).
- Chaque écriture doit porter : journal, date, pièce, référentiel analytique
  (projet / source de financement / axe bailleur) obligatoire pour les ONG à
  projet.
- Le compte 13 a un intitulé différent selon l'entité : « Résultat net de
  l'exercice » (association) vs « Solde des opérations de l'exercice » (projet).
- Les « contributions volontaires en nature » (classe 9) ne figurent pas dans
  le compte de résultat mais en miroir dans les Notes annexes.
- Numérotation des journaux et du journal unique de trésorerie (Note 4 du SMT)
  à conserver pour l'audit.
- Multi-exercices : les états doivent pouvoir être régénérés pour tout
  exercice clos, avec comparatif N-1.
