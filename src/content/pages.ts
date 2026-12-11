export const pages = {
  services: {
    index: "Services",
    title: "Ce que nous construisons",
    lede: "Douze façons d'intervenir. On n'active que celles qui correspondent au besoin.",
  },
  solutions: {
    index: "Solutions",
    title: "Des réponses déjà posées sur un terrain",
    lede: "Nous n'affichons ici que des projets réels. Aujourd'hui : l'éducation avec TAGGAT MA, le quiz avec QUZZ+.",
  },
  projects: {
    index: "Projets",
    title: "Deux projets, pas une galerie",
    lede: "TAGGAT MA est réalisé. QUZZ+ est en développement.",
  },
  formation: {
    index: "Formation",
    title: "Apprendre sur un outil réel",
    lede: "Prise en main de ce que nous livrons, et ateliers de développement web. Le programme Code4All en fait partie.",
  },
  about: {
    index: "À propos",
    title: "Une équipe à Dakar",
    lede: "KAHFI SN conçoit et développe des logiciels sur mesure, puis reste pour la mise en ligne et la suite.",
  },
  contact: {
    index: "Contact",
    title: "Écrire à KAHFI SN",
    lede: "Décrivez le besoin, le contexte et le délai. Écrivez par e-mail ou sur WhatsApp.",
  },
  faq: {
    index: "FAQ",
    title: "Avant le premier échange",
    lede: "Quatre questions qui reviennent. Le reste se règle pendant le cadrage.",
  },
  mentions: {
    index: "Légal",
    title: "Mentions légales",
    lede: "Qui édite ce site, et comment nous joindre.",
  },
  privacy: {
    index: "Légal",
    title: "Confidentialité",
    lede: "Ce que ce site fait de vos messages, et ce qu'il ne collecte pas.",
  },
} as const;

export const faq = [
  {
    index: "01",
    question: "Où travaillez-vous ?",
    answer: "À Dakar. Les échanges et une partie du travail se font aussi à distance.",
  },
  {
    index: "02",
    question: "Quels projets peut-on voir ?",
    answer: "TAGGAT MA, plateforme d'éducation, et QUZZ+, web et mobile, encore en développement.",
  },
  {
    index: "03",
    question: "Comment démarrer ?",
    answer: "Un message avec le besoin, le contexte et le délai. On revient avec un périmètre écrit.",
  },
  {
    index: "04",
    question: "La formation est-elle au programme ?",
    answer:
      "Oui. Pour les équipes qui utilisent le logiciel livré, et en développement web avec Code4All.",
  },
] as const;

export const mentions = [
  {
    label: "Éditeur",
    text: "KAHFI SN. Conception et développement de logiciels. Dakar, Sénégal.",
  },
  {
    label: "Contact",
    text: "kahficontact1010@gmail.com · +221 77 298 01 05",
  },
  {
    label: "Publication",
    text: "Abdou Aziz Diop.",
  },
  {
    label: "Hébergement",
    text: "La vitrine actuelle kahfisn.netlify.app est hébergée par Netlify. L'hébergeur de cette version sera confirmé à la mise en production.",
  },
] as const;

export const privacy = [
  {
    label: "Traceurs",
    text: "Ce site n'utilise pas de traceur publicitaire.",
  },
  {
    label: "Messages",
    text: "Un e-mail ou un message WhatsApp sert à vous répondre. Nous ne vendons pas ces échanges.",
  },
  {
    label: "Formulaire",
    text: "Aucun formulaire n'enregistre de données pour l'instant.",
  },
] as const;
