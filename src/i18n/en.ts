import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  meta: {
    title: "KAHFI SN · Custom software in Dakar",
    description:
      "KAHFI SN designs and builds custom websites, mobile applications and software in Dakar, from first brief to launch.",
    slogan: "We turn your ideas into digital solutions.",
  },
  ui: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    contact: "Contact",
    navLabel: "Main navigation",
    footerNavLabel: "Sitemap",
    legalNavLabel: "Legal",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    language: "Language",
    notFoundTitle: "Page not found",
    notFoundLede: "The link is old, or the address was mistyped.",
    backHome: "Back to home",
    whatsappMessage: "Hello KAHFI SN, I would like to talk about a project.",
    talk: "Talk about this need",
    sector: "Sector",
    state: "Status",
    stack: "Stack",
    docs: "API documentation",
    read: "Read",
    included: "What is included",
  },
  nav: [
    { href: "/services", label: "Services" },
    { href: "/solutions", label: "Solutions" },
    { href: "/projets", label: "Projects" },
    { href: "/formation", label: "Training" },
    { href: "/a-propos", label: "About" },
    { href: "/faq", label: "FAQ" },
  ],
  legal: [
    { href: "/mentions-legales", label: "Legal notice" },
    { href: "/confidentialite", label: "Privacy" },
  ],
  home: {
    heroTitle: "We turn your ideas",
    heroAccent: "into digital solutions.",
    heroLede:
      "Websites, applications, and platforms. Designed and built in Dakar, from the first conversation to launch.",
    heroAlt: "Interfaces, phones, and circuits connected, in the KAHFI SN palette.",
    clientsLabel: "What we can show",
    showcases: [
      {
        slug: "sdmi",
        name: "SDMI",
        text: "An online catalogue of valves and industrial supplies, with stock in Dakar.",
        href: "https://sdmi-eta.vercel.app/en",
        logo: "/images/logo-2.svg",
        alt: "SDMI, Senegalese distributor of industrial supplies",
        plate: "teal",
        published: true,
        sector: "Industrial catalogue",
        body: "SDMI distributes valves and industrial supplies from Dakar. The site opens the catalogue: valves, piping, flanges, fire protection. You search by family, diameter, pressure, and material, then prepare a quote request.",
        points: [
          "Supply families, from valves to flanges",
          "Search by diameter, pressure, and material",
          "A quote request from the catalogue",
          "The site in French and in English",
        ],
      },
      {
        slug: "forum-des-territoires",
        name: "Forum des territoires",
        text: "The site of the 3rd edition, in Brussels, 9–12 June 2027.",
        href: "https://forumdesterritoires.com/",
        logo: "/images/Logo Forum 1.png",
        alt: "Forum des territoires",
        plate: "ink",
        published: true,
        sector: "Event",
        body: "The site presents the Forum des territoires, between Africa and Europe. The 2027 edition is in Brussels, from 9 to 12 June. It carries the programme, the four parts of the meeting, and registration.",
        points: [
          "Presentation of the 2027 edition",
          "Conferences, masterclasses, immersion, and the gala",
          "Registration from the site",
          "Pages in several languages",
        ],
      },
      {
        slug: "jang",
        name: "Jâng",
        text: "Learners and teachers meet, talk, then schedule a session, online or in person.",
        href: "",
        logo: "/images/LogoOfficiel.png",
        alt: "Jâng, learn. connect. grow.",
        plate: "field",
        published: false,
        sector: "Learning",
        body: "Jâng is a meeting place for learners and teachers. You choose a role when you register. You then look through profiles, you talk, and you schedule a session, online or in person. The fields stay open: studies, languages, sport, nature, making, and craft. The line of the project: learn. connect. grow.",
        points: [
          "Two roles at sign-up: learner or teacher",
          "Profiles to look through",
          "A conversation between the two",
          "A session scheduled online or in person",
        ],
      },
    ],
    featuresTitle: "Three ways in, one studio.",
    featuresLede: "The medium follows the need, not the other way around.",
    featureAction: "Request this service",
    featureSlugs: ["sites-web", "applications-mobiles", "logiciels-sur-mesure"],
    splitLabel: "The studio",
    splitTitle: "A Dakar team, from scoping to launch.",
    splitLede:
      "We write the need, we build the software, and we stay to help it evolve. Design, development, image, and production.",
    splitAction: "Meet the team",
    splitAlt: "KAHFI SN studio: a working screen, code, and a conversation around a table.",
    statsTitle: "Facts, not an invented dashboard.",
    stats: [
      { value: "2025", label: "Founded" },
      { value: "Dakar", label: "Studio" },
      { value: "2", label: "Projects shown" },
      { value: "8", label: "People" },
    ],
    buildLabel: "The build",
    buildTitle: "From the first screen to the live service.",
    buildLede:
      "Flows, data, APIs, and production. The scope is written before the code, and the documentation stays readable.",
    buildAction: "See the services",
    buildAlt: "A sequence of screens, data, and devices linked by a green line.",
    storiesLabel: "Live",
    storiesTitle: "Two shipped sites, and the handoff.",
    storiesLede: "SDMI and Forum des territoires are open. Training happens online.",
    storyAction: "Open the site",
    ctaTitle: "Tell us what you need to make work.",
    ctaLede: "One message is enough: the need, the context, the deadline.",
  },
  services: {
    "sites-web": {
      title: "Websites",
      summary: "Marketing and content sites that read well on a phone and are simple to update.",
      body: "We write the structure and the role of each page first, then the screens, then the integration. The site has to read on a phone without pinching. Copy stays editable: a corrected sentence should not wait for a developer.",
      imageAlt: "Screens, a tablet, and phones connected, with green interfaces.",
      points: [
        "Structure and pages set before integration",
        "Comfortable reading on a phone",
        "Copy you can change without going back into the code",
        "Launch, then a handoff",
      ],
    },
    "applications-web": {
      title: "Web applications",
      summary: "Tools in the browser: tracking, records, dashboards.",
      body: "A web application is for doing the work, not only for presenting it. We start from what people do in a day: open a record, follow a step, find a piece of information. Accounts and permissions follow the real roles.",
      imageAlt: "A person at a laptop, with dashboards and phones projected above the desk.",
      points: [
        "Accounts and permissions by role",
        "Screens shaped around the day's tasks",
        "Data kept in one place, rather than scattered files",
        "A path tried with the people who use it",
      ],
    },
    "applications-mobiles": {
      title: "Mobile applications",
      summary: "iOS and Android, when the phone is the right medium.",
      body: "We choose the phone when the work happens outside, on the move, or away from a computer. Notifications and offline use are included only when they help. If a website is enough, we say so before starting the app.",
      imageAlt: "Phones, a tablet, and screens connected to a data cloud.",
      points: [
        "iOS and Android, when the phone is the right medium",
        "Field use, including offline when it is needed",
        "Notifications only when they help",
        "A website instead of an app, when that is the better fit",
      ],
    },
    "logiciels-sur-mesure": {
      title: "Custom software",
      summary: "The program that does not exist in a catalogue.",
      body: "When no product on the market carries your rules, we write the software. The scope is set before the code: what comes in, what goes out, and what is out of scope. The business rules live in the program, and the documentation stays readable for what comes next.",
      imageAlt: "Stacked layers of screens, circuits, and data.",
      points: [
        "The need written before the code",
        "Business rules inside the program",
        "Screens and data shaped around how you work",
        "Documentation so the software can evolve",
      ],
    },
    "e-commerce": {
      title: "E-commerce",
      summary: "Selling online: catalogue, order, payment, tracking.",
      body: "An online shop is a clear catalogue, a product page, a basket, and an order you can follow. We connect the payments you already have. The checkout stays short, especially on a phone.",
      imageAlt: "KAHFI SN posters for an online shop: catalogue, orders, payment, and delivery.",
      points: [
        "Catalogue and product pages",
        "Basket and order",
        "Payment with the methods you already have",
        "Tracking, and a checkout that reads well on a phone",
      ],
    },
    digitalisation: {
      title: "Digitisation",
      summary: "Replacing paper, chat threads, and scattered files.",
      body: "We start from the current flow: who enters, who approves, and where the information gets lost. Then we replace it with a screen and one place for the records. The team that did the work on paper is the team that checks the new tool.",
      imageAlt: "A sequence of screens, documents, and servers linked by a green line.",
      points: [
        "The current flow described before it is replaced",
        "Paper and chat threads gathered into one screen",
        "One place for the information",
        "A handoff with the teams involved",
      ],
    },
    "intelligence-artificielle": {
      title: "Artificial intelligence",
      summary: "A precise use, connected to your data, with a person still in charge.",
      body: "We do not drop in a general assistant. We pick one gesture: summarise, classify, or draft an answer from your documents. A person keeps the decision. We look at the time actually saved before widening the scope.",
      imageAlt: "A network of nodes, servers, and lines of code, in green on a dark ground.",
      points: [
        "One precise use, not a catch-all tool",
        "Connected to your documents or your data",
        "A person keeps the decision",
        "Time saved observed before the scope grows",
      ],
    },
    automatisation: {
      title: "Automation",
      summary: "Chaining repetitive tasks between the tools you already use.",
      body: "We look for the gestures someone repeats every day between two tools. A trigger starts an action, and a trace remains when the chain fails. Nothing goes live until the failure case is planned.",
      imageAlt: "A sequence of screens, data, and devices linked by a green line.",
      points: [
        "Repetitive tasks identified",
        "A trigger and an action between your tools",
        "A trace when the chain fails",
        "The failure case planned before it goes live",
      ],
    },
    "api-integrations": {
      title: "APIs and integrations",
      summary: "Making one piece of software talk to another, with readable documentation.",
      body: "Two programs that cannot talk force people to copy. We write a contract: what comes in, what goes out, and explicit errors. Access is limited to what is needed, and the documentation has to be readable by someone else.",
      imageAlt: "A circuit block in the centre, with documents and dashboards linked by bright lines.",
      points: [
        "A clear contract: what comes in, what goes out",
        "Explicit errors",
        "Access limited to what is needed",
        "Documentation another developer can read",
      ],
    },
    "cloud-devops": {
      title: "Cloud and DevOps",
      summary: "Shipping, watching, and updating without improvising.",
      body: "Going live does not stop at the first deployment. We separate the trial environment from the one that serves users, we plan backups, and we write how to restart the service. Updates follow the same path, without improvising.",
      imageAlt: "KAHFI SN posters about maintenance, hosting, and watching a service.",
      points: [
        "Separate environments for trying and for serving",
        "Backups",
        "A deployment you can repeat",
        "A note that says how to restart the service",
      ],
    },
    formation: {
      title: "Training",
      summary: "48 h included for company, small-business, and NGO clients, to use the delivered solution. Code4ALL for the learner.",
      body: "For a company, a small business, or an NGO that ordered a solution: 48 hours of included sessions after delivery, to learn how to use it. For the learner: Code4ALL, Academy KahfiSN, on digital work, especially web, mobile, cloud, and cybersecurity, and on using artificial intelligence.",
      imageAlt: "A workshop: one person presenting a diagram to a team around a table.",
      points: [
        "48 h included for company, small-business, and NGO clients",
        "Learning to use the solution",
        "Code4ALL, Academy KahfiSN, for the learner",
        "All of it happens online",
        "Enough to carry the everyday gestures without us",
      ],
    },
    conseil: {
      title: "Advice",
      summary: "Framing a technical decision before development starts.",
      body: "Before writing code, we read what already exists and set out the options. Each option carries a complexity, a timeline, and an order. The result is a decision you can follow, not a pile of vague recommendations.",
      imageAlt: "A team around a table, facing a screen of layouts and charts.",
      points: [
        "A reading of what already exists",
        "Options compared, with their complexity",
        "An order in which to handle them",
        "Enough to decide before any code is written",
      ],
    },
  },
  projects: {
    sdmi: { status: "Live" },
    "forum-des-territoires": { status: "Live" },
    jang: { status: "In progress" },
  },
  team: {
    ad: { role: "Director and technical lead, full-stack web and mobile." },
    kn: { role: "Product designer, UI/UX." },
    bn: { role: "UI/UX." },
    mn: { role: "Full-stack developer, IoT, DevOps, and cloud." },
    aw: { role: "Front-end developer, web solutions integrator." },
    fd: { role: "Network and telecommunications engineer, DevOps, cloud, DevSecOps, and cybersecurity." },
    an: { role: "Community manager and account manager." },
    kt: { role: "Web developer, product owner." },
  },
  training: {
    line: "We do not train you",
    lineRest: "to do what an AI can do, and do better than you.",
    online: "Online",
    offersTitle: "Not the same audience.",
    offersLede:
      "Companies, small businesses, and NGO clients get 48 hours of sessions, included, after delivery, to use the solution. For the learner, Code4ALL is Academy KahfiSN.",
    see: "See this training",
    methodTitle: "How Code4ALL goes.",
    methodLede: "Five steps, online. The level is what the person can show, not a title.",
    steps: [
      {
        title: "The level",
        text: "Beginner, junior, or mid. We start from what the person can already do in front of a screen.",
      },
      {
        title: "The gesture",
        text: "We write one skill, not a course catalogue. A gesture you can show at the end.",
      },
      {
        title: "The online session",
        text: "Web, mobile, cloud, cybersecurity, or another branch of digital work. The assistant is there. The work is to use it, then correct it.",
      },
      {
        title: "The assistant, open",
        text: "It proposes. You read, you correct, you refuse. We do not teach you to redo what it already does better.",
      },
      {
        title: "The proof",
        text: "The person explains the choice, then changes the work when the request changes.",
      },
    ],
    client: {
      kicker: "Companies, small businesses, and NGOs",
      title: "After delivery",
      mark: "48 h",
      markLabel: "included",
      summary:
        "Included for companies, small businesses, and NGOs that ordered a solution. After delivery, we teach them how to use it.",
      body: "This is not a programming course. It is included for companies, small businesses, and NGOs that ordered a solution from KAHFI SN. When the solution is delivered, 48 hours of sessions are there so the people who use it know how.",
      points: [
        "Included for company, small-business, and NGO clients",
        "48 hours of sessions, included",
        "Learning to use the solution, not to rewrite it",
        "Online",
      ],
      steps: [
        {
          title: "Delivery",
          text: "The solution is live. Training starts on that tool, not on a separate exercise.",
        },
        {
          title: "48 hours",
          text: "The sessions are included. They are part of the delivery.",
        },
        {
          title: "Everyday gestures",
          text: "Screens, permissions, data entry, what the team actually does each day.",
        },
        {
          title: "After that",
          text: "Everyday use continues without us. A new build is a separate request.",
        },
      ],
    },
    code4all: {
      kicker: "Learner",
      title: "Code4ALL",
      mark: "Academy KahfiSN",
      markLabel: "online",
      summary:
        "For the learner who wants to train in digital work: every branch, especially web, mobile, cloud, and cybersecurity, and how to use artificial intelligence.",
      body: "Code4ALL is not the client training. It is Academy KahfiSN, a program for the learner, entirely online. It covers digital work, with an emphasis on web and mobile development, cloud, and cybersecurity. Artificial intelligence is a tool there: you learn to use it, not to redo what it already does better.",
      branches: [
        "Web and mobile development",
        "Cloud",
        "Cybersecurity",
        "The other branches of digital work",
        "Using artificial intelligence",
      ],
      points: ["For the learner", "Academy KahfiSN", "Every branch of digital work", "Online"],
      languagesLabel: "Languages most in demand at companies",
      frameworksLabel: "Frameworks most used",
      devopsLabel: "DevOps tools",
    },
    levelsTitle: "What you need to be able to hold in 2027.",
    levelsLede:
      "A model already writes the page, the function, and the test that passes. At these three levels, the work is somewhere else.",
    alreadyLabel: "What AI already does",
    skillsLabel: "What you need to be able to hold",
    proofLabel: "At the end of the session",
    open: "See this level",
    ask: "Tell us what you can already do.",
    askLede: "The level, an example of something you have held, and what you want to be able to do next.",
    levels: {
      debutant: {
        title: "Beginner",
        audience: "You are starting. You have not yet held a program from one end to the other.",
        summary: "Read, compare, refuse. Syntax comes later, and the assistant already writes it.",
        already:
          "A model writes a page, completes a function, and explains a syntax. Going faster than it at those gestures is not the point.",
        skills: [
          {
            title: "Read",
            text: "Say what a program does, without rewriting it from memory.",
          },
          {
            title: "State the request",
            text: "A clear sentence before you ask the assistant. A vague sentence gets a vague answer.",
          },
          {
            title: "Compare",
            text: "The page on screen against the sentence. What is missing, what is extra.",
          },
          {
            title: "Refuse",
            text: "The first answer is not right just because it arrived quickly.",
          },
          {
            title: "Keep the trace",
            text: "See what changed from one version to the next, and be able to go back.",
          },
        ],
        proof:
          "You open a page the assistant proposed, you show what does not match the request, and you correct it.",
      },
      junior: {
        title: "Junior",
        audience: "You can already hold a small feature, with help.",
        summary: "Ship a sound slice, with the case that breaks and the error planned.",
        already:
          "A model produces a form, a call, and a test that passes. In 2027, the work is to see what that code does not cover.",
        skills: [
          {
            title: "Cut",
            text: "A request becomes a slice you can ship, not a whole product at once.",
          },
          {
            title: "Read a diff",
            text: "Name what can break, before saying it is ready.",
          },
          {
            title: "The case that fails",
            text: "Write it before the case that passes. A green test does not prove the need is held.",
          },
          {
            title: "The error",
            text: "A call that fails needs a path: a message, a stop, a trace.",
          },
          {
            title: "The data",
            text: "Where it lives, and who is allowed to see it.",
          },
        ],
        proof: "You ship a slice. You show the change, the case that fails, and the path when the call fails.",
      },
      mid: {
        title: "Mid",
        audience: "You hold a feature from end to end, and you are starting to decide.",
        summary: "Set the boundary, say no, and know how to bring the service back.",
        already:
          "A model proposes an architecture, a lot of code, and a reassuring summary. It does not carry the decision, or what goes to production.",
        skills: [
          {
            title: "The boundary",
            text: "What goes into the program, and what stays out. Write it before adding a screen.",
          },
          {
            title: "The review",
            text: "Say no to a colleague's code, or to a model's, and say why.",
          },
          {
            title: "Not building",
            text: "Choose what you will not do, when one request would make two products.",
          },
          {
            title: "Going live",
            text: "Deploy, see whether the service answers, and know how to restart it.",
          },
          {
            title: "What does not leave",
            text: "Secrets and people's data do not go into a model.",
          },
          {
            title: "Make them explain",
            text: "A beginner has understood when they rephrase it. Handing them the answer does not count.",
          },
        ],
        proof:
          "You explain what stays outside the program, you refuse a change, and you say how to restart the service.",
      },
    },
  },
  pages: {
    services: {
      index: "Services",
      title: "What we build",
      lede: "Twelve ways to step in. We only use the ones that match the need.",
    },
    solutions: {
      index: "Solutions",
      title: "Two fields, already live.",
      lede: "The SDMI catalogue, in Dakar. The Forum des territoires site, for the 2027 edition.",
    },
    projects: {
      index: "Projects",
      title: "Three projects, one still in progress",
      lede: "SDMI and Forum des territoires are live. Jâng, where learners and teachers meet, is in progress.",
    },
    formation: {
      index: "Training",
      title: "For clients, and for the learner.",
      lede: "48 hours included for company, small-business, and NGO clients, after delivery. Code4ALL, Academy KahfiSN, for the learner.",
    },
    about: {
      index: "About",
      title: "A team in Dakar",
      lede: "KAHFI SN designs and builds custom software, then stays for launch and what comes after.",
      body: "We write the need, we build the software, and we stay to help it evolve. Design, development, image, and production sit in the same studio.",
      remote: "Conversations and part of the work also happen remotely.",
      crafts: [
        { title: "Design", text: "The need is written before the code." },
        { title: "Development", text: "Websites, applications, and platforms." },
        { title: "Image", text: "Graphic design and video." },
        { title: "Production", text: "Launch, and what comes after." },
      ],
    },
    contact: {
      index: "Contact",
      title: "Write to KAHFI SN",
      lede: "Describe the need, the context, and the deadline. The message leaves by email or on WhatsApp.",
      form: {
        name: "Name",
        email: "Email",
        need: "The need",
        context: "The context",
        deadline: "The deadline",
        namePlaceholder: "Your name",
        emailPlaceholder: "you@example.com",
        needPlaceholder: "What you need to make work",
        contextPlaceholder: "The team, what already exists, the setting",
        deadlinePlaceholder: "A date, or a season",
        sendMail: "Send by email",
        sendWhatsapp: "Send on WhatsApp",
        note: "Nothing is stored here. The button opens your mail app, or WhatsApp, with the text already written.",
        missing: "Add your name, email, and the need.",
        invalidEmail: "This email is not valid.",
        openedMail: "Your mail app opens with the message.",
        openedWhatsapp: "WhatsApp opens with the message.",
      },
    },
    faq: {
      index: "FAQ",
      title: "Before the first conversation",
      lede: "The questions that come back. The detail is settled while we scope the work.",
    },
    mentions: {
      index: "Legal",
      title: "Legal notice",
      lede: "The publisher, the publication director, the host, and what belongs to this site.",
    },
    privacy: {
      index: "Legal",
      title: "Privacy",
      lede: "Which data passes through this site, why, and how to have it corrected.",
    },
    teamTitle: "Team",
    teamLede: "Design, development, image, and production.",
  },
  faq: [
    {
      label: "The studio",
      items: [
        {
          index: "01",
          question: "Where do you work?",
          answer: "In Dakar, Senegal. Conversations and part of the work also happen remotely.",
        },
        {
          index: "02",
          question: "Since when has KAHFI SN existed?",
          answer: "Since 2025. The studio is in Dakar.",
        },
        {
          index: "03",
          question: "Who does the work?",
          answer:
            "Eight people: technical direction, design, web and mobile development, DevOps, cloud, cybersecurity, and community management. Names and roles are on the About page.",
        },
      ],
    },
    {
      label: "The work",
      items: [
        {
          index: "04",
          question: "What do you build?",
          answer:
            "Websites, web and mobile applications, custom software, e-commerce, digitalisation, artificial intelligence, automation, APIs, and cloud. Twelve services are described. We only use the ones that match the need.",
        },
        {
          index: "05",
          question: "How do we start?",
          answer:
            "One message is enough: the need, the context, the deadline. We come back with a written scope. The code comes after.",
        },
        {
          index: "06",
          question: "Do you publish prices?",
          answer:
            "No. There is no price list on this site. The price follows the scope, and the scope is written before the code.",
        },
        {
          index: "07",
          question: "What happens after delivery?",
          answer:
            "We stay for launch and what comes after. Companies, small businesses, and NGO clients get 48 hours of sessions, included and online, to learn how to use the solution. A new development is a separate request.",
        },
        {
          index: "08",
          question: "How do you work with artificial intelligence?",
          answer:
            "On a project, we pick one precise task, connected to your documents or your data. A person keeps the decision. We do not drop in a general assistant.",
        },
      ],
    },
    {
      label: "The projects",
      items: [
        {
          index: "09",
          question: "Which projects can we see?",
          answer:
            "Two are already live. SDMI: a catalogue of valves and industrial supplies, with stock in Dakar. Forum des territoires: the site of the 3rd edition, in Brussels, 9–12 June 2027. Jâng is in progress: learners and teachers meet, talk, then schedule a session, online or in person.",
        },
      ],
    },
    {
      label: "Training",
      items: [
        {
          index: "10",
          question: "What training do you offer?",
          answer:
            "After a delivery, 48 hours of sessions are included for companies, small businesses, and NGO clients, to use the solution. For the learner, Code4ALL is Academy KahfiSN.",
        },
        {
          index: "11",
          question: "Who is Code4ALL for?",
          answer:
            "The learner who wants to train in digital work: web, mobile, cloud, cybersecurity, and the use of artificial intelligence. The levels are beginner, junior, and mid. We do not train you to redo what an AI already does better.",
        },
      ],
    },
    {
      label: "Contact",
      items: [
        {
          index: "12",
          question: "How do we write to you?",
          answer:
            "By email, contact@kahfisn.net, or on WhatsApp, +221 77 298 01 05. This site is in French and in English.",
        },
        {
          index: "13",
          question: "What happens to the messages?",
          answer:
            "They are used to reply to you. We do not sell them. The form stores nothing on this site: it opens email or WhatsApp. No advertising trackers.",
        },
      ],
    },
  ],
  mentions: [
    {
      label: "Publisher",
      paragraphs: [
        "KAHFI SN designs and builds websites, applications, and platforms in Dakar, Senegal.",
        "The address published on this site is Dakar, Senegal. Email: contact@kahfisn.net. Phone and WhatsApp: +221 77 298 01 05.",
      ],
    },
    {
      label: "Publication director",
      paragraphs: ["Abdou Aziz Diop, director of KAHFI SN."],
    },
    {
      label: "Hosting",
      paragraphs: [
        "The public site https://www.kahfisn.net is hosted by Vercel, Inc. The pages are served from that address.",
      ],
    },
    {
      label: "Ownership",
      paragraphs: [
        "The text, the KAHFI SN logo, and the images on this site belong to KAHFI SN, unless stated otherwise.",
        "The project sites mentioned here, including SDMI and Forum des territoires, stay published by their own teams. A link to those sites does not transfer their content to KAHFI SN.",
      ],
    },
    {
      label: "Links",
      paragraphs: [
        "WhatsApp, email, and LinkedIn are outside services. Opening them leaves this site. Their terms belong to them.",
      ],
    },
  ],
  privacy: [
    {
      label: "Controller",
      paragraphs: [
        "KAHFI SN, in Dakar, Senegal, is responsible for the data processed in order to reply to messages.",
        "For a question about this data: contact@kahfisn.net.",
      ],
    },
    {
      label: "Framework",
      paragraphs: [
        "Processing follows Senegalese law n° 2008-12 of 25 January 2008 on the protection of personal data.",
        "The supervisory authority is the Commission de Protection des Données Personnelles (CDP), https://www.cdp.sn.",
      ],
    },
    {
      label: "Form",
      paragraphs: [
        "The contact form stores nothing on this site. The button opens email or WhatsApp, with the name, email, need, context, and deadline already written.",
        "Once the message is sent, KAHFI SN receives it in order to reply. This information is not sold and is not used for advertising.",
      ],
    },
    {
      label: "Other messages",
      paragraphs: [
        "An email, a WhatsApp message, or a LinkedIn message sent to KAHFI SN is used for the same purpose: to reply, then to follow the request if there is a file.",
      ],
    },
    {
      label: "What is not done",
      paragraphs: [
        "This site does not create an account. It does not send a newsletter. It does not set advertising trackers. It does not sell data.",
      ],
    },
    {
      label: "Host logs",
      paragraphs: [
        "Vercel may keep technical connection data needed to serve the pages: IP address, browser type, and time of the visit.",
        "KAHFI SN does not use those logs for advertising. Vercel's policy is published at https://vercel.com/legal/privacy-policy.",
      ],
    },
    {
      label: "Typefaces",
      paragraphs: [
        "The typefaces are served with the site. The browser does not load them from an advertising service.",
      ],
    },
    {
      label: "How long",
      paragraphs: [
        "A message is kept for as long as it takes to reply. If it opens a file, it is kept for the life of that file.",
      ],
    },
    {
      label: "Rights",
      paragraphs: [
        "You can ask for access to the data, for a correction, or to object to its use, by writing to contact@kahfisn.net.",
        "You can also refer the matter to the Commission de Protection des Données Personnelles.",
      ],
    },
  ],
};
