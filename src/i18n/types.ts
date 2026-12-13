import type { ProjectSlug, ServiceSlug, TeamId, TrainingSlug } from "@/content/catalog";

export type CopyBlock = {
  title: string;
  summary: string;
  body: string;
};

export type ServiceCopy = CopyBlock & {
  points: string[];
  imageAlt: string;
};

export type TrainingLevelCopy = {
  title: string;
  audience: string;
  summary: string;
  already: string;
  skills: { title: string; text: string }[];
  proof: string;
};

export type PageCopy = {
  index: string;
  title: string;
  lede: string;
};

export type Dictionary = {
  meta: { title: string; description: string; slogan: string };
  ui: {
    skip: string;
    menu: string;
    close: string;
    contact: string;
    navLabel: string;
    footerNavLabel: string;
    legalNavLabel: string;
    whatsapp: string;
    email: string;
    address: string;
    language: string;
    notFoundTitle: string;
    notFoundLede: string;
    backHome: string;
    whatsappMessage: string;
    talk: string;
    sector: string;
    state: string;
    stack: string;
    docs: string;
    read: string;
    included: string;
  };
  nav: { href: string; label: string }[];
  legal: { href: string; label: string }[];
  home: {
    heroTitle: string;
    heroAccent: string;
    heroLede: string;
    heroAlt: string;
    clientsLabel: string;
    showcases: {
      slug: ProjectSlug;
      name: string;
      text: string;
      href: string;
      logo: string;
      alt: string;
      plate: "teal" | "ink" | "field";
      published: boolean;
      sector: string;
      body: string;
      points: string[];
    }[];
    featuresTitle: string;
    featuresLede: string;
    featureAction: string;
    featureSlugs: ServiceSlug[];
    splitLabel: string;
    splitTitle: string;
    splitLede: string;
    splitAction: string;
    splitAlt: string;
    statsTitle: string;
    stats: { value: string; label: string }[];
    buildLabel: string;
    buildTitle: string;
    buildLede: string;
    buildAction: string;
    buildAlt: string;
    storiesLabel: string;
    storiesTitle: string;
    storiesLede: string;
    storyAction: string;
    ctaTitle: string;
    ctaLede: string;
  };
  services: Record<ServiceSlug, ServiceCopy>;
  training: {
    line: string;
    lineRest: string;
    online: string;
    offersTitle: string;
    offersLede: string;
    see: string;
    methodTitle: string;
    methodLede: string;
    steps: { title: string; text: string }[];
    client: {
      kicker: string;
      title: string;
      mark: string;
      markLabel: string;
      summary: string;
      body: string;
      points: string[];
      steps: { title: string; text: string }[];
    };
    code4all: {
      kicker: string;
      title: string;
      mark: string;
      markLabel: string;
      summary: string;
      body: string;
      branches: string[];
      points: string[];
      languagesLabel: string;
      frameworksLabel: string;
      devopsLabel: string;
    };
    levelsTitle: string;
    levelsLede: string;
    alreadyLabel: string;
    skillsLabel: string;
    proofLabel: string;
    open: string;
    ask: string;
    askLede: string;
    levels: Record<TrainingSlug, TrainingLevelCopy>;
  };
  projects: Record<ProjectSlug, { status: string }>;
  team: Record<TeamId, { role: string }>;
  pages: {
    services: PageCopy;
    solutions: PageCopy;
    projects: PageCopy;
    formation: PageCopy;
    about: PageCopy & {
      body: string;
      remote: string;
      crafts: { title: string; text: string }[];
    };
    contact: PageCopy & {
      form: {
        name: string;
        email: string;
        need: string;
        context: string;
        deadline: string;
        namePlaceholder: string;
        emailPlaceholder: string;
        needPlaceholder: string;
        contextPlaceholder: string;
        deadlinePlaceholder: string;
        sendMail: string;
        sendWhatsapp: string;
        note: string;
        missing: string;
        invalidEmail: string;
        openedMail: string;
        openedWhatsapp: string;
      };
    };
    faq: PageCopy;
    mentions: PageCopy;
    privacy: PageCopy;
    teamTitle: string;
    teamLede: string;
  };
  faq: {
    label: string;
    items: { index: string; question: string; answer: string }[];
  }[];
  mentions: { label: string; paragraphs: string[] }[];
  privacy: { label: string; paragraphs: string[] }[];
};
