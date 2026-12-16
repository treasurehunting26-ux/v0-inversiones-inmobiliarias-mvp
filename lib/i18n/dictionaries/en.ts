import type { Dictionary } from "./es"

/** Website copy in English. Must mirror the keys of es.ts exactly. */
export const en: Dictionary = {
  meta: {
    title: "B&G Consulting — Luxury real estate investment",
    description:
      "Private access to high-value real estate in Spain, Latin America and Dubai. Every opportunity analysed one by one, with its own private dossier.",
    keywords:
      "B&G Consulting, luxury real estate investment, premium property, invest in property, international real estate opportunities, Marbella, Dubai",
    ogDescription:
      "An exclusive selection of high-value real estate in Spain, Latin America and Dubai, analysed with professional rigour.",
  },

  nav: {
    homeAria: "B&G Consulting — Home",
    howItWorks: "How it works",
    opportunities: "Opportunities",
    guides: "Guides",
    about: "About us",
    talkToAdvisor: "Speak with an advisor",
    language: "Language",
  },

  hero: {
    imageAlt: "Luxury villa with an infinity pool at sunset on the Costa del Sol",
    eyebrow: "Spain, Latin America and Dubai",
    title: "Exceptional real estate investments",
    body: "Villas, residences and high-value assets, selected and analysed one by one before they reach you. Private access and direct attention from start to finish.",
    primary: "View opportunities",
    secondary: "Speak with an advisor",
    titleLead: "Exceptional Real Estate",
    titleAccent: "Investments",
    videoLabel: "A walk through Villa Los Monteros, Marbella",
    scroll: "Discover",
  },

  home: {
    manifesto: {
      eyebrow: "How we work",
      text: "We don't publish endless catalogues. We study every asset one by one —location, title, potential and risk— and only present the ones that meet our standards.",
    },
    intro: {
      eyebrow: "Real estate investment advisory",
      titleLead: "Real estate investment",
      titleAccent: "with judgement",
      titleTail: "in Spain, Latin America and Dubai",
      body: [
        "We select villas, luxury residences, licensed land and commercial assets with verified potential. Every opportunity is analysed before it is published: location, title, price against comparables and risk.",
        "Each asset comes with its own private dossier and a dedicated advisor who looks after you directly, from the first enquiry to signing, with the discretion a transaction of this level requires.",
      ],
      pillars: [
        { title: "Curated selection", detail: "Few opportunities, studied one by one." },
        { title: "Title and risk review", detail: "Before publication, never after." },
        { title: "Private dossier", detail: "Every asset, with its own presentation." },
      ],
      cta: "View the catalogue",
    },
    featured: {
      eyebrow: "Featured opportunity",
      cta: "View dossier",
      investment: "Investment",
    },
    rail: {
      eyebrow: "Current selection",
      title: "Validated opportunities",
      viewAll: "View the full catalogue",
      prev: "Previous",
      next: "Next",
    },
    ticker: {
      label: "Now in portfolio",
    },
  },

  credibility: {
    eyebrow: "How we work",
    items: [
      {
        title: "Curated selection",
        detail: "We only publish assets that pass our prior review of location, title and potential.",
      },
      {
        title: "Three markets",
        detail: "Coverage across Spain, Latin America and Dubai, with local expertise in every transaction.",
      },
      {
        title: "Personal guidance",
        detail: "A dedicated advisor from your first enquiry through to completion.",
      },
    ],
  },

  markets: {
    eyebrow: "Our markets",
    title: "Three regions, one standard",
    intro:
      "We select assets in international markets with proven potential, balancing capital preservation with opportunities for growth.",
    explore: "Explore",
    imageAlt: "Real estate investment in {name}",
    items: [
      {
        name: "Europe",
        location: "Marbella and the Costa del Sol",
        description: "Villas and residences in one of Europe's most stable and sought-after markets.",
      },
      {
        name: "Latin America",
        location: "Caracas and Margarita",
        description: "High-growth opportunities in emerging luxury destinations.",
      },
      {
        name: "Dubai",
        location: "Palm Jumeirah, Downtown and Marina",
        description: "One of the world's most dynamic and international property markets.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "The process",
    title: "How we work with you",
    steps: [
      {
        title: "Tell us what you're looking for",
        description:
          "In two minutes you share your goal, the market you're interested in and your budget, or message us on WhatsApp. We reply to you personally.",
      },
      {
        title: "Receive a selection made for you",
        description:
          "We present only the assets that fit your profile, each with its private dossier: plans, specifications, figures and risks, all documented.",
      },
      {
        title: "We're with you until signing",
        description:
          "Viewings, negotiation, legal review and completion, coordinated with lawyers and notaries in the country of the transaction.",
      },
    ],
  },

  showcase: {
    imageAlt: "Interior lounge of a luxury villa with sea views",
    eyebrow: "Our philosophy",
    title: "Excellence lies in the details",
    body: "We don't publish endless catalogues. We select a small number of extraordinary assets and give each one the analysis it deserves: returns, location, growth potential and risk, documented with the rigour your wealth demands.",
    items: [
      { k: "Curated selection", v: "Only assets that meet our investment criteria." },
      { k: "International reach", v: "Opportunities in Spain, Latin America and Dubai." },
      { k: "Expert guidance", v: "A dedicated advisor at every step of the transaction." },
    ],
    cta: "Explore the selection",
  },

  features: {
    eyebrow: "Why choose us",
    title: "Professional judgement for decisions that matter",
    items: [
      {
        title: "Professional analysis of every asset",
        description:
          "Every property goes through manual validation before it is published. Estimated return, risk and horizon, rigorously documented.",
      },
      {
        title: "Personal advice",
        description:
          "We guide you, answer your questions and understand your profile, so we only present what fits your investment goals.",
      },
      {
        title: "Professional judgement in every decision",
        description:
          "Every transaction goes through a specialist. Our process is designed so that professional judgement prevails at every step.",
      },
      {
        title: "Complete transparency",
        description:
          "You know exactly which assets are available, who validated them and what the associated risks are. No small print.",
      },
      {
        title: "A selection tailored to you",
        description:
          "We match opportunities to your budget, goals and risk appetite. You don't receive the whole catalogue, only what makes sense for you.",
      },
      {
        title: "Support through to completion",
        description:
          "When the time is right, a specialist who knows your profile accompanies you personally throughout the transaction.",
      },
    ],
  },

  faq: {
    eyebrow: "Frequently asked questions",
    title: "What investors usually ask us",
    items: [
      {
        question: "How do you select opportunities?",
        answer:
          "Every asset goes through a prior review of location, land-registry status and growth potential. We only publish those that pass, so you receive a few well-studied options rather than an endless catalogue.",
      },
      {
        question: "Which markets do you work in?",
        answer:
          "Spain, Latin America and Dubai. Every transaction is assessed with local market data and completed with lawyers and notaries in that country.",
      },
      {
        question: "What return can I expect?",
        answer:
          "It depends on the asset, the market and the timeframe, so we don't quote generic figures. For each specific opportunity we share the assumptions behind the numbers and the associated risks, so you can review them with your own tax or financial advisor.",
      },
      {
        question: "What is the minimum investment?",
        answer:
          "It varies with each transaction and how it is structured. Tell us your horizon and investment capacity and we'll guide you towards what fits your profile.",
      },
      {
        question: "How does the process start?",
        answer:
          "With an initial, no-obligation conversation. Based on your goals, your advisor guides you through shortlisting, viewings and completing the purchase.",
      },
    ],
  },

  cta: {
    eyebrow: "Your next investment",
    title: "Let us show you what few get to see",
    body: "We present real opportunities, analysed one by one and matched to your profile. With complete discretion and no obligation.",
    primary: "Speak with an advisor",
    secondary: "View opportunities",
    footnote: "No sign-up, no obligation and complete confidentiality.",
  },

  footer: {
    tagline:
      "Exceptional real estate investments in Spain, Latin America and Dubai. Every opportunity analysed with professional rigour.",
    platform: "Platform",
    howItWorks: "How it works",
    opportunities: "Opportunities",
    guides: "Investment guides",
    talkToAdvisor: "Speak with an advisor",
    contact: "Contact",
    whatsapp: "WhatsApp",
    markets: "Markets",
    marketNames: ["Spain", "Latin America", "Dubai"],
    legal:
      "All investment involves risk. The information on this platform does not constitute financial advice or an offer to invest.",
  },

  opportunities: {
    metaTitle: "Real estate investment opportunities | Validated assets",
    metaDescription:
      "Explore real estate opportunities selected and analysed one by one across Spain, Latin America and Dubai.",
    eyebrow: "Assets verified one by one",
    title: "Investment opportunities, selected one by one",
    intro:
      "Every asset is reviewed and analysed before being published. Choose the one that fits your profile and go deeper with a dedicated advisor.",
    disclaimer:
      "The returns shown on each listing are estimates based on specific assumptions, not guaranteed results: a property's value can fluctuate and selling takes time. We recommend reviewing every transaction with your tax or financial advisor.",
    errorTitle: "We couldn't load the opportunities",
    errorBody:
      "We're experiencing technical difficulties. Please try again in a few minutes or speak directly with an advisor.",
    emptyTitle: "No opportunities published yet",
    emptyBody:
      "We're selecting the next assets. Share your profile and we'll let you know as soon as there are opportunities that suit you.",
    leaveProfile: "Share my profile",
    talkToAdvisor: "Speak with an advisor",
    validated: "Validated",
    investment: "Investment",
    horizon: "Horizon",
    viewOpportunity: "View opportunity",
    categoriesLabel: "Categories",
    all: "All",
    other: "Other opportunities",
    categories: {
      prime: {
        label: "Residential",
        title: "Residential",
        intro:
          "Very high-value villas and apartments in the best locations, ready to live in or for luxury rental.",
        metaTitle: "Luxury residential property for sale | Villas and apartments",
        metaDescription:
          "Luxury villas and apartments selected one by one in Marbella and other high-value markets, ready to live in or invest.",
        aboutTitle: "Investing in luxury residential property",
        about: [
          "The Residential category brings together high-value villas, penthouses and apartments in established locations such as the Golden Mile, Sierra Blanca and Los Monteros in Marbella. They are assets to live in, to use as a second home or for luxury rental, with steady international demand.",
          "Before publishing each property we review its land registry status, its price against comparable sales in the area and its condition. Every property has its own private dossier with plans, specifications and photography, and an advisor who supports the deal through to completion.",
        ],
      },
      value_add: {
        label: "Value-add opportunities",
        title: "Value-add opportunities",
        intro:
          "Properties to renovate or reposition, bought below market value. The value lies in the deal, not the photo.",
        metaTitle: "Properties to renovate | Value-add real estate investment",
        metaDescription:
          "Properties to renovate or reposition with upside potential, analysed one by one before being published.",
        aboutTitle: "What is a value-add opportunity",
        about: [
          "A value-add opportunity is a property bought below market value because it needs renovation, a change of use or repositioning. The return does not depend on the market rising but on the work done on the asset.",
          "Each listing shows the purchase price and estimated timeline. Together with the advisor, the investor reviews renovation costs, the permits required and the exit value, so the numbers are clear before any decision.",
        ],
      },
      development: {
        label: "Projects and development",
        title: "Projects and development",
        intro:
          "Land, permits and approved projects: boutique hotels, residential schemes and developments with a defined plan and timeline.",
        metaTitle: "Real estate projects and land | Development investment",
        metaDescription:
          "Approved projects, land and residential schemes for investors: boutique hotels and developments with a defined plan and timeline.",
        aboutTitle: "Investing in projects and land",
        about: [
          "This category covers land, permits and approved projects: boutique hotels, residential schemes and developments with a defined construction plan. It is the strategy with the greatest upside and also the longest timeline.",
          "For each project we verify the permit or approval, the status of the land and the expected schedule. The project description and technical documentation are shared with the investor in their private dossier.",
        ],
      },
      commercial: {
        label: "Commercial and industrial",
        title: "Commercial and industrial",
        intro:
          "Warehouses, logistics centres and retail units: productive assets built to generate income or for owner occupation.",
        metaTitle: "Commercial and industrial property for sale | Warehouses and logistics",
        metaDescription:
          "Industrial warehouses, logistics centres and retail units selected for investors and companies.",
        aboutTitle: "Commercial and industrial assets",
        about: [
          "Industrial warehouses, logistics centres, cold-storage facilities and retail units: productive assets that generate income from business tenants or serve a company's own operations.",
          "For these assets we analyse usable area, installations, zoning and permitted use, as well as the location relative to distribution routes. Each listing includes the main technical data and an advisor to answer questions about the deal.",
        ],
      },
    },
  },

  property: {
    notFoundTitle: "Opportunity unavailable",
    notFoundBody:
      "This opportunity doesn't exist or is no longer available. Explore our other validated assets or speak with an advisor.",
    viewOpportunities: "View opportunities",
    talkToAdvisor: "Speak with an advisor",
    back: "Back to the catalogue",
    validatedByTeam: "Analysed and validated asset",
    dossierOf: "{title} dossier",
    facts: {
      assetType: "Asset type",
      location: "Location",
      investmentRange: "Investment range",
      horizon: "Horizon",
    },
    ctaTitle: "Interested in this opportunity?",
    ctaBody:
      "Talk to us about this asset. We'll walk you through the details and answer your questions, with no obligation.",
    ctaButton: "Ask about this opportunity",
  },

  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Contact a B&G Consulting investment advisor directly. A direct line for investors looking for personal guidance.",
    eyebrow: "Speak to a person",
    title: "Speak directly with an advisor",
    intro:
      "If you prefer direct contact, leave your details and an advisor will review your request personally. If you prefer, message us on WhatsApp.",
    form: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "you@email.com",
      context: "Message",
      contextPlaceholder: "Tell us briefly what kind of investment interests you and your timeframe.",
      submit: "Request contact",
      submitting: "Sending…",
      consent:
        "By submitting this form you agree that an advisor may contact you. We never share your details with third parties.",
      genericError: "We couldn't send your request. Please try again.",
      fallbackBody: "We couldn't receive your request here. Send it on WhatsApp instead: it's already written with your details.",
      fallbackCta: "Send on WhatsApp",
      whatsappIntro: "Hello, I'd like to speak to a B&G Consulting advisor.",
      successTitle: "Thank you for your interest",
      successBody:
        "We've received your request. An advisor will review your message and get in touch with you personally. In the meantime, feel free to explore our opportunities.",
      viewOpportunities: "View opportunities",
      talkToAdvisor: "Speak with an advisor",
    },
  },

  guides: {
    metaTitle: "International real estate investment guides | Europe, LatAm and Dubai",
    metaDescription:
      "Practical, verifiable guides to real estate investment in Spain, Latin America and Dubai: locations, tax, market comparisons and frequently asked questions.",
    keywords:
      "real estate investment guides, international property investment, Marbella guide, Dubai guide, property market comparison",
    eyebrow: "Insights",
    title: "International real estate investment guides",
    intro:
      "Practical, verifiable analysis to invest wisely in Spain, Latin America and Dubai. No promised returns. No shortcuts. Just useful information to make better decisions.",
    all: "All",
    searchLabel: "Search guides",
    searchPlaceholder: "Search guides...",
    featured: "Featured",
    readingTime: "{time} read",
    readGuide: "Read guide →",
    noResults: "No guides match your search. Try another term or filter.",
    backToAll: "← All guides",
    updated: "Updated {date}",
    faqTitle: "Frequently asked questions",
    disclaimer:
      "This content is for information only and does not constitute financial, tax or legal advice. Every transaction should be assessed individually with professional advice.",
    ctaTitle: "Want to explore real opportunities with this approach?",
    ctaBody: "Talk to an advisor to see which validated assets fit your profile and investment goals.",
    ctaButton: "Speak with an advisor",
    notFound: "Guide not found",
    categories: {
      "zone-guide": "Location guide",
      "market-comparison": "Market comparison",
      analysis: "Analysis",
      faq: "FAQ",
    },
    regions: {
      europe: "Europe",
      latam: "Latin America",
      dubai: "Dubai",
      international: "International",
    },
  },

  assistantPage: {
    metaTitle: "Private real estate investment advisory | B&G Consulting",
    metaDescription:
      "Tell us what you are looking for in four steps and receive a private selection of properties. A B&G Consulting advisor contacts you personally by WhatsApp, phone or email.",
    back: "Back",
  },

  enquiry: {
    title: "Private advisory",
    intro: "Four questions and we'll prepare a selection tailored to you. A B&G Consulting advisor will contact you personally.",
    close: "Close",
    back: "Back",
    step: "Step {n} of 4",
    goalTitle: "What are you looking for?",
    goals: {
      home: "A home or second residence",
      income: "Investment for rental income",
      growth: "Capital growth",
      project: "Projects and land",
      commercial: "Commercial or industrial assets",
    },
    marketTitle: "Where?",
    markets: {
      marbella: "Marbella and the Costa del Sol",
      spain: "Elsewhere in Spain",
      latam: "Latin America",
      dubai: "Dubai",
      open: "Open to proposals",
    },
    budgetTitle: "What is your budget?",
    budgets: {
      lt1: "Up to €1M",
      "1to2": "€1M to €2M",
      "2to5": "€2M to €5M",
      gt5: "Over €5M",
      private: "I'd rather discuss it with the advisor",
    },
    contactTitle: "How would you like us to contact you?",
    channels: { whatsapp: "WhatsApp", call: "Phone call", email: "Email" },
    timeLabel: "Best time",
    times: { morning: "Morning", afternoon: "Afternoon", any: "Any time" },
    name: "Full name",
    email: "Email",
    phone: "Phone",
    phoneOptional: "Phone (optional)",
    consent: "I agree that B&G Consulting may use these details to contact me about this request.",
    submit: "Send request",
    sending: "Sending…",
    required: "Please enter your name, a valid email and, if you choose WhatsApp or a call, your phone number.",
    consentRequired: "We need your consent to be able to contact you.",
    error: "We couldn't send your request. Please try again or message us on WhatsApp.",
    fallbackBody: "We couldn't receive your request here. Send it on WhatsApp instead: it's already written with your details.",
    fallbackCta: "Send on WhatsApp",
    directTitle: "Would you rather talk now?",
    directWhatsapp: "Message us on WhatsApp",
    doneTitle: "Thank you, {name}.",
    doneBody: "An advisor will contact you {channel} {time}, with your request in front of them.",
    doneChannel: { whatsapp: "on WhatsApp", call: "by phone", email: "by email" },
    doneTime: { morning: "in the morning", afternoon: "in the afternoon", any: "as soon as possible" },
    selectionTitle: "Your private selection",
    selectionEmpty:
      "We don't currently have a published property that matches exactly what you're looking for. Your advisor will prepare tailored proposals.",
    view: "View listing",
    propertyNote: "About: {title}",
    whatsappIntro: "Hello, I'd like to speak to a B&G Consulting advisor.",
  },

  brigitte: {
    name: "Brigitte",
    role: "Investment advisor · B&G Consulting",
    aiNotice: "AI-powered digital advisor. An advisor reviews every case.",
    open: "Speak to an advisor",
    close: "Close",
    greeting:
      "Welcome to B&G Consulting. I'm Brigitte. Tell me what you're looking for, whether that's an area, a budget or a type of investment, and I'll put together a selection of opportunities. If you prefer, I can arrange a call with an advisor straight away.",
    propertyGreeting: "I see you're looking at “{title}”. What would you like to know about it?",
    startersLabel: "To get started",
    starters: [
      "I'm looking for a luxury home in Marbella",
      "I want to invest for rental income",
      "I'm interested in projects and land",
    ],
    placeholder: "Write your message…",
    send: "Send",
    typing: "Brigitte is typing",
    talkToPerson: "Book a call with an advisor",
    viewProperty: "View listing",
    handoffIntro:
      "With pleasure. Just leave your name and how you'd like us to reach you. The advisor will have our whole conversation in front of them.",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    phonePlaceholder: "Phone or WhatsApp (optional)",
    handoffSubmit: "Request a call",
    handoffSending: "Sending…",
    handoffRequired: "I need your name and email so the advisor can contact you.",
    handoffThanks:
      "Thank you, {name}. I've prepared a brief for the advisor, who will write to you at {email} very soon. In the meantime, I'm here if you'd like to see more options.",
    handoffError: "I couldn't send that. Shall we try again?",
    genericError:
      "Sorry, I'm having a technical issue. If you like, leave your details and an advisor will write to you directly.",
    disclaimer: "Brigitte uses AI and can make mistakes: your advisor confirms every detail.",
  },

  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Back to home",
  },
}
