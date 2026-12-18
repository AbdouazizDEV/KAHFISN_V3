import type { Dictionary } from "@/i18n/types";

export const fr: Dictionary = {
  meta: {
    title: "KAHFI SN · Logiciels sur mesure à Dakar",
    description:
      "KAHFI SN conçoit et développe des sites web, des applications mobiles et des logiciels sur mesure à Dakar, du cadrage à la mise en ligne.",
    slogan: "Transformons vos idées en solutions numériques.",
  },
  ui: {
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    contact: "Contact",
    navLabel: "Navigation principale",
    footerNavLabel: "Plan du site",
    legalNavLabel: "Informations légales",
    whatsapp: "WhatsApp",
    email: "E-mail",
    address: "Adresse",
    language: "Langue",
    notFoundTitle: "Adresse introuvable",
    notFoundLede: "Le lien est ancien, ou l'adresse a été mal saisie.",
    backHome: "Retour à l'accueil",
    whatsappMessage: "Bonjour KAHFI SN, je voudrais parler d'un projet.",
    talk: "Parler de ce besoin",
    sector: "Secteur",
    state: "État",
    stack: "Technique",
    docs: "Documentation API",
    read: "Lire",
    included: "Ce qui est inclus",
  },
  nav: [
    { href: "/services", label: "Services" },
    { href: "/solutions", label: "Solutions" },
    { href: "/projets", label: "Projets" },
    { href: "/formation", label: "Formation" },
    { href: "/a-propos", label: "À propos" },
    { href: "/faq", label: "FAQ" },
  ],
  legal: [
    { href: "/mentions-legales", label: "Mentions légales" },
    { href: "/confidentialite", label: "Confidentialité" },
  ],
  home: {
    heroTitle: "Transformons vos idées",
    heroAccent: "en solutions numériques.",
    heroLede:
      "Sites, applications et plateformes. Conçus et développés à Dakar, du premier échange à la mise en ligne.",
    heroAlt: "Interfaces, téléphones et circuits reliés, dans les tons de KAHFI SN.",
    clientsLabel: "Ce que l'on peut montrer",
    showcases: [
      {
        slug: "sdmi",
        name: "SDMI",
        text: "Catalogue en ligne de robinetterie et de fournitures industrielles, avec stock à Dakar.",
        href: "https://sdmi-eta.vercel.app/fr",
        logo: "/images/logo-2.svg",
        alt: "SDMI, Sénégalaise de distribution de matériels industriels",
        plate: "teal",
        published: true,
        sector: "Catalogue industriel",
        body: "SDMI distribue de la robinetterie et des fournitures industrielles depuis Dakar. Le site ouvre le catalogue : vannes, tuyauteries, brides, protection incendie. On y cherche par famille, diamètre, pression et matière, puis on prépare une demande de devis.",
        points: [
          "Familles de fournitures, de la vanne à la bride",
          "Recherche par diamètre, pression et matière",
          "Demande de devis depuis le catalogue",
          "Site en français et en anglais",
        ],
      },
      {
        slug: "forum-des-territoires",
        name: "Forum des territoires",
        text: "Le site de la 3e édition, à Bruxelles, du 9 au 12 juin 2027.",
        href: "https://forumdesterritoires.com/",
        logo: "/images/Logo Forum 1.png",
        alt: "Forum des territoires",
        plate: "ink",
        published: true,
        sector: "Événement",
        body: "Le site présente le Forum des territoires, entre l'Afrique et l'Europe. L'édition 2027 se tient à Bruxelles, du 9 au 12 juin. On y trouve le programme, les quatre temps de la rencontre, et l'inscription.",
        points: [
          "Présentation de l'édition 2027",
          "Conférences, masterclass, immersion et gala",
          "Inscription depuis le site",
          "Pages en plusieurs langues",
        ],
      },
      {
        slug: "jang",
        name: "Jâng",
        text: "Apprenants et enseignants se rencontrent, échangent, puis programment une session, en ligne ou en présentiel.",
        href: "",
        logo: "/images/LogoOfficiel.png",
        alt: "Jâng, learn. connect. grow.",
        plate: "field",
        published: false,
        sector: "Apprentissage",
        body: "Jâng est une plateforme de rencontre entre apprenants et enseignants. À l'inscription, on choisit un rôle. On découvre ensuite des profils, on échange, puis on programme une session, en ligne ou en présentiel. Les domaines restent ouverts : études, langues, sport, nature, création, savoir-faire. La ligne du projet : learn. connect. grow.",
        points: [
          "Deux rôles à l'inscription : apprenant ou enseignant",
          "Découverte des profils",
          "Un échange entre les deux",
          "Une session programmée, en ligne ou en présentiel",
        ],
      },
    ],
    featuresTitle: "Trois portes d'entrée, un seul atelier.",
    featuresLede: "On choisit le support après le besoin, pas l'inverse.",
    featureAction: "Demander ce service",
    featureSlugs: ["sites-web", "applications-mobiles", "logiciels-sur-mesure"],
    splitLabel: "L'atelier",
    splitTitle: "Une équipe à Dakar, du cadrage à la mise en ligne.",
    splitLede:
      "On écrit le besoin, on construit le logiciel, on reste là pour le faire évoluer. Conception, développement, image et production.",
    splitAction: "Rencontrer l'équipe",
    splitAlt: "Atelier KAHFI SN : écran de travail, code et échanges autour d'une table.",
    statsTitle: "Des faits, pas un tableau de bord inventé.",
    stats: [
      { value: "2025", label: "Création" },
      { value: "Dakar", label: "Atelier" },
      { value: "2", label: "Projets montrés" },
      { value: "8", label: "Personnes" },
    ],
    buildLabel: "La construction",
    buildTitle: "Du premier écran au service en ligne.",
    buildLede:
      "Parcours, données, API et mise en production. Le périmètre est écrit avant le code, et la documentation reste lisible.",
    buildAction: "Voir les services",
    buildAlt: "Enchaînement d'écrans, de données et de terminaux reliés par un trait vert.",
    storiesLabel: "En ligne",
    storiesTitle: "Deux sites livrés, et la transmission.",
    storiesLede:
      "SDMI et le Forum des territoires sont ouverts. Les formations se font en ligne.",
    storyAction: "Ouvrir le site",
    ctaTitle: "Dites-nous ce que vous voulez faire fonctionner.",
    ctaLede: "Un message suffit : le besoin, le contexte, le délai.",
  },
  services: {
    "sites-web": {
      title: "Sites web",
      summary: "Vitrines et sites de contenu, lisibles sur téléphone, simples à mettre à jour.",
      body: "On écrit d'abord l'arborescence et le rôle de chaque page, puis les maquettes, puis l'intégration. Le site doit se lire sur un téléphone sans pincer l'écran. Les textes restent modifiables : une phrase corrigée ne doit pas attendre un développeur.",
      imageAlt: "Écrans, tablette et téléphones reliés, avec des interfaces en vert.",
      points: [
        "Arborescence et pages posées avant l'intégration",
        "Lecture confortable sur téléphone",
        "Textes modifiables sans repasser par le code",
        "Mise en ligne, puis passage de relais",
      ],
    },
    "applications-web": {
      title: "Applications web",
      summary: "Outils dans le navigateur : suivi, dossiers, tableaux de bord.",
      body: "Une application web sert à travailler, pas seulement à présenter. On part de ce que les gens font dans la journée : ouvrir un dossier, suivre une étape, retrouver une information. Les comptes et les droits suivent les rôles réels.",
      imageAlt: "Une personne devant un ordinateur, avec des tableaux de bord et des téléphones projetés au-dessus du bureau.",
      points: [
        "Comptes et droits selon les rôles",
        "Écrans calés sur les tâches du jour",
        "Données rangées, plutôt que dispersées dans des fichiers",
        "Parcours essayé avec les personnes qui s'en servent",
      ],
    },
    "applications-mobiles": {
      title: "Applications mobiles",
      summary: "iOS et Android, quand le téléphone est le bon support.",
      body: "On choisit le téléphone quand le travail se fait dehors, en déplacement, ou loin d'un ordinateur. Notifications et usage hors connexion sont prévus seulement s'ils servent. Si un site suffit, on le dit avant de lancer l'application.",
      imageAlt: "Téléphones, tablette et écrans reliés à un nuage de données.",
      points: [
        "iOS et Android, quand le téléphone est le bon support",
        "Usage terrain, y compris hors connexion si c'est nécessaire",
        "Notifications seulement quand elles servent",
        "Un site à la place de l'application, si c'est plus juste",
      ],
    },
    "logiciels-sur-mesure": {
      title: "Logiciels sur mesure",
      summary: "Le programme qui n'existe pas dans un catalogue.",
      body: "Quand aucun outil du marché ne porte vos règles, on écrit le logiciel. Le périmètre est posé avant le code : ce qui entre, ce qui sort, ce qui est hors sujet. Les règles métier vivent dans le programme, et la documentation reste lisible pour la suite.",
      imageAlt: "Couches superposées d'écrans, de circuits et de données.",
      points: [
        "Besoin écrit avant le code",
        "Règles métier dans le programme",
        "Écrans et données adaptés à votre façon de travailler",
        "Documentation pour faire évoluer le logiciel",
      ],
    },
    "e-commerce": {
      title: "E-commerce",
      summary: "Vendre en ligne : catalogue, commande, paiement, suivi.",
      body: "Une boutique en ligne, c'est un catalogue clair, une fiche produit, un panier et une commande que l'on peut suivre. On branche les paiements dont vous disposez déjà. Le parcours d'achat reste court, surtout sur téléphone.",
      imageAlt: "Affiches KAHFI SN pour une boutique en ligne : catalogue, commandes, paiement et livraison.",
      points: [
        "Catalogue et fiches produit",
        "Panier et commande",
        "Paiement avec les moyens dont vous disposez",
        "Suivi, et un parcours lisible sur téléphone",
      ],
    },
    digitalisation: {
      title: "Digitalisation",
      summary: "Remplacer le papier, les fils de discussion et les fichiers dispersés.",
      body: "On commence par le flux actuel : qui saisit, qui valide, où l'information se perd. Ensuite on le remplace par un écran et une place unique pour les dossiers. L'équipe qui faisait le travail sur papier est celle qui valide le nouvel outil.",
      imageAlt: "Une suite d'écrans, de documents et de serveurs reliés par un trait vert.",
      points: [
        "Le flux actuel décrit avant d'être remplacé",
        "Papier et fils de discussion regroupés dans un écran",
        "Une place unique pour l'information",
        "Prise en main avec les équipes concernées",
      ],
    },
    "intelligence-artificielle": {
      title: "Intelligence artificielle",
      summary: "Un usage précis, branché sur vos données, avec quelqu'un qui garde la main.",
      body: "On ne pose pas un assistant général. On choisit un geste : résumer, classer, proposer une réponse à partir de vos documents. Une personne garde la décision. On regarde le temps réellement gagné avant d'élargir.",
      imageAlt: "Réseau de nœuds, de serveurs et de lignes de code, en vert sur fond sombre.",
      points: [
        "Un usage précis, pas un outil fourre-tout",
        "Branché sur vos documents ou vos données",
        "Une personne garde la décision",
        "Le temps gagné observé avant d'élargir",
      ],
    },
    automatisation: {
      title: "Automatisation",
      summary: "Enchaîner les tâches répétitives entre les outils que vous avez déjà.",
      body: "On repère les gestes que quelqu'un refait chaque jour entre deux outils. Un déclencheur lance une action, et une trace reste quand l'enchaînement échoue. Rien ne part en production tant que le cas d'erreur n'est pas prévu.",
      imageAlt: "Enchaînement d'écrans, de données et de terminaux reliés par un trait vert.",
      points: [
        "Tâches répétitives repérées",
        "Un déclencheur et une action entre vos outils",
        "Une trace quand l'enchaînement échoue",
        "Le cas d'erreur prévu avant la mise en route",
      ],
    },
    "api-integrations": {
      title: "API et intégrations",
      summary: "Faire parler un logiciel avec un autre, avec une documentation lisible.",
      body: "Deux logiciels qui ne se parlent pas obligent à recopier. On écrit un contrat : ce qui entre, ce qui sort, et les erreurs explicites. L'accès est limité à ce qui est nécessaire, et la documentation doit pouvoir être lue par quelqu'un d'autre.",
      imageAlt: "Un bloc de circuits au centre, des documents et des tableaux de bord reliés par des traits lumineux.",
      points: [
        "Un contrat clair : ce qui entre, ce qui sort",
        "Erreurs explicites",
        "Accès limité au nécessaire",
        "Documentation lisible par un autre développeur",
      ],
    },
    "cloud-devops": {
      title: "Cloud et DevOps",
      summary: "Mettre en ligne, surveiller, mettre à jour sans improviser.",
      body: "Mettre en ligne ne s'arrête pas au premier déploiement. On sépare l'environnement d'essai et celui qui sert les utilisateurs, on prévoit les sauvegardes, et on écrit comment relancer le service. Les mises à jour suivent le même chemin, sans improvisation.",
      imageAlt: "Affiches KAHFI SN sur la maintenance, l'hébergement et le suivi d'un service.",
      points: [
        "Environnements séparés pour essayer et pour servir",
        "Sauvegardes",
        "Déploiement répétable",
        "Une note qui dit comment relancer le service",
      ],
    },
    formation: {
      title: "Formation",
      summary: "48 h offertes aux entreprises, PME et ONG clientes, pour utiliser la solution livrée. Code4ALL pour l'apprenant.",
      body: "Pour une entreprise, une PME ou une ONG qui a commandé une solution : 48 heures de séances offertes après la livraison, pour apprendre à l'utiliser. Pour l'apprenant : Code4ALL, Academy KahfiSN, sur le numérique, surtout le web, le mobile, le cloud et la cybersécurité, et pour utiliser l'intelligence artificielle.",
      imageAlt: "Atelier : une personne présente un schéma à une équipe autour d'une table.",
      points: [
        "48 h offertes aux entreprises, PME et ONG clientes",
        "Apprendre à utiliser la solution",
        "Code4ALL, Academy KahfiSN, pour l'apprenant",
        "Tout se fait en ligne",
        "De quoi continuer les gestes courants sans nous",
      ],
    },
    conseil: {
      title: "Conseil",
      summary: "Cadrer une décision technique avant de lancer un développement.",
      body: "Avant d'écrire du code, on lit l'existant et on pose les options. Chaque option emporte une complexité, un délai et un ordre. Le livrable est une décision que vous pouvez suivre, pas une pile de recommandations vagues.",
      imageAlt: "Une équipe autour d'une table, face à un écran de maquettes et de graphiques.",
      points: [
        "Lecture de l'existant",
        "Options comparées, avec leur complexité",
        "Un ordre de traitement",
        "De quoi décider avant d'écrire du code",
      ],
    },
  },
  projects: {
    sdmi: { status: "En ligne" },
    "forum-des-territoires": { status: "En ligne" },
    jang: { status: "En cours" },
  },
  team: {
    ad: { role: "Directeur et responsable technique, full stack web et mobile." },
    kn: { role: "Product designer, UI/UX." },
    bn: { role: "UI/UX." },
    mn: { role: "Développeur full stack, IoT, DevOps, cloud." },
    aw: { role: "Développeuse front-end, intégratrice de solutions web." },
    fd: { role: "Ingénieure réseaux et télécommunications, DevOps, cloud, DevSecOps, cybersécurité." },
    an: { role: "Community manager, account manager." },
    kt: { role: "Développeuse web, product owner." },
  },
  training: {
    line: "On ne vous forme pas",
    lineRest: "pour faire ce que l'IA peut faire, et mieux que vous.",
    online: "En ligne",
    offersTitle: "Ce n'est pas le même public.",
    offersLede:
      "Les entreprises, les PME et les ONG clientes ont 48 heures de séances offertes après la livraison, pour utiliser la solution. Pour l'apprenant, Code4ALL, c'est Academy KahfiSN.",
    see: "Voir cette formation",
    methodTitle: "Comment se passe Code4ALL.",
    methodLede:
      "Cinq temps, en ligne. Le niveau se voit à ce que la personne sait montrer, pas à un intitulé.",
    steps: [
      {
        title: "Le niveau",
        text: "Débutant, junior ou mid. On part de ce que la personne sait déjà faire devant un écran.",
      },
      {
        title: "Le geste",
        text: "On écrit une compétence, pas un catalogue de cours. Un geste que l'on peut voir à la fin.",
      },
      {
        title: "La séance en ligne",
        text: "Web, mobile, cloud, cybersécurité, ou une autre branche du numérique. L'assistant est là. Le travail est de s'en servir, puis de corriger.",
      },
      {
        title: "L'assistant ouvert",
        text: "Il propose. On lit, on corrige, on refuse. On n'apprend pas à refaire ce qu'il fait déjà mieux.",
      },
      {
        title: "La preuve",
        text: "La personne explique le choix, puis modifie le travail quand la demande change.",
      },
    ],
    client: {
      kicker: "Entreprises, PME et ONG",
      title: "Après la livraison",
      mark: "48 h",
      markLabel: "offertes",
      summary:
        "Offerte aux entreprises, PME et ONG qui ont commandé une solution. Après la livraison, on apprend à l'utiliser.",
      body: "Cette formation n'est pas un cours de programmation. Elle est offerte aux entreprises, aux PME et aux ONG qui ont commandé une solution chez KAHFI SN. Quand la solution est livrée, 48 heures de séances servent à ce que les personnes qui s'en servent sachent l'utiliser.",
      points: [
        "Offerte aux entreprises, PME et ONG clientes",
        "48 heures de séances, offertes",
        "Apprendre à utiliser la solution, pas à la réécrire",
        "En ligne",
      ],
      steps: [
        {
          title: "La livraison",
          text: "La solution est en ligne. La formation commence sur cet outil, pas sur un exercice à part.",
        },
        {
          title: "48 heures",
          text: "Les séances sont offertes. Elles comptent dans la livraison.",
        },
        {
          title: "Les gestes du quotidien",
          text: "Écrans, droits, saisie, ce que l'équipe fait vraiment chaque jour.",
        },
        {
          title: "La suite",
          text: "L'usage courant continue sans nous. Un nouveau développement, c'est une autre demande.",
        },
      ],
    },
    code4all: {
      kicker: "Apprenant",
      title: "Code4ALL",
      mark: "Academy KahfiSN",
      markLabel: "en ligne",
      summary:
        "Pour l'apprenant qui veut se former au numérique : toutes les branches, surtout le web, le mobile, le cloud et la cybersécurité, et l'usage de l'intelligence artificielle.",
      body: "Code4ALL n'est pas la formation client. C'est Academy KahfiSN, un programme pour l'apprenant, entièrement en ligne. Il couvre le numérique, avec un accent sur le développement web et mobile, le cloud et la cybersécurité. L'intelligence artificielle y est un outil : on apprend à s'en servir, pas à refaire ce qu'elle fait déjà mieux.",
      branches: ["Développement web et mobile", "Cloud", "Cybersécurité", "Les autres branches du numérique", "Usage de l'intelligence artificielle"],
      points: [
        "Pour l'apprenant",
        "Academy KahfiSN",
        "Toutes les branches du numérique",
        "En ligne",
      ],
      languagesLabel: "Langages les plus demandés en entreprise",
      frameworksLabel: "Frameworks les plus utilisés",
      devopsLabel: "Outils DevOps",
    },
    levelsTitle: "Ce qu'il faut savoir tenir en 2027.",
    levelsLede:
      "Un modèle écrit déjà la page, la fonction et le test qui passe. Le métier, à ces trois niveaux, est ailleurs.",
    alreadyLabel: "Ce que l'IA fait déjà",
    skillsLabel: "Ce qu'il faut savoir tenir",
    proofLabel: "À la fin de la séance",
    open: "Voir ce niveau",
    ask: "Dites-nous ce que vous savez déjà faire.",
    askLede: "Le niveau, un exemple de ce que vous avez tenu, et ce que vous voulez savoir faire ensuite.",
    levels: {
      debutant: {
        title: "Débutant",
        audience: "Vous commencez. Vous n'avez pas encore tenu un programme de bout en bout.",
        summary: "Lire, comparer, refuser. La syntaxe vient après, et l'assistant l'écrit déjà.",
        already:
          "Un modèle écrit une page, complète une fonction et explique une syntaxe. Aller plus vite que lui sur ces gestes n'est pas le sujet.",
        skills: [
          {
            title: "Lire",
            text: "Dire ce qu'un programme fait, sans le réécrire de mémoire.",
          },
          {
            title: "Poser la demande",
            text: "Une phrase claire avant d'interroger l'assistant. Si la phrase est floue, la réponse le sera.",
          },
          {
            title: "Comparer",
            text: "La page affichée contre la phrase. Ce qui manque, ce qui est en trop.",
          },
          {
            title: "Refuser",
            text: "La première réponse n'est pas la bonne parce qu'elle est arrivée vite.",
          },
          {
            title: "Garder la trace",
            text: "Voir ce qui a changé d'une version à l'autre, et pouvoir revenir en arrière.",
          },
        ],
        proof:
          "Vous ouvrez une page proposée par l'assistant, vous montrez ce qui ne correspond pas à la demande, et vous la corrigez.",
      },
      junior: {
        title: "Junior",
        audience: "Vous tenez déjà une petite fonctionnalité, avec de l'aide.",
        summary: "Livrer un morceau juste, avec le cas qui casse et l'erreur prévue.",
        already:
          "Un modèle produit un formulaire, un appel et un test qui passe. Le travail, en 2027, est de voir ce que ce code ne couvre pas.",
        skills: [
          {
            title: "Découper",
            text: "Une demande devient un morceau que l'on peut livrer, pas un projet entier d'un coup.",
          },
          {
            title: "Lire un diff",
            text: "Nommer ce qui peut casser, avant de dire que c'est prêt.",
          },
          {
            title: "Le cas qui échoue",
            text: "L'écrire avant le cas qui passe. Un test vert ne prouve pas que le besoin est tenu.",
          },
          {
            title: "L'erreur",
            text: "Un appel qui rate doit avoir un chemin : un message, un arrêt, une trace.",
          },
          {
            title: "Les données",
            text: "Où elles sont, et qui a le droit de les voir.",
          },
        ],
        proof:
          "Vous livrez un morceau. Vous montrez le changement, le cas qui échoue, et le chemin quand l'appel rate.",
      },
      mid: {
        title: "Mid",
        audience: "Vous tenez une fonctionnalité de bout en bout, et vous commencez à décider.",
        summary: "Poser la frontière, dire non, et savoir remettre le service en ligne.",
        already:
          "Un modèle propose une architecture, beaucoup de code, et un résumé rassurant. Il ne porte pas la décision, ni ce qui part en production.",
        skills: [
          {
            title: "La frontière",
            text: "Ce qui entre dans le programme, et ce qui reste dehors. L'écrire avant d'ajouter un écran.",
          },
          {
            title: "La revue",
            text: "Dire non au code d'un collègue, ou à celui d'un modèle, et dire pourquoi.",
          },
          {
            title: "Ne pas construire",
            text: "Choisir ce que l'on ne fait pas, quand une demande ferait deux produits.",
          },
          {
            title: "La mise en ligne",
            text: "Déployer, regarder si le service répond, savoir le relancer.",
          },
          {
            title: "Ce qui ne sort pas",
            text: "Secrets et données de personnes ne vont pas dans un modèle.",
          },
          {
            title: "Faire expliquer",
            text: "Un débutant a compris quand il reformule. Lui coller la réponse ne compte pas.",
          },
        ],
        proof:
          "Vous expliquez ce qui reste hors du programme, vous refusez un changement, et vous dites comment relancer le service.",
      },
    },
  },
  pages: {
    services: {
      index: "Services",
      title: "Ce que nous construisons",
      lede: "Douze façons d'intervenir. On n'active que celles qui correspondent au besoin.",
    },
    solutions: {
      index: "Solutions",
      title: "Deux terrains, déjà en ligne.",
      lede: "Le catalogue de SDMI, à Dakar. Le site du Forum des territoires, pour l'édition 2027.",
    },
    projects: {
      index: "Projets",
      title: "Trois projets, dont un en cours",
      lede: "SDMI et le Forum des territoires sont en ligne. Jâng, la rencontre entre apprenants et enseignants, est en cours.",
    },
    formation: {
      index: "Formation",
      title: "Pour les clients, et pour l'apprenant.",
      lede: "48 heures offertes aux entreprises, PME et ONG clientes, après la livraison. Code4ALL, Academy KahfiSN, pour l'apprenant.",
    },
    about: {
      index: "À propos",
      title: "Une équipe à Dakar",
      lede: "KAHFI SN conçoit et développe des logiciels sur mesure, puis reste pour la mise en ligne et la suite.",
      body: "On écrit le besoin, on construit le logiciel, on reste là pour le faire évoluer. Conception, développement, image et production se tiennent dans le même atelier.",
      remote: "Les échanges et une partie du travail se font aussi à distance.",
      crafts: [
        { title: "Conception", text: "Le besoin est écrit avant le code." },
        { title: "Développement", text: "Sites, applications et plateformes." },
        { title: "Image", text: "Graphisme et vidéo." },
        { title: "Production", text: "La mise en ligne, puis la suite." },
      ],
    },
    contact: {
      index: "Contact",
      title: "Écrire à KAHFI SN",
      lede: "Décrivez le besoin, le contexte et le délai. Le message part par e-mail ou sur WhatsApp.",
      form: {
        name: "Nom",
        email: "E-mail",
        need: "Le besoin",
        context: "Le contexte",
        deadline: "Le délai",
        namePlaceholder: "Votre nom",
        emailPlaceholder: "vous@exemple.com",
        needPlaceholder: "Ce que vous voulez faire fonctionner",
        contextPlaceholder: "L'équipe, l'existant, le terrain",
        deadlinePlaceholder: "Une date, ou une saison",
        sendMail: "Envoyer par e-mail",
        sendWhatsapp: "Envoyer sur WhatsApp",
        note: "Rien n'est enregistré ici. Le bouton ouvre votre messagerie, ou WhatsApp, avec le texte déjà écrit.",
        missing: "Indiquez le nom, l'e-mail et le besoin.",
        invalidEmail: "Cet e-mail n'est pas valide.",
        openedMail: "La messagerie s'ouvre avec le message.",
        openedWhatsapp: "WhatsApp s'ouvre avec le message.",
      },
    },
    faq: {
      index: "FAQ",
      title: "Avant le premier échange",
      lede: "Les questions qui reviennent. Le détail se règle pendant le cadrage.",
    },
    mentions: {
      index: "Légal",
      title: "Mentions légales",
      lede: "L'éditeur, le directeur de la publication, l'hébergeur, et ce qui appartient à ce site.",
    },
    privacy: {
      index: "Légal",
      title: "Confidentialité",
      lede: "Quelles données passent par ce site, pourquoi, et comment les faire rectifier.",
    },
    teamTitle: "Équipe",
    teamLede: "Conception, développement, image et mise en production.",
  },
  faq: [
    {
      label: "L'atelier",
      items: [
        {
          index: "01",
          question: "Où travaillez-vous ?",
          answer: "À Dakar, au Sénégal. Les échanges et une partie du travail se font aussi à distance.",
        },
        {
          index: "02",
          question: "Depuis quand existe KAHFI SN ?",
          answer: "Depuis 2025. L'atelier est à Dakar.",
        },
        {
          index: "03",
          question: "Qui compose l'équipe ?",
          answer:
            "Huit personnes : direction technique, design, développement web et mobile, DevOps, cloud, cybersécurité, community management. Les noms et les rôles sont sur la page À propos.",
        },
      ],
    },
    {
      label: "Le travail",
      items: [
        {
          index: "04",
          question: "Que construisez-vous ?",
          answer:
            "Des sites, des applications web et mobiles, des logiciels sur mesure, de l'e-commerce, de la digitalisation, de l'intelligence artificielle, de l'automatisation, des API et du cloud. Douze services sont décrits. On n'active que ceux qui correspondent au besoin.",
        },
        {
          index: "05",
          question: "Comment démarrer ?",
          answer:
            "Un message suffit : le besoin, le contexte, le délai. On revient avec un périmètre écrit. Le code vient ensuite.",
        },
        {
          index: "06",
          question: "Publiez-vous des prix ?",
          answer:
            "Non. Il n'y a pas de grille sur ce site. Le prix dépend du périmètre, et le périmètre s'écrit avant le code.",
        },
        {
          index: "07",
          question: "Que se passe-t-il après la livraison ?",
          answer:
            "On reste pour la mise en ligne et la suite. Les entreprises, les PME et les ONG clientes ont 48 heures de séances offertes, en ligne, pour apprendre à utiliser la solution. Un nouveau développement est une autre demande.",
        },
        {
          index: "08",
          question: "Comment intervenez-vous sur l'intelligence artificielle ?",
          answer:
            "Sur un projet, on choisit un geste précis, branché sur vos documents ou vos données. Une personne garde la décision. On ne pose pas un assistant général.",
        },
      ],
    },
    {
      label: "Les projets",
      items: [
        {
          index: "09",
          question: "Quels projets peut-on voir ?",
          answer:
            "Deux sont déjà en ligne. SDMI : un catalogue de robinetterie et de fournitures industrielles, avec stock à Dakar. Forum des territoires : le site de la 3e édition, à Bruxelles, du 9 au 12 juin 2027. Jâng est en cours : apprenants et enseignants se rencontrent, échangent, puis programment une session, en ligne ou en présentiel.",
        },
      ],
    },
    {
      label: "La formation",
      items: [
        {
          index: "10",
          question: "Quelles formations proposez-vous ?",
          answer:
            "Après une livraison, 48 heures de séances sont offertes aux entreprises, aux PME et aux ONG clientes, pour utiliser la solution. Pour l'apprenant, Code4ALL, c'est Academy KahfiSN.",
        },
        {
          index: "11",
          question: "À qui s'adresse Code4ALL ?",
          answer:
            "À l'apprenant qui veut se former au numérique : web, mobile, cloud, cybersécurité, et l'usage de l'intelligence artificielle. Les niveaux sont débutant, junior et mid. On ne forme pas pour refaire ce que l'IA fait déjà mieux.",
        },
      ],
    },
    {
      label: "Le contact",
      items: [
        {
          index: "12",
          question: "Comment vous écrire ?",
          answer:
            "Par e-mail, contact@kahfisn.net, ou sur WhatsApp, +221 77 298 01 05. Ce site existe en français et en anglais.",
        },
        {
          index: "13",
          question: "Que deviennent les messages ?",
          answer:
            "Ils servent à vous répondre. Nous ne les vendons pas. Le formulaire n'enregistre rien sur ce site : il ouvre l'e-mail ou WhatsApp. Pas de traceur publicitaire.",
        },
      ],
    },
  ],
  mentions: [
    {
      label: "Éditeur",
      paragraphs: [
        "KAHFI SN conçoit et développe des sites, des applications et des plateformes, à Dakar, au Sénégal.",
        "L'adresse publiée sur ce site est Dakar, Sénégal. E-mail : contact@kahfisn.net. Téléphone et WhatsApp : +221 77 298 01 05.",
      ],
    },
    {
      label: "Directeur de la publication",
      paragraphs: ["Abdou Aziz Diop, directeur de KAHFI SN."],
    },
    {
      label: "Hébergement",
      paragraphs: [
        "Le site public https://www.kahfisn.net est hébergé par Vercel, Inc. Les pages sont servies depuis cette adresse.",
      ],
    },
    {
      label: "Propriété",
      paragraphs: [
        "Les textes, le logo KAHFI SN et les images de ce site appartiennent à KAHFI SN, sauf indication contraire.",
        "Les sites des projets cités, notamment SDMI et le Forum des territoires, restent édités par leurs responsables. Un lien vers ces sites ne transfère pas leurs contenus à KAHFI SN.",
      ],
    },
    {
      label: "Liens",
      paragraphs: [
        "WhatsApp, la messagerie et LinkedIn sont des services extérieurs. En les ouvrant, on quitte ce site. Leurs conditions leur appartiennent.",
      ],
    },
  ],
  privacy: [
    {
      label: "Responsable",
      paragraphs: [
        "KAHFI SN, à Dakar, au Sénégal, est responsable des données traitées pour répondre aux messages.",
        "Pour une question sur ces données : contact@kahfisn.net.",
      ],
    },
    {
      label: "Cadre",
      paragraphs: [
        "Le traitement suit la loi sénégalaise n° 2008-12 du 25 janvier 2008 relative à la protection des données à caractère personnel.",
        "L'autorité de contrôle est la Commission de Protection des Données Personnelles (CDP), https://www.cdp.sn.",
      ],
    },
    {
      label: "Formulaire",
      paragraphs: [
        "Le formulaire de contact n'enregistre rien sur ce site. Le bouton ouvre la messagerie ou WhatsApp, avec le nom, l'e-mail, le besoin, le contexte et le délai déjà écrits.",
        "Quand le message est envoyé, KAHFI SN le reçoit pour répondre. Ces informations ne sont pas vendues et ne servent pas à de la publicité.",
      ],
    },
    {
      label: "Autres messages",
      paragraphs: [
        "Un e-mail, un message WhatsApp ou un message LinkedIn adressé à KAHFI SN sert au même usage : répondre, puis suivre la demande s'il y a un dossier.",
      ],
    },
    {
      label: "Ce qui n'est pas fait",
      paragraphs: [
        "Ce site ne crée pas de compte. Il n'envoie pas de lettre d'information. Il ne dépose pas de traceur publicitaire. Il ne vend pas de données.",
      ],
    },
    {
      label: "Journaux de l'hébergeur",
      paragraphs: [
        "Vercel peut conserver des données techniques de connexion, nécessaires pour afficher les pages : adresse IP, type de navigateur, heure de la visite.",
        "Ces journaux ne sont pas utilisés par KAHFI SN pour de la publicité. La politique de Vercel est publiée sur https://vercel.com/legal/privacy-policy.",
      ],
    },
    {
      label: "Polices",
      paragraphs: [
        "Les polices de caractères sont servies avec le site. Le navigateur ne les charge pas depuis un service publicitaire.",
      ],
    },
    {
      label: "Durée",
      paragraphs: [
        "Un message est conservé le temps de répondre. S'il ouvre un dossier, il est conservé le temps de ce dossier.",
      ],
    },
    {
      label: "Droits",
      paragraphs: [
        "On peut demander l'accès aux données, leur rectification, ou s'opposer à leur utilisation, en écrivant à contact@kahfisn.net.",
        "On peut aussi saisir la Commission de Protection des Données Personnelles.",
      ],
    },
  ],
};
