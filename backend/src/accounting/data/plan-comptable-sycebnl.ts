// Généré depuis l'Acte uniforme SYCEBNL (Journal Officiel OHADA 22/02/2023) — ne pas éditer à la main.
// Régénérer avec : node scripts/generate-plan-comptable.mjs

export interface PlanAccount { code: string; label: string; class: number; nature: AccountNatureSeed; }

export type AccountNatureSeed =
  | "ASSET"
  | "LIABILITY_OR_EQUITY"
  | "EXPENSE"
  | "REVENUE"
  | "HAO"
  | "ANALYTIC";

export const PLAN_COMPTABLE_SYCEBNL: PlanAccount[] = [
 {
  "code": "10",
  "label": "DOTATION",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "101",
  "label": "DOTATION - Dotation non consomptible sans droit de reprise",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1011",
  "label": "DOTATION - Dotation non consomptible sans droit de reprise - en numéraire",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1015",
  "label": "DOTATION - Dotation non consomptible sans droit de reprise - en nature",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "102",
  "label": "DOTATION - Dotation non consomptible avec droit de reprise",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1021",
  "label": "DOTATION - Dotation non consomptible avec droit de reprise - en numéraire",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1025",
  "label": "DOTATION - Dotation non consomptible avec droit de reprise - en nature",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "103",
  "label": "DOTATION - Droit d'entrée",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "104",
  "label": "DOTATION - Dotation consomptible",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1041",
  "label": "DOTATION - Dotation consomptible",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1049",
  "label": "DOTATION - Dotation consomptible - Dotation consomptible inscrite au compte de résultat",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "106",
  "label": "DOTATION - Écarts de réévaluation",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1061",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens sans droit de reprise",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "10611",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens sans droit de reprise - Écarts de réévaluation sur des biens sans droit de reprise-immobilisations corporelles",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "10612",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens sans droit de reprise - Écarts de réévaluation sur des biens sans droit de reprise-immobilisations financières",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1062",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens avec droit de reprise",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "10621",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens avec droit de reprise - Écarts de réévaluation sur des biens avec droit de reprise-immobilisations corporelles",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "10622",
  "label": "DOTATION - Écarts de réévaluation - Écarts de réévaluation sur des biens avec droit de reprise - Écarts de réévaluation sur des biens avec droit de reprise-immobilisations financières",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "11",
  "label": "RESERVES",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "112",
  "label": "RESERVES - Réserves statutaires ou contractuelles",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "118",
  "label": "RESERVES - Autres réserves",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "12",
  "label": "REPORT A NOUVEAU",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "121",
  "label": "REPORT A NOUVEAU - Report à nouveau des excédents",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "128",
  "label": "REPORT A NOUVEAU - Résultat net en instance d'affectation",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "129",
  "label": "REPORT A NOUVEAU - Report à nouveau des déficits",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "13",
  "label": "RESULTAT NET DE L'EXERCICE",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "131",
  "label": "RESULTAT NET DE L'EXERCICE - Excédent de l'exercice",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "139",
  "label": "RESULTAT NET DE L'EXERCICE - Déficit de l'exercice",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "14",
  "label": "SUBVENTIONS D'INVESTISSEMENT",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "141",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1411",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - État",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1412",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Régions",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1413",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Départements",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1414",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Communes et collectivités publiques décentralisées",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1415",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Entités publiques ou mixtes",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1416",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Entités et organismes privés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1417",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Organismes internationaux",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1418",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Subventions d'équipement - Autres",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "148",
  "label": "SUBVENTIONS D'INVESTISSEMENT - Autres subventions d'investissement",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "15",
  "label": "PROVISIONS REGLEMENTALES ET FONDS ASSIMILES",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "154",
  "label": "PROVISIONS REGLEMENTALES ET FONDS ASSIMILES - Provisions spéciales de réévaluation",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "158",
  "label": "PROVISIONS REGLEMENTALES ET FONDS ASSIMILES - Autres provisions réglementées et fonds assimilés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "16",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "161",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds projet de développement – avances de fonds à justifier",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "162",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds affectés aux investissements du projet de développement - bailleurs de fonds",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "163",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds affectés aux investissements du projet de développement - l'État",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "164",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds affectés aux investissements des autres organismes de financement assimilés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "165",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds affectés à un projet spécifique",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "167",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds provenant de dons et legs d'immobilisations",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1671",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds provenant de dons et legs d'immobilisations - affectés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1672",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds provenant de dons et legs d'immobilisations - non affectés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1679",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds provenant de dons et legs d'immobilisations - Engagements auprès donateur",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "168",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Autres fonds affectés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "169",
  "label": "FONDS AFFECTES ET PROVENANT DE DONS OU LEGS D'IMMOBILISATIONS - Fonds affectés à recevoir",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "17",
  "label": "FONDS REPORTES",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "171",
  "label": "FONDS REPORTES - Donation temporaire d'usufruit",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "172",
  "label": "FONDS REPORTES - Donations et legs non encore reçus d'immobilisations destinées à la vente",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "178",
  "label": "FONDS REPORTES - Autres fonds reportés",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "18",
  "label": "EMPRUNTS ET DETTES ASSIMILEES",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "181",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Emprunts obligataires",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "182",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Emprunts et dettes auprès des établissements de crédit",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "183",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Avances reçues de l'État",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "185",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dépôts et cautionnements reçus",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1851",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dépôts et cautionnements reçus - Dépôts",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1852",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dépôts et cautionnements reçus - Cautionnements",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "186",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1861",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus - sur emprunts obligataires",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1862",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus - sur emprunts et dettes auprès des établissements de crédit",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1863",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus - sur avances reçues de l'État",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1865",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus - sur dépôts et cautionnements reçus",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1868",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Intérêts courus - sur autres emprunts et dettes",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "187",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dettes de location-acquisition",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1871",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dettes de location-acquisition - Dettes de location-acquisition/ crédit-bail immobilier",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1872",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dettes de location-acquisition - Dettes de location-acquisition/ crédit-bail mobilier",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1873",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dettes de location-acquisition - Dettes de location-acquisition /location-vente",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1876",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Dettes de location-acquisition - Intérêts courus",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "188",
  "label": "EMPRUNTS ET DETTES ASSIMILEES - Autres emprunts et dettes",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "19",
  "label": "PROVISIONS POUR RISQUES ET CHARGES",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "191",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Provisions pour litiges",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "192",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Provisions pour charges sur donations et legs",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "194",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Provisions pour pertes de change",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "196",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Provisions pour pensions et obligations similaires",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "198",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Autres provisions pour risques et charges",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1981",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Autres provisions pour risques et charges - Provisions pour amendes et pénalités",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1984",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Autres provisions pour risques et charges - Provisions pour démantèlement et remise en état",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "1988",
  "label": "PROVISIONS POUR RISQUES ET CHARGES - Autres provisions pour risques et charges - Provisions pour divers risques et charges",
  "class": 1,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "201",
  "label": "Immobilisations incorporelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2011",
  "label": "Immobilisations incorporelles - Usufruit temporaire",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2012",
  "label": "Immobilisations incorporelles - Brevets, licences, concessions et droits similaires",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2013",
  "label": "Immobilisations incorporelles - Logiciels et sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2014",
  "label": "Immobilisations incorporelles - Marques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2017",
  "label": "Immobilisations incorporelles - Autres",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "202",
  "label": "Terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "203",
  "label": "Bâtiments",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "204",
  "label": "Matériels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "205",
  "label": "Titres de participations",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "21",
  "label": "IMMOBILISATIONS INCORPORELLES",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "212",
  "label": "IMMOBILISATIONS INCORPORELLES - Brevets, licences, concessions et droits similaires",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2121",
  "label": "IMMOBILISATIONS INCORPORELLES - Brevets, licences, concessions et droits similaires - Brevets",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2122",
  "label": "IMMOBILISATIONS INCORPORELLES - Brevets, licences, concessions et droits similaires - Licences",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2123",
  "label": "IMMOBILISATIONS INCORPORELLES - Brevets, licences, concessions et droits similaires - Concessions de service public",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2128",
  "label": "IMMOBILISATIONS INCORPORELLES - Brevets, licences, concessions et droits similaires - Autres concessions et droits similaires",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "213",
  "label": "IMMOBILISATIONS INCORPORELLES - Logiciels et sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2131",
  "label": "IMMOBILISATIONS INCORPORELLES - Logiciels et sites internet - Logiciels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2132",
  "label": "IMMOBILISATIONS INCORPORELLES - Logiciels et sites internet - Sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "214",
  "label": "IMMOBILISATIONS INCORPORELLES - Marques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "218",
  "label": "IMMOBILISATIONS INCORPORELLES - Autres droits et valeurs incorporels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2181",
  "label": "IMMOBILISATIONS INCORPORELLES - Autres droits et valeurs incorporels - Indemnités de transfert aux joueurs",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "219",
  "label": "IMMOBILISATIONS INCORPORELLES - Immobilisations incorporelles en cours",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2193",
  "label": "IMMOBILISATIONS INCORPORELLES - Immobilisations incorporelles en cours - Logiciels et sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2198",
  "label": "IMMOBILISATIONS INCORPORELLES - Immobilisations incorporelles en cours - Autres droits et valeurs incorporels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "22",
  "label": "TERRAINS",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "221",
  "label": "TERRAINS - Terrains agricoles et forestiers",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2211",
  "label": "TERRAINS - Terrains agricoles et forestiers - Terrains d'exploitation agricole",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2212",
  "label": "TERRAINS - Terrains agricoles et forestiers - Terrains d'exploitation forestière",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2218",
  "label": "TERRAINS - Terrains agricoles et forestiers - Autres terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "222",
  "label": "TERRAINS - Terrains nus",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2221",
  "label": "TERRAINS - Terrains nus - Terrains à bâtir",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2228",
  "label": "TERRAINS - Terrains nus - Autres terrains nus",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "223",
  "label": "TERRAINS - Terrains bâtis",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2231",
  "label": "TERRAINS - Terrains bâtis - pour bâtiments industriels et agricoles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2232",
  "label": "TERRAINS - Terrains bâtis - pour bâtiments administratifs et commerciaux",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2234",
  "label": "TERRAINS - Terrains bâtis - pour bâtiments affectés aux autres opérations professionnelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2235",
  "label": "TERRAINS - Terrains bâtis - pour bâtiments affectés aux autres opérations non professionnelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2238",
  "label": "TERRAINS - Terrains bâtis - Autres terrains bâtis",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "224",
  "label": "TERRAINS - Travaux de mise en valeur des terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2241",
  "label": "TERRAINS - Travaux de mise en valeur des terrains - Plantation d’arbres et d’arbustes",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2245",
  "label": "TERRAINS - Travaux de mise en valeur des terrains - Améliorations du fonds",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2248",
  "label": "TERRAINS - Travaux de mise en valeur des terrains - Autres travaux",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "226",
  "label": "TERRAINS - Terrains aménagés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2261",
  "label": "TERRAINS - Terrains aménagés - Parkings",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "228",
  "label": "TERRAINS - Autres terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2281",
  "label": "TERRAINS - Autres terrains - Terrains - immeubles de placement",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2285",
  "label": "TERRAINS - Autres terrains - Terrains des logements affectés au personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2286",
  "label": "TERRAINS - Autres terrains - Terrains de location - acquisition",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2288",
  "label": "TERRAINS - Autres terrains - Divers terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "229",
  "label": "TERRAINS - Aménagements de terrains en cours",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2291",
  "label": "TERRAINS - Aménagements de terrains en cours - Terrains agricoles et forestiers",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2292",
  "label": "TERRAINS - Aménagements de terrains en cours - Terrains nus",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2298",
  "label": "TERRAINS - Aménagements de terrains en cours - Autres terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "23",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2311",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments industriels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2312",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments agricoles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2313",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments administratifs et commerciaux",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2314",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments affectés au logement du personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2315",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments - immeubles de placement",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2316",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments de location - acquisition",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2317",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Edifices religieux et assimilés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2318",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Autres bâtiments sur sol propre",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2321",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments industriels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2322",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments agricoles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2323",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments administratifs et commerciaux",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2324",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments affectés au logement du personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2325",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments - immeubles de placement",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2326",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Bâtiments de location - acquisition",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2327",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Edifices religieux et assimilés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2328",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Autres bâtiments sur sol d’autrui",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "233",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2331",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Voies de terre",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2332",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Voies de fer",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2333",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Voies d’eau",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2334",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Barrages, digues",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2335",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Pistes d’aérodrome",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2337",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Stades et autres infrastructures sportives",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2338",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Ouvrages d’infrastructure - Autres ouvrages d’infrastructures",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "234",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Aménagements, agencements et installations techniques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2341",
  "label": "BÂTIMENTS, INSTALLATIONS TECHNIQUES ET AGENCEMENTS - Aménagements, agencements et installations techniques - Installations complexes spécialisées sur sol propre",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "24",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "247",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Agencements, aménagements du matériel et des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2471",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Agencements, aménagements du matériel et des actifs biologiques - Agencements et aménagements du matériel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2472",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Agencements, aménagements du matériel et des actifs biologiques - Agencements et aménagements des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2478",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Agencements, aménagements du matériel et des actifs biologiques - Autres agencements, aménagements du matériel et des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "248",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Autres matériels et mobiliers",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2481",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Autres matériels et mobiliers - Collections et œuvres d'art",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2488",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Autres matériels et mobiliers - Divers matériels et mobiliers",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "249",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2491",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Matériel et outillage industriel et commercial",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2492",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Matériel et outillage agricole",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2493",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Matériel d'emballage récupérable et identifiable",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2494",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Matériel et mobilier de bureau",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2495",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Matériel de transport",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2496",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2497",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Agencements et aménagements du matériel et des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2498",
  "label": "MATERIEL, MOBILIER ET ACTIFS BIOLOGIQUES - Matériels et actifs biologiques en cours - Autres matériels et actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "25",
  "label": "AVANCES ET ACOMPTES VERSÉS SUR IMMOBILISATIONS",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "251",
  "label": "AVANCES ET ACOMPTES VERSÉS SUR IMMOBILISATIONS - Avances et acomptes versés sur immobilisations incorporelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "252",
  "label": "AVANCES ET ACOMPTES VERSÉS SUR IMMOBILISATIONS - Avances et acomptes versés sur immobilisations corporelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "26",
  "label": "TITRES DE PARTICIPATION",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "261",
  "label": "TITRES DE PARTICIPATION - Titres de participation",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "265",
  "label": "TITRES DE PARTICIPATION - Participations dans des organismes professionnels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "266",
  "label": "TITRES DE PARTICIPATION - Parts dans des groupements d'intérêt économique (G.I.E.)",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "268",
  "label": "TITRES DE PARTICIPATION - Autres titres de participation",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "27",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "271",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts et créances",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2711",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts et créances - Prêts participatifs",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2713",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts et créances - Billets de fonds",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2715",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts et créances - Titres prêtés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2718",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts et créances - Autres prêts et créances",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "272",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts au personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2721",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts au personnel - Prêts immobiliers",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2722",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts au personnel - Prêts mobiliers et d'installation",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2728",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Prêts au personnel - Autres prêts au personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "273",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Créances sur l'Etat",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2731",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Créances sur l'Etat - Retenues de garantie",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2733",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Créances sur l'Etat - Fonds réglementé",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2738",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Créances sur l'Etat - Autres créances sur l'Etat",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "274",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2741",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Titres immobilisés de l'activité de portefeuille (T.I.A.P.)",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2742",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Titres participatifs",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2743",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Certificats d'investissement",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2744",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Parts de fonds commun de placement (F.C.P.)",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2745",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Obligations",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2748",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Titres immobilisés - Autres titres immobilisés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "275",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2751",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Dépôts pour loyers d'avance",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2752",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Dépôts pour l'électricité",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2753",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Dépôts pour l'eau",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2754",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Dépôts pour le gaz",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2755",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Dépôts pour le téléphone, la télécopie",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2758",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Dépôts et cautionnements versés - Autres dépôts et cautionnement",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "276",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2761",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Prêts et créances",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2762",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Prêts au personnel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2763",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Créances sur l'Etat",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2764",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Titres immobilisés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2765",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Dépôts et cautionnements versés",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2768",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Intérêts courus - Immobilisations financières diverses",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "278",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Immobilisations financières diverses",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2781",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Immobilisations financières diverses - Créances diverses",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2784",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Immobilisations financières diverses - Banques dépôts à terme et opérations assimilées",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2785",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Immobilisations financières diverses - Or et métaux précieux^{",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2788",
  "label": "AUTRES IMMOBILISATIONS FINANCIÈRES - Immobilisations financières diverses - Autres immobilisations financières",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "28",
  "label": "AMORTISSEMENTS",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "280",
  "label": "AMORTISSEMENTS - Amortissements d'usufruit temporaire",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "281",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2812",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles - Amortissements des brevets, licences, concessions et droits similaires",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2813",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles - Amortissements des logiciels et sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2814",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles - Amortissements des marques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2817",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles - Amortissements des Indemnités de transfert aux joueurs",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2818",
  "label": "AMORTISSEMENTS - Amortissements des immobilisations incorporelles - Amortissements des autres droits et valeurs incorporels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "282",
  "label": "AMORTISSEMENTS - Amortissements des terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2824",
  "label": "AMORTISSEMENTS - Amortissements des terrains - Amortissements des travaux de mise en valeur des terrains",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "283",
  "label": "AMORTISSEMENTS - Amortissements des bâtiments, installations techniques et agencements",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2833",
  "label": "AMORTISSEMENTS - Amortissements des bâtiments, installations techniques et agencements - Amortissements des ouvrages d'infrastructure",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2834",
  "label": "AMORTISSEMENTS - Amortissements des bâtiments, installations techniques et agencements - Amortissements des aménagements, agencements et installations techniques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2835",
  "label": "AMORTISSEMENTS - Amortissements des bâtiments, installations techniques et agencements - Amortissements des aménagements de bureaux",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2838",
  "label": "AMORTISSEMENTS - Amortissements des bâtiments, installations techniques et agencements - Amortissements des autres installations et agencements",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "284",
  "label": "AMORTISSEMENTS - Amortissements du matériel",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2841",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements du matériel et de l'outillage industriel et commercial",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2842",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements du matériel et de l'outillage agricole",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2843",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements du matériel d'emballage récupérable et identifiable",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2844",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements du matériel et du mobilier",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2845",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements du matériel de transport",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2846",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2847",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements des agencements et aménagements du matériel et des actifs biologiques",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2848",
  "label": "AMORTISSEMENTS - Amortissements du matériel - Amortissements des autres matériels",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "29",
  "label": "DEPRECIATIONS DES IMMOBILISATIONS",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2901",
  "label": "DEPRECIATIONS DES IMMOBILISATIONS - Dépréciations d'usufruit temporaire",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "291",
  "label": "DEPRECIATIONS DES IMMOBILISATIONS - Dépréciations des immobilisations incorporelles",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2912",
  "label": "DEPRECIATIONS DES IMMOBILISATIONS - Dépréciations des immobilisations incorporelles - Dépréciations des brevets, licences, concessions et droits similaires",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "2913",
  "label": "DEPRECIATIONS DES IMMOBILISATIONS - Dépréciations des immobilisations incorporelles - Dépréciations des logiciels et sites internet",
  "class": 2,
  "nature": "ASSET"
 },
 {
  "code": "31",
  "label": "BIENS LIES A L'ACTIVITE",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "311",
  "label": "BIENS LIES A L'ACTIVITE - Biens liés à l'activité A",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "312",
  "label": "BIENS LIES A L'ACTIVITE - Biens liés à l'activité B",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "32",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "321",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES - Marchandises A",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "322",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES - Marchandises B",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "323",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES - Matières A",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "324",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES - Matières B",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "325",
  "label": "MARCHANDISES, MATIÈRES PREMIÈRES ET FOURNITURES LIEES - Fournitures liées (A, B)",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "33",
  "label": "AUTRES APPROVISIONNEMENTS",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "331",
  "label": "AUTRES APPROVISIONNEMENTS - Matières consommables",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "333",
  "label": "AUTRES APPROVISIONNEMENTS - Fournitures de magasin",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "334",
  "label": "AUTRES APPROVISIONNEMENTS - Fournitures de bureau",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "335",
  "label": "AUTRES APPROVISIONNEMENTS - Emballages",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3351",
  "label": "AUTRES APPROVISIONNEMENTS - Emballages - Emballages perdus",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3352",
  "label": "AUTRES APPROVISIONNEMENTS - Emballages - Emballages récupérables non identifiables",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3353",
  "label": "AUTRES APPROVISIONNEMENTS - Emballages - Emballages à usage mixte",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3358",
  "label": "AUTRES APPROVISIONNEMENTS - Emballages - Autres emballages",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "338",
  "label": "AUTRES APPROVISIONNEMENTS - Autres matières",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "34",
  "label": "DONS EN NATURE",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "341",
  "label": "DONS EN NATURE - Dons en nature non affectés",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "345",
  "label": "DONS EN NATURE - Dons en nature affectés",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "35",
  "label": "PRODUITS ET SERVICES EN COURS",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "36",
  "label": "PRODUITS FINIS",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "361",
  "label": "PRODUITS FINIS - Produits finis A",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "362",
  "label": "PRODUITS FINIS - Produits finis B",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "363",
  "label": "PRODUITS FINIS - Actifs biologiques",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3631",
  "label": "PRODUITS FINIS - Actifs biologiques - Animaux",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3632",
  "label": "PRODUITS FINIS - Actifs biologiques - Végétaux",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3638",
  "label": "PRODUITS FINIS - Actifs biologiques - Autres stocks (activités annexes)",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "367",
  "label": "PRODUITS FINIS - Produits intermédiaires et résiduels",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "37",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "371",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Biens liés à l'activité en cours de route",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "372",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Marchandises, matières premières et fournitures liés en cours de route",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "373",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Autres approvisionnements en cours de route",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "376",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Produits finis en cours de route",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "377",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Stocks en consignation ou en dépôt",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3771",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Stocks en consignation ou en dépôt - Stock en consignation",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "3772",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Stocks en consignation ou en dépôt - Stock en dépôt",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "378",
  "label": "STOCKS EN COURS DE ROUTE, EN CONSIGNATION, OU EN DEPOT - Stock provenant d'immobilisations mises hors services ou au rebut",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "38",
  "label": "DONS EN NATURE HAO",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "381",
  "label": "DONS EN NATURE HAO - non affectés",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "385",
  "label": "DONS EN NATURE HAO - affectés",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "39",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "391",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS - Dépréciations des stocks de biens liés à l’activité",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "392",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS - Dépréciations des stocks de marchandises, et matières premières et fournitures liées",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "393",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS - Dépréciations des stocks d’autres approvisionnements",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "396",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS - Dépréciations des stocks de produits finis, produits intermédiaires et résiduels",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "397",
  "label": "DÉPRÉCIATIONS DES STOCKS ET DES PRODUCTIONS EN COURS - Dépréciations des stocks en cours de route, en consignation ou en dépôt",
  "class": 3,
  "nature": "ASSET"
 },
 {
  "code": "40",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "401",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, dettes en compte",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4011",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, dettes en compte - Fournisseurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4013",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, dettes en compte - Fournisseurs sous-traitants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4016",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, dettes en compte - Fournisseurs, réserve de propriété",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4017",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, dettes en compte - Fournisseurs, retenues de garantie",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "402",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, effets à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4021",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, effets à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4023",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, effets à payer - Fournisseurs sous-traitants, effets à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "408",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, factures non parvenues",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4081",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, factures non parvenues - Fournisseurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4083",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, factures non parvenues - Fournisseurs sous-traitants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4086",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs, factures non parvenues - Fournisseurs, intérêts courus",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "409",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs débiteurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4091",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs débiteurs - Fournisseurs avances et acomptes versés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4093",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs débiteurs - Fournisseurs sous-traitants avances et acomptes versés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4094",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs débiteurs - Fournisseurs créances pour emballages et matériels à rendre",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4098",
  "label": "FOURNISSEURS ET COMPTES RATTACHÉS - Fournisseurs débiteurs - Fournisseurs, rabais, remises, ristournes et autres avoirs à obtenir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "41",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "411",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "412",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Clients-usagers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "413",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers, chèques, effets et autres valeurs impayés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4131",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers, chèques, effets et autres valeurs impayés - Adhérents, chèques impayés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4132",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers, chèques, effets et autres valeurs impayés - Clients-usagers, chèques impayés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4133",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers, chèques, effets et autres valeurs impayés - Adhérents, Autres valeurs impayées",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4138",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers, chèques, effets et autres valeurs impayés - Clients-usagers, autres valeurs impayées",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "416",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Créances, adhérents, clients-usagers litigieuses ou douteuses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4161",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Créances, adhérents, clients-usagers litigieuses ou douteuses - Adhérents cotisations litigieuses ou douteuses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4162",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Créances, adhérents, clients-usagers litigieuses ou douteuses - Créances litigieuses ou douteuses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "418",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, clients-usagers produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4181",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, clients-usagers produits à recevoir - Adhérents, appels de fonds à établir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4182",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, clients-usagers produits à recevoir - Clients- usagers, factures à établir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4186",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, clients-usagers produits à recevoir - Adhérents, Clients-usagers, intérêts courus",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "419",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers créditeurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4191",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers créditeurs - Adhérents, avances reçues",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4192",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers créditeurs - Clients-usagers, avances et acomptes reçus",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4194",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers créditeurs - Clients-usagers, dettes pour emballages et matériels consignés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4198",
  "label": "ADHERENTS, CLIENTS-USAGERS ET COMPTES RATTACHÉS - Adhérents, Clients-usagers créditeurs - Clients-usagers, rabais, remises, ristournes et autres avoirs à accorder",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "42",
  "label": "PERSONNEL",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "421",
  "label": "PERSONNEL - Personnel, avances et acomptes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4211",
  "label": "PERSONNEL - Personnel, avances et acomptes - Personnel, avances",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4212",
  "label": "PERSONNEL - Personnel, avances et acomptes - Personnel, acomptes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4213",
  "label": "PERSONNEL - Personnel, avances et acomptes - Frais avancés et fournitures au personnel",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "422",
  "label": "PERSONNEL - Personnel, rémunérations dues",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "423",
  "label": "PERSONNEL - Personnel, oppositions, saisies arrêts",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4231",
  "label": "PERSONNEL - Personnel, oppositions, saisies arrêts - Personnel, oppositions",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4232",
  "label": "PERSONNEL - Personnel, oppositions, saisies arrêts - Personnel, saisies arrêts",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4233",
  "label": "PERSONNEL - Personnel, oppositions, saisies arrêts - Personnel, avis à tiers détenteur",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "424",
  "label": "PERSONNEL - Personnel, œuvres sociales internes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4241",
  "label": "PERSONNEL - Personnel, œuvres sociales internes - Assistance médicale",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4242",
  "label": "PERSONNEL - Personnel, œuvres sociales internes - Allocations familiales",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4245",
  "label": "PERSONNEL - Personnel, œuvres sociales internes - Organismes sociaux rattachés à l'entité",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4248",
  "label": "PERSONNEL - Personnel, œuvres sociales internes - Autres œuvres sociales internes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "425",
  "label": "PERSONNEL - Représentants du personnel",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4251",
  "label": "PERSONNEL - Représentants du personnel - Délégués du personnel",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4252",
  "label": "PERSONNEL - Représentants du personnel - Syndicats et assimilés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4258",
  "label": "PERSONNEL - Représentants du personnel - Autres représentants du personnel",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "427",
  "label": "PERSONNEL - Personnel – dépôts",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "428",
  "label": "PERSONNEL - Personnel, charges à payer et produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4281",
  "label": "PERSONNEL - Personnel, charges à payer et produits à recevoir - Personnel congés à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4286",
  "label": "PERSONNEL - Personnel, charges à payer et produits à recevoir - Autres Charges à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4287",
  "label": "PERSONNEL - Personnel, charges à payer et produits à recevoir - Produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "43",
  "label": "ORGANISMES SOCIAUX",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "431",
  "label": "ORGANISMES SOCIAUX - Sécurité sociale",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4311",
  "label": "ORGANISMES SOCIAUX - Sécurité sociale - Prestations familiales",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4312",
  "label": "ORGANISMES SOCIAUX - Sécurité sociale - Accidents de travail",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4318",
  "label": "ORGANISMES SOCIAUX - Sécurité sociale - Autres cotisations sociales",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "432",
  "label": "ORGANISMES SOCIAUX - Caisses de retraite",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4321",
  "label": "ORGANISMES SOCIAUX - Caisses de retraite - Caisse de retraite obligatoire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4322",
  "label": "ORGANISMES SOCIAUX - Caisses de retraite - Caisse de retraite complémentaire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4328",
  "label": "ORGANISMES SOCIAUX - Caisses de retraite - Autres caisses de retraites",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "433",
  "label": "ORGANISMES SOCIAUX - Autres organismes sociaux",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4331",
  "label": "ORGANISMES SOCIAUX - Autres organismes sociaux - Mutuelle de santé",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4332",
  "label": "ORGANISMES SOCIAUX - Autres organismes sociaux - Assurances retraite",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4333",
  "label": "ORGANISMES SOCIAUX - Autres organismes sociaux - Assurances et organismes de santé",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "438",
  "label": "ORGANISMES SOCIAUX - Organismes sociaux, charges à payer et produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4381",
  "label": "ORGANISMES SOCIAUX - Organismes sociaux, charges à payer et produits à recevoir - Charges sociales sur gratifications à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4382",
  "label": "ORGANISMES SOCIAUX - Organismes sociaux, charges à payer et produits à recevoir - Charges sociales sur congés à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4386",
  "label": "ORGANISMES SOCIAUX - Organismes sociaux, charges à payer et produits à recevoir - Autres charges à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4387",
  "label": "ORGANISMES SOCIAUX - Organismes sociaux, charges à payer et produits à recevoir - Produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "44",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "442",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4421",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Impôts et taxes d'Etat",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4422",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Impôts et taxes pour les collectivités publiques",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4423",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Impôts et taxes recouvrables sur des obligataires",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4424",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Impôts et taxes recouvrables sur des adhérents et autres",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4426",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Droits de douane",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4428",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres impôts et taxes - Autres impôts et taxes",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "443",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, T.V.A. Facturée",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "444",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, T.V.A. due ou crédit de T.V.A.",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "445",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, T.V.A. Récupérable",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "446",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, autres taxes sur le chiffre d'affaires",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "447",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4471",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source - Impôt général sur le revenu",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4472",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source - Impôts sur salaires",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4473",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source - Contribution nationale",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4474",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source - Contribution nationale de solidarité",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4478",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, impôts retenus à la source - Autres impôts et contributions",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "448",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, charges à payer et produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4486",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, charges à payer et produits à recevoir - Charges à payer",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4487",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, charges à payer et produits à recevoir - Produits à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "449",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, créances et dettes diverses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4491",
  "label": "ÉTAT ET COLLECTIVITÉS PUBLIQUES - État, créances et dettes diverses - Etat, Subvention à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "45",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "451",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Associations et assimilées",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4511",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Associations et assimilées - Apporteurs en nature",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4512",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Associations et assimilées - Apporteurs en numéraire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4515",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Associations et assimilées - Adhérents, dirigeants, comptes courants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "452",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Fondations et assimilées",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4521",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Fondations et assimilées - Apporteurs en nature",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4522",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Fondations et assimilées - Apporteurs en numéraire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "453",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Ordres professionnels",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4531",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Ordres professionnels - Apporteurs en nature",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4532",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Ordres professionnels - Apporteurs en numéraire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4535",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Ordres professionnels - Membres, dirigeants, comptes courants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "454",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations politiques",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4541",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations politiques - Apporteurs en nature",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4542",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations politiques - Apporteurs en numéraire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4545",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations politiques - Adhérents, dirigeants, comptes courants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "455",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations syndicales",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4551",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations syndicales - Apporteurs en nature",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4552",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations syndicales - Apporteurs en numéraire",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4555",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations syndicales - Fondateurs, dirigeants, comptes courants",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "456",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations religieuses, apporteurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4561",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations religieuses, apporteurs - Congrégations religieuses et assimilées",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4562",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Organisations religieuses, apporteurs - Waqf et assimilés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "457",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Mécènes, bénévoles et assimilés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4571",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Mécènes, bénévoles et assimilés - Mécènes et assimilés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4572",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Mécènes, bénévoles et assimilés - Bénévoles et assimilés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "458",
  "label": "FONDATEURS, APPORTEURS ET COMPTES COURANTS - Autres fondateurs et apporteurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "46",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "462",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Bailleurs - projet de développement, Fonds d'administration",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "463",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Etat - projet de développement, Fonds d'administration",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "469",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Fonds d'administration à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4692",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Fonds d'administration à recevoir - Bailleurs -Fonds d'administration à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4693",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Fonds d'administration à recevoir - Etat -Fonds d'administration à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4694",
  "label": "BAILLEURS, ETAT ET AUTRES ORGANISMES, FONDS D'ADMINISTRATION - Fonds d'administration à recevoir - Autres tiers ou organismes de financement assimilés-Fonds d'administration à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "471",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4711",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers - Débiteurs divers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4712",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers - Créditeurs divers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4713",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers - Créditeurs, dons en nature courants non consommés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4717",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers - Débiteurs divers - retenues de garantie",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4719",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Débiteurs et créditeurs divers - Bons de souscription d'actions et d'obligations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "472",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Créances et dettes sur titres de placement",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4721",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Créances et dettes sur titres de placement - Créances sur cessions de titres de placement",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4726",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Créances et dettes sur titres de placement - Versements restant à effectuer sur titres de placement non libérés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "473",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4731",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir - Subventions d'investissement à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4732",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir - Subventions d'exploitation à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4733",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir - Subventions d'équilibre à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4738",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir - Autres subventions à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4739",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Organismes nationaux et internationaux – subventions à recevoir - Subventions à reverser",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "474",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Compte de répartition périodique des charges et des produits",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4746",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Compte de répartition périodique des charges et des produits - Compte de répartition périodique des charges",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4747",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Compte de répartition périodique des charges et des produits - Compte de répartition périodique des produits",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "475",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Générosités financières à recevoir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "476",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Charges constatées d'avance",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "477",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Produits constatés d'avance",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "478",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4781",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Diminution des créances d'exploitation et HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47811",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Diminution des créances d'exploitation et HAO - Diminution des créances d'exploitation",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47818",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Diminution des créances d'exploitation et HAO - Diminution des créances HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4782",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Diminution des créances financières",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4783",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Augmentation des dettes d'exploitation et HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47831",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Augmentation des dettes d'exploitation et HAO - Augmentation des dettes d'exploitation",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47838",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Augmentation des dettes d'exploitation et HAO - Augmentation des dettes HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4784",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Augmentation des dettes financières",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4786",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Différences d'évaluation sur instruments de trésorerie",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4788",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion - actif - Différences compensées par couverture de change",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "479",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4791",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Augmentation des créances d'exploitation et HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47911",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Augmentation des créances d'exploitation et HAO - Augmentation des créances d'exploitation",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47918",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Augmentation des créances d'exploitation et HAO - Augmentation des créances HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4792",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Augmentation des créances financières",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4793",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Diminution des dettes d'exploitation et HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47931",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Diminution des dettes d'exploitation et HAO - Diminution des dettes d'exploitation",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "47938",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Diminution des dettes d'exploitation et HAO - Diminution des dettes HAO",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4794",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Diminution des dettes financières",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4797",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Différences d'évaluation sur instruments de trésorerie",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4798",
  "label": "DÉBITEURS ET CRÉDITEURS DIVERS - Écarts de conversion – passif - Différences compensées par couverture de change",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.)",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "481",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4811",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, immobilisations incorporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4812",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, immobilisations corporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4813",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Versements restant à effectuer sur titres de participation et titres immobilisés non libérés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4816",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, réserve de propriété - immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48161",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, réserve de propriété - immobilisations - Fournisseurs, réserve de propriété – immobilisations incorporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48162",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, réserve de propriété - immobilisations - Fournisseurs, réserve de propriété – immobilisations corporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4817",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, retenues de garantie- immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48171",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, retenues de garantie- immobilisations - Fournisseurs, retenues de garantie – immobilisations incorporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48172",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, retenues de garantie- immobilisations - Fournisseurs, retenues de garantie – immobilisations corporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4818",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, factures non parvenues - immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48181",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, factures non parvenues - immobilisations - Fournisseurs, factures non parvenues – immobilisations incorporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "48182",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Fournisseurs d'investissements - Fournisseurs, factures non parvenues - immobilisations - Fournisseurs, factures non parvenues – immobilisations corporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "484",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Autres dettes hors activités ordinaires (H.A.O.)",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "485",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4851",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations - Créances, en compte, immobilisations incorporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4852",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations - Créances, en compte, immobilisations corporelles",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4856",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations - Créances, immobilisations financières",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4857",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations - Créances, Retenues de garantie sur cession immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4858",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Créances sur cessions d’immobilisations - Créances sur cession d’immobilisations, factures à établir",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "486",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Dettes et créances des legs et dons d’immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4861",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Dettes et créances des legs et dons d’immobilisations - Dettes des dons et legs d’immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4865",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Dettes et créances des legs et dons d’immobilisations - Créances reçues sur dons et legs d’immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "488",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Autres créances hors activités ordinaires (H.A.O.)",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4881",
  "label": "CRÉANCES ET DETTES DONS HORS ACTIVITÉS ORDINAIRES (H.A.O.) - Autres créances hors activités ordinaires (H.A.O.) - Créditeurs, dons en nature HAO non consommés",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "49",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS)",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "490",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes fournisseurs",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "491",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes adhérents et clients-usagers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4911",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes adhérents et clients-usagers - Dépréciations des créances litigieuses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4912",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes adhérents et clients-usagers - Dépréciations des créances douteuses",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "492",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes personnel",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "493",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes organismes sociaux",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "494",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes État et Collectivités publiques",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "497",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes débiteurs divers",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "498",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes de créances H.A.O.",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4985",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes de créances H.A.O. - Dépréciations des créances sur cessions d’immobilisations",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4988",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Dépréciations des comptes de créances H.A.O. - Dépréciations des autres créances H.A.O.",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "499",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Provisions pour risques et charges à court terme",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4991",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Provisions pour risques et charges à court terme - Provisions pour risques sur opérations d’exploitation",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "4998",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME (TIERS) - Provisions pour risques et charges à court terme - Provisions pour risques sur opérations H.A.O.",
  "class": 4,
  "nature": "LIABILITY_OR_EQUITY"
 },
 {
  "code": "50",
  "label": "TITRES DE PLACEMENT",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "501",
  "label": "TITRES DE PLACEMENT - Titres du trésor et bons de caisse à court terme",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5011",
  "label": "TITRES DE PLACEMENT - Titres du trésor et bons de caisse à court terme - Titres du Trésor à court terme",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5012",
  "label": "TITRES DE PLACEMENT - Titres du trésor et bons de caisse à court terme - Titres d'organismes financiers",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5013",
  "label": "TITRES DE PLACEMENT - Titres du trésor et bons de caisse à court terme - Bons de caisse à court terme",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5016",
  "label": "TITRES DE PLACEMENT - Titres du trésor et bons de caisse à court terme - Frais d'acquisition des titres de trésor et bons de caisse",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "502",
  "label": "TITRES DE PLACEMENT - Actions",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5022",
  "label": "TITRES DE PLACEMENT - Actions - Actions cotées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5023",
  "label": "TITRES DE PLACEMENT - Actions - Actions non cotées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5025",
  "label": "TITRES DE PLACEMENT - Actions - Autres actions",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5026",
  "label": "TITRES DE PLACEMENT - Actions - Frais d'acquisition des actions",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "503",
  "label": "TITRES DE PLACEMENT - Obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5032",
  "label": "TITRES DE PLACEMENT - Obligations - Obligations cotées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5033",
  "label": "TITRES DE PLACEMENT - Obligations - Obligations non cotées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5035",
  "label": "TITRES DE PLACEMENT - Obligations - Autres obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5036",
  "label": "TITRES DE PLACEMENT - Obligations - Frais d'acquisition des obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "504",
  "label": "TITRES DE PLACEMENT - Bons de souscription",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5042",
  "label": "TITRES DE PLACEMENT - Bons de souscription - Bons de souscription d'actions",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5043",
  "label": "TITRES DE PLACEMENT - Bons de souscription - Bons de souscription d'obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "505",
  "label": "TITRES DE PLACEMENT - Titres négociables hors Région",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "506",
  "label": "TITRES DE PLACEMENT - Intérêts courus",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5061",
  "label": "TITRES DE PLACEMENT - Intérêts courus - Titres du Trésor et bons de caisse à court terme",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5062",
  "label": "TITRES DE PLACEMENT - Intérêts courus - Actions",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5063",
  "label": "TITRES DE PLACEMENT - Intérêts courus - Obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "508",
  "label": "TITRES DE PLACEMENT - Autres titres de placement et créances assimilées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "51",
  "label": "VALEURS À ENCAISSER",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "513",
  "label": "VALEURS À ENCAISSER - Chèques à encaisser",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "514",
  "label": "VALEURS À ENCAISSER - Chèques à l'encaissement",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "515",
  "label": "VALEURS À ENCAISSER - Cartes de crédit à encaisser",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "518",
  "label": "VALEURS À ENCAISSER - Autres valeurs à l'encaissement",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5185",
  "label": "VALEURS À ENCAISSER - Autres valeurs à l'encaissement - Chèques de voyage",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5186",
  "label": "VALEURS À ENCAISSER - Autres valeurs à l'encaissement - Coupons échus",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5187",
  "label": "VALEURS À ENCAISSER - Autres valeurs à l'encaissement - Intérêts échus des obligations",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "52",
  "label": "BANQUES",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "521",
  "label": "BANQUES - Banques locales",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5211",
  "label": "BANQUES - Banques locales - Banques en monnaie nationale",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5215",
  "label": "BANQUES - Banques locales - Banques en devises",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "522",
  "label": "BANQUES - Banques autres États Région",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "523",
  "label": "BANQUES - Banques autres États zone monétaire",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "524",
  "label": "BANQUES - Banques hors zone monétaire",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "525",
  "label": "BANQUES - Banques dépôt à terme et opérations assimilées",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "526",
  "label": "BANQUES - Banques, intérêts courus",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5261",
  "label": "BANQUES - Banques, intérêts courus - Banque, intérêts courus charges à payer",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5267",
  "label": "BANQUES - Banques, intérêts courus - Banque, intérêts courus produits à recevoir",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "53",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "531",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Banques postales",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "532",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Trésor",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "533",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Sociétés de gestion et d'intermédiation (S.G.I.)",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "536",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Établissements financiers, intérêts courus",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5361",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Établissements financiers, intérêts courus - Établissements financiers, intérêts courus charges à payer",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "5367",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Établissements financiers, intérêts courus - Établissements financiers, intérêts courus produits à recevoir",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "538",
  "label": "ÉTABLISSEMENTS FINANCIERS ET ASSIMILES - Autres organismes financiers",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "55",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "551",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE - Monnaie électronique - carte carburant",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "552",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE - Monnaie électronique - téléphone portable",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "553",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE - Monnaie électronique - carte péage",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "554",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE - Porte-monnaie électronique",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "558",
  "label": "INSTRUMENTS DE MONNAIE ELECTRONIQUE - Autres instruments de monnaie électronique",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "56",
  "label": "BANQUES, CRÉDITS DE TRÉSORERIE",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "561",
  "label": "BANQUES, CRÉDITS DE TRÉSORERIE - Crédits de trésorerie",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "565",
  "label": "BANQUES, CRÉDITS DE TRÉSORERIE - Escompte de crédits ordinaires",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "566",
  "label": "BANQUES, CRÉDITS DE TRÉSORERIE - Banques, crédits de trésorerie, intérêts courus",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "57",
  "label": "CAISSE",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "571",
  "label": "CAISSE - Caisse en monnaie nationale",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "572",
  "label": "CAISSE - Caisse en devises",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "58",
  "label": "VIREMENTS INTERNES",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "585",
  "label": "VIREMENTS INTERNES - Virements de fonds",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "588",
  "label": "VIREMENTS INTERNES - Autres virements internes",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "59",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "590",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Dépréciations des titres de placement",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "591",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Dépréciations des titres et valeurs à encaisser",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "592",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Dépréciations des comptes banques",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "593",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Dépréciations des comptes établissements financiers et assimilés",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "595",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Dépréciations des comptes d'instruments de monnaie électronique",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "599",
  "label": "DÉPRÉCIATIONS ET PROVISIONS POUR RISQUES ET CHARGES A COURT TERME - Provisions pour risque et charges à court terme à caractère financier",
  "class": 5,
  "nature": "ASSET"
 },
 {
  "code": "60",
  "label": "ACHATS ET VARIATIONS DE STOCKS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "601",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6011",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité - Achats de biens et services liés à l'activité dans l'Etat partie",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6012",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité - Achats de biens et services liés à l'activité dans la Région",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6013",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité - Achats de biens et services liés à l'activité hors Région",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6015",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité - frais sur achats ^{(2)} de biens et services liés à l'activité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6019",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de biens et services liés à l'activité - Rabais, Remises et Ristournes obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "602",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6021",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées - Achats de marchandises et matières premières dans l'Etat partie",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6022",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées - Achats de marchandises et matières premières dans la Région",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6023",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées - Achats de marchandises et matières premières hors Région",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6025",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées - frais sur achats de marchandises et matières ^{(2)}",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6029",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats de marchandises, de matières premières et fournitures liées - Rabais, Remises et Ristournes obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "603",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6031",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer - Variations des stocks de biens et services liés à l'activité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6032",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer - Variations des stocks de marchandises",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6033",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer - Variations des stocks de matières premières et fournitures liées",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6034",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer - Variations des stocks d'autres approvisionnements",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6035",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Variations des stocks de biens achetés et reçus en dons en nature à distribuer - Variations de stocks de dons en nature à distribuer",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "604",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6041",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Matières consommables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6042",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Matières combustibles",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6043",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Produits d'entretien",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6045",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Frais sur achats ^{(2)} matières et fournitures consommables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6046",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Fournitures de magasin",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6047",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Fournitures de bureau",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6049",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats stockés de matières et fournitures consommables - Rabais, Remises et Ristournes obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "605",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6051",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Fournitures non stockables -Eau",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6052",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Fournitures non stockables - Électricité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6053",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Fournitures non stockables – Autres énergies",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6054",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Fournitures d’entretien non stockables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6055",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Fournitures de bureau non stockables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6056",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Achats de petit matériel et outillage",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6057",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Achats d’études et prestations de services",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6058",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Achats de travaux, matériels et équipements",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6059",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Autres achats - Rabais, Remises et Ristournes obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "606",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6061",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités - Billetteries",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6062",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités - Tombola et autres jeux",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6063",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités - Bons d’achats",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6064",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités - Voyages et sorties",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6068",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats autres activités - Autres activités",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "608",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6081",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages - Emballages perdus",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6082",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages - Emballages récupérables non identifiables",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6083",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages - Emballages à usage mixte",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6085",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages - Frais sur achats ^{(2)}d’emballages",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6089",
  "label": "ACHATS ET VARIATIONS DE STOCKS - Achats d’emballages - Rabais, Remises et Ristournes obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "61",
  "label": "TRANSPORTS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "612",
  "label": "TRANSPORTS - Transports sur ventes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "613",
  "label": "TRANSPORTS - Transports pour le compte de tiers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "614",
  "label": "TRANSPORTS - Transports du personnel",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "616",
  "label": "TRANSPORTS - Transports de plis",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "618",
  "label": "TRANSPORTS - Autres frais de transport",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6181",
  "label": "TRANSPORTS - Autres frais de transport - Voyages et déplacements",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6183",
  "label": "TRANSPORTS - Autres frais de transport - Transports administratifs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "619",
  "label": "TRANSPORTS - Rabais, Remises et Ristournes Obtenus (non ventilés)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "62",
  "label": "SERVICES EXTÉRIEURS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "621",
  "label": "SERVICES EXTÉRIEURS - Sous-traitance générale",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "622",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6221",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Locations de terrains",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6222",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Locations de bâtiments",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6223",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Locations de matériels et outillages",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6224",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Mails sur emballages",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6225",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Locations d’emballages",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6226",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Fermages et loyers du foncier",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6228",
  "label": "SERVICES EXTÉRIEURS - Locations, charges locatives - Locations et charges locatives diverses",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "623",
  "label": "SERVICES EXTÉRIEURS - Redevances de location-acquisition",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6232",
  "label": "SERVICES EXTÉRIEURS - Redevances de location-acquisition - Crédit-bail immobilier",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6233",
  "label": "SERVICES EXTÉRIEURS - Redevances de location-acquisition - Crédit-bail mobilier",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6234",
  "label": "SERVICES EXTÉRIEURS - Redevances de location-acquisition - Location-vente",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6238",
  "label": "SERVICES EXTÉRIEURS - Redevances de location-acquisition - Autres contrats de location-acquisition",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "624",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6241",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance - Entretien et réparation des biens immobiliers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6242",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance - Entretien et réparation des biens mobiliers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6243",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance - Maintenance",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6244",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance - Charges de démantèlement et remise en état",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6248",
  "label": "SERVICES EXTÉRIEURS - Entretien, réparation, remise en état et maintenance - Autres entretiens et réparation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "625",
  "label": "SERVICES EXTÉRIEURS - Primes d’assurance",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6251",
  "label": "SERVICES EXTÉRIEURS - Primes d’assurance - Assurances multirisques",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6252",
  "label": "SERVICES EXTÉRIEURS - Primes d’assurance - Assurances matériel de transport",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6253",
  "label": "SERVICES EXTÉRIEURS - Primes d’assurance - Assurances risques d’exploitation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6258",
  "label": "SERVICES EXTÉRIEURS - Primes d’assurance - Autres primes d'assurances",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "626",
  "label": "SERVICES EXTÉRIEURS - Études, recherches et documentation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6261",
  "label": "SERVICES EXTÉRIEURS - Études, recherches et documentation - Études et recherches",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6265",
  "label": "SERVICES EXTÉRIEURS - Études, recherches et documentation - Documentation générale",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6266",
  "label": "SERVICES EXTÉRIEURS - Études, recherches et documentation - Documentation technique",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "627",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6271",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Annonces, insertions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6272",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Catalogues, imprimés publicitaires",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6273",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Congrès, universités et assimilés",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6274",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Manifestations",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6275",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Publications",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6277",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Frais de colloques, séminaires, conférences",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6278",
  "label": "SERVICES EXTÉRIEURS - Publicité, publications, relations publiques - Autres charges de publicité et relations publiques",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "628",
  "label": "SERVICES EXTÉRIEURS - Frais de télécommunications",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6281",
  "label": "SERVICES EXTÉRIEURS - Frais de télécommunications - Frais de téléphone",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6283",
  "label": "SERVICES EXTÉRIEURS - Frais de télécommunications - Frais de télécopie",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6284",
  "label": "SERVICES EXTÉRIEURS - Frais de télécommunications - Frais d'internet",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6288",
  "label": "SERVICES EXTÉRIEURS - Frais de télécommunications - Autres frais de télécommunications",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "63",
  "label": "AUTRES SERVICES EXTÉRIEURS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "631",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6311",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Frais sur titres (vente, garde)",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6312",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Frais sur effets",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6313",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Location de coffres",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6315",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Commissions sur cartes de crédit",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6316",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Frais d'émission d'emprunts",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6317",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Frais sur instruments de monnaie électronique",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6318",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais bancaires - Autres frais bancaires",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "632",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6322",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils - Commissions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6324",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils - Honoraires des professions réglementées",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6325",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils - Frais d'actes et de contentieux",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6327",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils - Rémunérations des autres prestataires de services",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6328",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations d'intermédiaires et de conseils - Divers frais",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "633",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais de formation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6342",
  "label": "AUTRES SERVICES EXTÉRIEURS - Redevances pour brevets, licences",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6343",
  "label": "AUTRES SERVICES EXTÉRIEURS - Redevances pour logiciels",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6345",
  "label": "AUTRES SERVICES EXTÉRIEURS - Redevances pour sites internet",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6346",
  "label": "AUTRES SERVICES EXTÉRIEURS - Redevances pour concessions, droits et valeurs similaires",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6348",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres redevances",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "635",
  "label": "AUTRES SERVICES EXTÉRIEURS - Cotisations",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6351",
  "label": "AUTRES SERVICES EXTÉRIEURS - Cotisations",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6358",
  "label": "AUTRES SERVICES EXTÉRIEURS - Cotisations - Concours divers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "636",
  "label": "AUTRES SERVICES EXTÉRIEURS - Frais de recherche de fonds",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "637",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations de personnel extérieur à l'entité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6371",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations de personnel extérieur à l'entité - Personnel intérimaire",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6372",
  "label": "AUTRES SERVICES EXTÉRIEURS - Rémunérations de personnel extérieur à l'entité - Personnel détaché ou prêté à l'entité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "638",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6381",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Frais de recrutement du personnel",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6382",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Frais de déménagement",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6383",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Réceptions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6384",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Missions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6385",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Charges de copropriété",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6388",
  "label": "AUTRES SERVICES EXTÉRIEURS - Autres charges externes - Charges externes diverses",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "64",
  "label": "IMPÔTS ET TAXES",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "641",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6411",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Impôts fonciers et taxes annexes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6412",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Licences et taxes annexes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6413",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Taxes sur appointements et salaires",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6414",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Taxes d'apprentissage",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6415",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Formation professionnelle continue",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6416",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Patente ou contribution économique locale",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6418",
  "label": "IMPÔTS ET TAXES - Impôts et taxes directs - Autres impôts et taxes directs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "645",
  "label": "IMPÔTS ET TAXES - Impôts et taxes indirects",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "646",
  "label": "IMPÔTS ET TAXES - Droits d'enregistrement",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6461",
  "label": "IMPÔTS ET TAXES - Droits d'enregistrement - Droits de mutation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6462",
  "label": "IMPÔTS ET TAXES - Droits d'enregistrement - Droits de timbre",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6464",
  "label": "IMPÔTS ET TAXES - Droits d'enregistrement - Vignettes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6468",
  "label": "IMPÔTS ET TAXES - Droits d'enregistrement - Autres droits d'enregistrement",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "647",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6471",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales - Pénalités d'assiette, impôts directs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6472",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales - Pénalités d'assiette, impôts indirects",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6473",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales - Pénalités de recouvrement, impôts directs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6474",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales - Pénalités de recouvrement, impôts indirects",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6478",
  "label": "IMPÔTS ET TAXES - Pénalités, amendes fiscales - Autres pénalités et amendes fiscales",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "648",
  "label": "IMPÔTS ET TAXES - Autres impôts et taxes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "649",
  "label": "IMPÔTS ET TAXES - Dégrèvements et annulations des impôts et taxes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "65",
  "label": "AUTRES CHARGES",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "651",
  "label": "AUTRES CHARGES - Pertes sur créances adhérents clients, et autres débiteurs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6511",
  "label": "AUTRES CHARGES - Pertes sur créances adhérents clients, et autres débiteurs - Clients-usagers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6512",
  "label": "AUTRES CHARGES - Pertes sur créances adhérents clients, et autres débiteurs - Adhérents",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6515",
  "label": "AUTRES CHARGES - Pertes sur créances adhérents clients, et autres débiteurs - Autres débiteurs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "652",
  "label": "AUTRES CHARGES - Subventions accordées par l'entité",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "654",
  "label": "AUTRES CHARGES - Dons en nature courants à distribuer",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6541",
  "label": "AUTRES CHARGES - Dons en nature courants à distribuer - Dons en nature courants à distribuer non affectés",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6545",
  "label": "AUTRES CHARGES - Dons en nature courants à distribuer - Dons en nature courants à distribuer affectés",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "657",
  "label": "AUTRES CHARGES - Pénalités et amendes pénales",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "658",
  "label": "AUTRES CHARGES - Charges diverses",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "659",
  "label": "AUTRES CHARGES - Charges pour dépréciations et provisions pour risques à court terme d'exploitation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6591",
  "label": "AUTRES CHARGES - Charges pour dépréciations et provisions pour risques à court terme d'exploitation - Provisions sur risques à court terme",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6593",
  "label": "AUTRES CHARGES - Charges pour dépréciations et provisions pour risques à court terme d'exploitation - Charges pour dépréciations sur stocks",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6594",
  "label": "AUTRES CHARGES - Charges pour dépréciations et provisions pour risques à court terme d'exploitation - Charges pour dépréciations sur créances",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6598",
  "label": "AUTRES CHARGES - Charges pour dépréciations et provisions pour risques à court terme d'exploitation - Autres charges pour dépréciations et provisions pour risques à court terme",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "66",
  "label": "CHARGES DE PERSONNEL",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "661",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6611",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Appointements salaires et commissions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6612",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Primes et gratifications",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6613",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Congés payés",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6614",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Indemnités de préavis et de licenciement",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6615",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Indemnités de maladie versées aux travailleurs",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6616",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Supplément familial",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6617",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Avantages en nature",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6618",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel national - Autres rémunérations directes",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "662",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel non national",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6621",
  "label": "CHARGES DE PERSONNEL - Rémunérations directes versées au personnel non national - Appointements salaires et commissions",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "67",
  "label": "FRAIS FINANCIERS ET CHARGES ASSIMILEES",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "679",
  "label": "FRAIS FINANCIERS ET CHARGES ASSIMILEES - Charges pour dépréciations et provisions pour risques à court terme financières",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6791",
  "label": "FRAIS FINANCIERS ET CHARGES ASSIMILEES - Charges pour dépréciations et provisions pour risques à court terme financières - sur risques financiers",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6795",
  "label": "FRAIS FINANCIERS ET CHARGES ASSIMILEES - Charges pour dépréciations et provisions pour risques à court terme financières - sur titres de placement",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6798",
  "label": "FRAIS FINANCIERS ET CHARGES ASSIMILEES - Charges pour dépréciations et provisions pour risques à court terme financières - Autres charges pour dépréciations et provisions pour risques à court terme financières",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "68",
  "label": "DOTATIONS AUX AMORTISSEMENTS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "680",
  "label": "DOTATIONS AUX AMORTISSEMENTS - Dotations aux amortissements d’usufruit temporaire",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "681",
  "label": "DOTATIONS AUX AMORTISSEMENTS - Dotations aux amortissements d’exploitation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6812",
  "label": "DOTATIONS AUX AMORTISSEMENTS - Dotations aux amortissements d’exploitation - Dotations aux amortissements des immobilisations incorporelles",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6813",
  "label": "DOTATIONS AUX AMORTISSEMENTS - Dotations aux amortissements d’exploitation - Dotations aux amortissements des immobilisations corporelles",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "69",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "691",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations d’exploitation",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6911",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations d’exploitation - Dotations aux provisions pour risques et charges",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6913",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations d’exploitation - Dotations aux dépréciations des immobilisations incorporelles",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6914",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations d’exploitation - Dotations aux dépréciations des immobilisations corporelles",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6951",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux dépréciations d’usufruit temporaire",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "697",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations financières",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6971",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations financières - Dotations aux provisions pour risques et charges",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "6972",
  "label": "DOTATIONS AUX PROVISIONS ET AUX DÉPRÉCIATIONS - Dotations aux provisions et aux dépréciations financières - Dotations aux dépréciations des immobilisations financières",
  "class": 6,
  "nature": "EXPENSE"
 },
 {
  "code": "70",
  "label": "REVENUS",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "701",
  "label": "REVENUS - Cotisations des adhérents",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "702",
  "label": "REVENUS - Quote-part de fonds d'administration transférés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "703",
  "label": "REVENUS - Quote-part de dotation consumptible transférée",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "704",
  "label": "REVENUS - Revenus liés à la générosité",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7041",
  "label": "REVENUS - Revenus liés à la générosité - Dons",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7042",
  "label": "REVENUS - Revenus liés à la générosité - Legs",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7043",
  "label": "REVENUS - Revenus liés à la générosité - Deniers du culte",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7044",
  "label": "REVENUS - Revenus liés à la générosité - Zakat, Dime, quête et assimilées",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7045",
  "label": "REVENUS - Revenus liés à la générosité - Célébrations",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7046",
  "label": "REVENUS - Revenus liés à la générosité - Mécénats",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7047",
  "label": "REVENUS - Revenus liés à la générosité - Parrainage",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7048",
  "label": "REVENUS - Revenus liés à la générosité - Autres revenus liés à la générosité",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "705",
  "label": "REVENUS - Ventes marchandises, services et produits finis",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7051",
  "label": "REVENUS - Ventes marchandises, services et produits finis - Ventes marchandises",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7052",
  "label": "REVENUS - Ventes marchandises, services et produits finis - Services vendus",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7053",
  "label": "REVENUS - Ventes marchandises, services et produits finis - Ventes de produits finis",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7054",
  "label": "REVENUS - Ventes marchandises, services et produits finis - Ventes de produits intermédiaires",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7055",
  "label": "REVENUS - Ventes marchandises, services et produits finis - Ventes de produits résiduels",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "706",
  "label": "REVENUS - Revenus des manifestations",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "707",
  "label": "REVENUS - Produits accessoires",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "708",
  "label": "REVENUS - Autres revenus",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7081",
  "label": "REVENUS - Autres revenus - Ventes de dons en nature",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7082",
  "label": "REVENUS - Autres revenus - Revenus d'usufruit",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "71",
  "label": "SUBVENTIONS D'EXPLOITATION",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "711",
  "label": "SUBVENTIONS D'EXPLOITATION - Subventions d'exploitation versées par l'État et les Collectivités publiques",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "713",
  "label": "SUBVENTIONS D'EXPLOITATION - Subventions d'exploitation versées par les organismes nationaux et internationaux",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "718",
  "label": "SUBVENTIONS D'EXPLOITATION - Autres subventions d'exploitation",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "72",
  "label": "PRODUCTION IMMOBILISEE",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "721",
  "label": "PRODUCTION IMMOBILISEE - Production immobilisée, immobilisations incorporelles",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "722",
  "label": "PRODUCTION IMMOBILISEE - Production immobilisée, immobilisations corporelles",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "724",
  "label": "PRODUCTION IMMOBILISEE - Production auto-consommée",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "726",
  "label": "PRODUCTION IMMOBILISEE - Production immobilisée, immobilisations financières^{",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "73",
  "label": "VARIATIONS DES STOCKS DE BIENS PRODUITS",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "735",
  "label": "VARIATIONS DES STOCKS DE BIENS PRODUITS - Variations des stocks de produits finis et services en cours",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "736",
  "label": "VARIATIONS DES STOCKS DE BIENS PRODUITS - Variations des stocks de produits finis, produits intermédiaires et résiduels.",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "75",
  "label": "AUTRES PRODUITS",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "751",
  "label": "AUTRES PRODUITS - Profits sur créances Adhérents, clients-usagers, et autres débiteurs",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "752",
  "label": "AUTRES PRODUITS - Contribution du fondateur",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "754",
  "label": "AUTRES PRODUITS - Dons en nature courants",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7542",
  "label": "AUTRES PRODUITS - Dons en nature courants - Dons en nature courants reçus à distribuer",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "758",
  "label": "AUTRES PRODUITS - Produits divers",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7582",
  "label": "AUTRES PRODUITS - Produits divers - Indemnités d'assurances reçues",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7583",
  "label": "AUTRES PRODUITS - Produits divers - Abandons de frais par les bénévoles",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7588",
  "label": "AUTRES PRODUITS - Produits divers - Autres produits divers",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "759",
  "label": "AUTRES PRODUITS - Reprises de charges pour dépréciations et provisions pour risques à court terme d'exploitation",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7591",
  "label": "AUTRES PRODUITS - Reprises de charges pour dépréciations et provisions pour risques à court terme d'exploitation - Reprises provisions sur risques à court terme",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7593",
  "label": "AUTRES PRODUITS - Reprises de charges pour dépréciations et provisions pour risques à court terme d'exploitation - Reprises de charges pour dépréciations sur stocks",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7594",
  "label": "AUTRES PRODUITS - Reprises de charges pour dépréciations et provisions pour risques à court terme d'exploitation - Reprises de charges pour dépréciations sur créances",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "77",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "771",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Intérêts de prêts et créances diverses",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7712",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Intérêts de prêts et créances diverses - Intérêts de prêts",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7713",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Intérêts de prêts et créances diverses - Intérêts sur créances diverses",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "772",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de participations et autres titres immobilisés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7721",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de participations et autres titres immobilisés - Revenus des titres de participation",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7722",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de participations et autres titres immobilisés - Revenus autres titres immobilisés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "773",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Escomptes obtenus",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "774",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de placement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7745",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de placement - Revenus des obligations",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7746",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de placement - Revenus des titres de placement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7747",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de placement - Revenus des dépôts à terme et opérations assimilées",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7748",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Revenus de placement - Autres revenus de placement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "776",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Gains de change financiers",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "777",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Gains sur cessions de titres de placement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "778",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Gains sur risques financiers",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7781",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Gains sur risques financiers - Gains sur rentes viagères",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7782",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Gains sur risques financiers - Gains sur opérations financières",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "779",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Reprises de charges pour dépréciations et provisions pour risques à court terme financières",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7791",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Reprises de charges pour dépréciations et provisions pour risques à court terme financières - Reprises de provisions sur risques financiers",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7795",
  "label": "REVENUS FINANCIERS ET PRODUITS ASSIMILES - Reprises de charges pour dépréciations et provisions pour risques à court terme financières - Reprises de charges pour dépréciations sur titres de placement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "78",
  "label": "TRANSFERTS DE CHARGES",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "781",
  "label": "TRANSFERTS DE CHARGES - Transferts de charges d'exploitation",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "787",
  "label": "TRANSFERTS DE CHARGES - Transferts de charges financières",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "79",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "791",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations d'exploitation",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7911",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations d'exploitation - Reprises de provisions pour risques et charges",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7913",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations d'exploitation - Reprises de dépréciations des immobilisations incorporelles",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7914",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations d'exploitation - Reprises de dépréciations des immobilisations corporelles",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "792",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de fonds affectés et provenant des dons et legs d'immobilisations",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7923",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de fonds affectés et provenant des dons et legs d'immobilisations - Reprises de fonds affectés provenant de dons et legs d'immobilisations",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7925",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de fonds affectés et provenant des dons et legs d'immobilisations - Reprises de fonds affectés à un projet spécifique",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7928",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de fonds affectés et provenant des dons et legs d'immobilisations - Autres reprises de fonds affectés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7951",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises des dépréciations d’usufruit temporaire",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "796",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises des fonds reportés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7961",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises des fonds reportés - Reprises de fonds reportés provenant de la donation temporaire d’usufruit",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7968",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises des fonds reportés - Autres reprises de fonds reportés",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "797",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations financières",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7971",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations financières - Reprises de provisions pour risques et charges",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "7972",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de provisions et dépréciations financières - Reprises de dépréciations des immobilisations financières",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "798",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises d’amortissements",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "799",
  "label": "REPRISES DE PROVISIONS, DE DEPRECIATIONS ET AUTRES - Reprises de subventions d’investissement",
  "class": 7,
  "nature": "REVENUE"
 },
 {
  "code": "81",
  "label": "VALEURS COMPTABLES DES CESSIONS D'IMMOBILISATIONS",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "811",
  "label": "VALEURS COMPTABLES DES CESSIONS D'IMMOBILISATIONS - Valeurs comptables des cessions d'immobilisations incorporelles",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "812",
  "label": "VALEURS COMPTABLES DES CESSIONS D'IMMOBILISATIONS - Valeurs comptables des cessions d'immobilisations corporelles",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "816",
  "label": "VALEURS COMPTABLES DES CESSIONS D'IMMOBILISATIONS - Valeurs comptables des cessions d'immobilisations financières",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "82",
  "label": "PRODUITS DES CESSIONS D'IMMOBILISATIONS",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "821",
  "label": "PRODUITS DES CESSIONS D'IMMOBILISATIONS - Produits des cessions d'immobilisations incorporelles",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "822",
  "label": "PRODUITS DES CESSIONS D'IMMOBILISATIONS - Produits des cessions d'immobilisations corporelles",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "826",
  "label": "PRODUITS DES CESSIONS D'IMMOBILISATIONS - Produits des cessions d'immobilisations financières",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "828",
  "label": "PRODUITS DES CESSIONS D'IMMOBILISATIONS - Produits des cessions d'immobilisations reçues destinées à la vente provenant de dons et legs",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "83",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "831",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Charges H.A.O. constatées",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "8311",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Charges H.A.O. constatées - Dons en nature H.A.O. non affectés",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "8315",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Charges H.A.O. constatées - Dons en nature H.A.O. affectés",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "832",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Dons en nature H.A.O. à distribuer",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "834",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Pertes sur créances H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "836",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Abandons de créances consentis",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "838",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Transferts de charges H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "839",
  "label": "CHARGES HORS ACTIVITÉS ORDINAIRES - Charges pour dépréciations et provisions pour risques à court terme H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "84",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "841",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Produits H.A.O. constatés",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "8411",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Produits H.A.O. constatés - Dons en nature HAO vendus",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "8412",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Produits H.A.O. constatés - Prestations de services en nature HAO",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "8415",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Produits H.A.O. constatés - Dons en nature HAO à distribuer",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "842",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Contributions volontaires en nature",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "843",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Contributions volontaires en numéraire",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "846",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Abandons de créances obtenus",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "848",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Transferts de produits H.A.O",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "849",
  "label": "REVENUS HORS ACTIVITÉS ORDINAIRES - Reprises de charges pour dépréciations et provisions pour risques à court terme H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "85",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "851",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES - Dotations aux provisions réglementées",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "852",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES - Dotations aux amortissements H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "853",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES - Dotations aux dépréciations H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "854",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES - Dotations aux provisions pour risques et charges H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "858",
  "label": "DOTATIONS HORS ACTIVITÉS ORDINAIRES - Autres dotations H.A.O",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "86",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "861",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO. - Reprises de provisions réglementées",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "862",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO. - Reprises d'amortissements H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "863",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO. - Reprises de dépréciations H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "864",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO. - Reprises de provisions pour risques et charges H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "868",
  "label": "REPRISES D'AMORTISSEMENTS, PROVISIONS ET DEPRECIATIONS HAO. - Autres reprises H.A.O.",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "87",
  "label": "VARIATIONS DE STOCKS DE DONS EN NATURE HAO",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "88",
  "label": "SUBVENTIONS D'ÉQUILIBRE",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "881",
  "label": "SUBVENTIONS D'ÉQUILIBRE - Subventions d'équilibre, État",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "884",
  "label": "SUBVENTIONS D'ÉQUILIBRE - Subventions d'équilibre, Collectivités publiques",
  "class": 8,
  "nature": "HAO"
 },
 {
  "code": "888",
  "label": "SUBVENTIONS D'ÉQUILIBRE - Autres subventions d'équilibre",
  "class": 8,
  "nature": "HAO"
 }
];
