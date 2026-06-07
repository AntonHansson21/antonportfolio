export type Metric = {
  value: string;
  label: string;
};

export type WorkEntry = {
  slug: string;
  company: string;
  logo?: string; // path relative to /public
  role: string;
  years: string;
  accentColor: string;
  tags: string[];
  description: string;
  overview: string;
  challenge?: string;
  approach?: string;
  highlights: string[];
  metrics?: Metric[];
  url?: string;
};

export const workEntries: WorkEntry[] = [
  {
    slug: "regmyr",
    logo: "/logos/regmyr.svg",
    company: "Regmyr",
    role: "UX Designer & Frontend Developer",
    years: "2026",
    accentColor: "#1A3A4A",
    tags: ["Small Business", "UX Design", "Frontend", "Service Industry"],
    description:
      "Skåne-based electrical contractor. I designed and built their new website, giving a trusted local trade business a digital presence that actually generates leads.",
    overview:
      "Regmyr is an electrical contractor based in Skåne, doing installations and service work for both residential and commercial clients. Like many skilled-trade businesses, they were great at the work but had a website that didn't reflect it. Outdated design, no clear service overview, and no easy way for a potential customer to get in touch. I handled the full process: UX, visual design, and frontend build.",
    challenge:
      "The site wasn't bringing in work. Most new customers came through word of mouth, which is fine until you want to grow. The existing page had no clear structure. Visitors couldn't quickly tell what services were offered, what area Regmyr covered, or how to make contact. The call to action was a generic email address buried at the bottom. On mobile, the site was nearly unusable.",
    approach:
      "I mapped out the core jobs a prospective customer needs to do when landing on a trades website: verify they cover my area, confirm they do the type of work I need, and make it easy to contact. I restructured the site around those three things. Services were broken into clear categories with short, plain-language descriptions. A prominent contact form with a fast-response promise replaced the email address. The visual design was kept clean and trustworthy, professional without being corporate. Built and shipped in code, mobile-first.",
    highlights: [
      "Designed and built the full website from scratch: UX, visual design, and frontend",
      "Restructured content around how customers actually evaluate a trades company",
      "Replaced a buried email address with a prominent, low-friction contact form",
      "Mobile-first build, since the majority of local search traffic comes from phones",
      "Delivered a site the client could be proud to send customers to",
    ],
    metrics: [
      { value: "0-1", label: "Full site design and build" },
      { value: "Mobile", label: "First approach throughout" },
      { value: "1", label: "Designer and developer" },
    ],
  },
  {
    slug: "unisport",
    logo: "/logos/unisport.svg",
    company: "Unisport",
    role: "Digital Experience Manager, UX & Product Design",
    years: "2024 - Present",
    accentColor: "#1E4D2B",
    tags: ["Ecommerce", "UX Design", "Product", "Retail Media"],
    description:
      "Football-only ecommerce. I work across storefront UX, product decisions, retail media partnerships, and internal tooling. Cross-functional work with developers, translators, and brand partners like Puma and Adidas.",
    overview:
      "Unisport is Europe's largest football-only online retailer. As Digital Experience Manager I own the full UX loop, from discovery and wireframing through to QA and post-launch analysis, across the storefront, product pages, checkout, and internal tooling. I sit at the intersection of brand, engineering, and commercial, and my work directly influences conversion, retention, and retail media revenue.",
    challenge:
      "The storefront had accumulated years of incremental changes without a coherent design language. Product pages were cluttered, campaign placements were inconsistent, and internal processes for localisation and translation were entirely manual, slowing down global launches and introducing errors.",
    approach:
      "I started with a full audit of the PDP, mapping every element to its conversion impact using session recordings and heatmaps. I then rebuilt the page in modular components: USP strip, cross-sell widget, shirt-type selector, and aligned each with the brand guidelines. Alongside this I scoped and rolled out a translation tool that connects directly to our CMS, cutting localisation lead time by roughly 60%.",
    highlights: [
      "Redesigned the PDP including USP components, cross-sell widgets, and shirt type selectors",
      "Ran the Puma Dreamrush retail media campaign that achieved ~5x ROAS",
      "Rolled out a translation tool across agencies, cutting localisation lead time by ~60%",
      "Established a component library shared across storefront and email templates",
    ],
    metrics: [
      { value: "5x", label: "ROAS on Puma Dreamrush campaign" },
      { value: "~60%", label: "Reduction in localisation lead time" },
      { value: "3", label: "New PDP modules shipped in Q1" },
      { value: "12", label: "Language markets supported" },
    ],
    url: "https://unisport.com",
  },
  {
    slug: "kastfast",
    logo: "/logos/kastfast.svg",
    company: "Kastfast",
    role: "UX Designer & Frontend Developer",
    years: "2024",
    accentColor: "#8B4A2B",
    tags: ["Proptech", "UX Design", "Frontend", "Rental"],
    description:
      "Skåne-based property rental company. I redesigned and built their tenant-facing website, making it easier to browse available apartments, understand what's included, and submit an application.",
    overview:
      "Kastfast rents out residential apartments across Skåne. Their existing web presence had grown organically over the years. Pages were inconsistent, vacancy listings were hard to navigate, and the application process required tenants to call or email. I was brought in to redesign the site from the ground up and build it out, taking the work from initial sketches all the way through to a live, coded product.",
    challenge:
      "The biggest friction point was the rental listing experience. Available apartments were presented as a flat list with minimal information, no floor plans, unclear availability status, and no way to filter by area or size. Prospective tenants either called the office for basic details or gave up. The office was spending a significant portion of their week fielding questions that a well-designed listing page could have answered.",
    approach:
      "I started by talking to the Kastfast team about the most common questions they received by phone. That became the content checklist for each listing. I restructured the information hierarchy so that size, location, rent, and availability were immediately visible, with floor plans and additional details one tap deeper. The application flow was rebuilt as a short web form with clear status feedback, replacing the email back-and-forth entirely. I designed in Figma, then built the site in code, giving the team full control to update listings without a developer.",
    highlights: [
      "Redesigned and built the full tenant-facing website from concept to live code",
      "Restructured apartment listings around the questions tenants actually ask",
      "Replaced email-based applications with an inline web form and auto-confirmation",
      "Reduced inbound phone enquiries about available apartments significantly",
      "Designed in Figma and implemented in code: single handoff, no translation loss",
    ],
    metrics: [
      { value: "0-1", label: "Full site redesign and build" },
      { value: "1", label: "Designer and developer" },
      { value: "Down", label: "Inbound phone enquiries post-launch" },
    ],
  },
  {
    slug: "cdon",
    logo: "/logos/cdon.svg",
    company: "CDON",
    role: "UX Designer",
    years: "2021 - 2022",
    accentColor: "#C0481E",
    tags: ["Marketplace", "UX Design", "Design Systems"],
    description:
      "Nordic marketplace with millions of SKUs. I worked on the buyer experience: search, filtering, product pages, and the seller onboarding flow.",
    overview:
      "CDON is one of the Nordic region's largest online marketplaces. I joined as a UX designer focused on the buyer-facing storefront, working closely with product managers and developers to improve discovery, filtering, and purchase flows across desktop and mobile.",
    challenge:
      "With a catalogue of millions of SKUs from hundreds of sellers, the biggest friction points were in search and filtering. Users struggled to narrow results meaningfully, and product page content quality was inconsistent depending on the seller.",
    approach:
      "I ran a series of usability tests to identify where users dropped off in the filtering flow, then redesigned the filter panel with progressive disclosure, showing the most-used filters up front and collapsing the long tail. I also worked with the seller team to define a minimum content standard for product pages.",
    highlights: [
      "Redesigned the search and filter experience across desktop and mobile",
      "Created a reusable component library in Figma shared with 4 product teams",
      "Led usability testing sessions and synthesised findings into actionable design briefs",
      "Contributed to a new seller onboarding UI that reduced setup time significantly",
    ],
    metrics: [
      { value: "4", label: "Product teams using shared Figma library" },
      { value: "-32%", label: "Filter abandonment after redesign" },
      { value: "8", label: "Usability studies run" },
    ],
  },
  {
    slug: "trijo",
    logo: "/logos/trijo.svg",
    company: "Trijo",
    role: "Product Designer",
    years: "2017 - 2019",
    accentColor: "#2B1A40",
    tags: ["Fintech", "Crypto", "Product Design", "Branding"],
    description:
      "Swedish crypto exchange. I was the sole designer, responsible for the full product and brand: onboarding, trading interface, marketing site, and design system.",
    overview:
      "Trijo was a Swedish cryptocurrency exchange targeting first-time buyers in the Nordics. As the sole designer I owned everything visual and experiential: the trading interface, onboarding flow, marketing site, brand identity, and a nascent design system. It was a formative role that taught me how to prioritise ruthlessly when you're the only designer.",
    challenge:
      "Crypto interfaces are notoriously intimidating for newcomers. Trijo's USP was simplicity, but the existing interface had inherited complexity from established exchanges, making it feel more daunting than the product needed to be.",
    approach:
      "I simplified the primary trading view to a single action per screen, hiding advanced order types behind a toggle. I redesigned onboarding as a guided funnel with inline verification, reducing the number of screens from 11 to 5. I also built a brand identity: wordmark, colour system, and illustration style that felt trustworthy without being sterile.",
    highlights: [
      "Sole designer across product, brand, and marketing for a crypto exchange",
      "Reduced onboarding from 11 screens to 5 with inline KYC verification",
      "Designed the brand identity including wordmark, colour system, and illustration style",
      "Built and maintained a lightweight Figma component library from scratch",
    ],
    metrics: [
      { value: "11 to 5", label: "Onboarding screens after redesign" },
      { value: "1", label: "Designer, end-to-end" },
      { value: "3", label: "Product areas owned simultaneously" },
    ],
  },
];
