export type Service = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  body: string;
};

export const services: Service[] = [
  {
    slug: "sites-web",
    index: "01",
    title: "Sites web",
    summary: "Vitrines et sites de contenu, lisibles sur téléphone, simples à mettre à jour.",
    body: "Arborescence, maquettes, intégration. Vous pouvez modifier les textes sans repasser par nous à chaque phrase.",
  },
  {
    slug: "applications-web",
    index: "02",
    title: "Applications web",
    summary: "Outils dans le navigateur : suivi, dossiers, tableaux de bord.",
    body: "Comptes, droits, écrans métier. On part de ce que les gens font dans la journée.",
  },
  {
    slug: "applications-mobiles",
    index: "03",
    title: "Applications mobiles",
    summary: "iOS et Android, quand le téléphone est le bon support.",
    body: "Terrain, notifications, usage hors connexion. Si le web suffit, on le dit.",
  },
  {
    slug: "logiciels-sur-mesure",
    index: "04",
    title: "Logiciels sur mesure",
    summary: "Le programme qui n'existe pas dans un catalogue.",
    body: "Règles métier, écrans, données. Le périmètre est écrit avant le code.",
  },
  {
    slug: "e-commerce",
    index: "05",
    title: "E-commerce",
    summary: "Vendre en ligne : catalogue, commande, paiement, suivi.",
    body: "On branche les paiements dont vous disposez et on garde le parcours d'achat court.",
  },
  {
    slug: "digitalisation",
    index: "06",
    title: "Digitalisation",
    summary: "Remplacer le papier, les fils de discussion et les fichiers dispersés.",
    body: "Un flux clair : qui saisit, qui valide, où l'information se range.",
  },
  {
    slug: "intelligence-artificielle",
    index: "07",
    title: "Intelligence artificielle",
    summary: "Un usage précis, branché sur vos données, avec quelqu'un qui garde la main.",
    body: "Résumer, classer, proposer. On regarde le temps gagné avant d'élargir.",
  },
  {
    slug: "automatisation",
    index: "08",
    title: "Automatisation",
    summary: "Enchaîner les tâches répétitives entre les outils que vous avez déjà.",
    body: "Un déclencheur, une action, une trace quand ça échoue.",
  },
  {
    slug: "api-integrations",
    index: "09",
    title: "API et intégrations",
    summary: "Faire parler un logiciel avec un autre, avec une documentation lisible.",
    body: "Contrat d'API, erreurs explicites, accès limité à ce qui est nécessaire.",
  },
  {
    slug: "cloud-devops",
    index: "10",
    title: "Cloud et DevOps",
    summary: "Mettre en ligne, surveiller, mettre à jour sans improviser.",
    body: "Environnements, sauvegardes, déploiement. On documente comment relancer le service.",
  },
  {
    slug: "formation",
    index: "11",
    title: "Formation",
    summary: "Transmettre à votre équipe ce que nous avons construit.",
    body: "Ateliers courts, sur vos écrans. Le développement web fait aussi partie des sujets, avec le programme Code4All.",
  },
  {
    slug: "conseil",
    index: "12",
    title: "Conseil",
    summary: "Cadrer une décision technique avant de lancer un développement.",
    body: "Lecture de l'existant, options, et l'ordre dans lequel les traiter.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
