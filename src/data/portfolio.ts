export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  program: string;
  location: string;
}

export interface ToolGroup {
  category: string;
  items: string[];
}

export interface BrainProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  combines: string;
  description: string;
  deliverables: string[];
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
  indexLabel: string;
  aspectRatio: "3/4" | "4/3" | "4/5" | "9/16" | "16/9";
}

export interface RoastSkuItem {
  index: string;
  name: string;
  tagColor: string;
  note: string;
}

export interface CaseStudyProject {
  slug: string;
  index: string;
  featured: boolean;
  title: string;
  shortTitle: string;
  category: string;
  tags: string[];
  year: string;
  client: string;
  role: string;
  tools: string[];
  deliverables: string[];
  tagline: string;
  summary: string;
  businessValueHighlight: string;
  coverImage: CaseStudyImage;
  gallery: CaseStudyImage[];
  challenge: {
    heading: string;
    paragraphs: string[];
  };
  strategy: {
    heading: string;
    paragraphs: string[];
    points: string[];
  };
  outcome: {
    heading: string;
    paragraphs: string[];
    metrics: { label: string; value: string }[];
  };
  skuMatrix?: RoastSkuItem[];
}

export interface ReelItem {
  index: string;
  title: string;
  platform: string;
  client?: string;
  year: string;
  url: string;
  description: string;
  coverSrc: string;
  coverAlt: string;
  videoPreviewSrc?: string;
}

export interface TestimonialItem {
  index: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
}

export interface PortfolioData {
  personal: {
    fullName: string;
    displayName: string;
    brandMark: string;
    indexYear: string;
    role: string;
    subtitle: string;
    locationLabel: string;
    city: string;
    region: string;
    country: string;
    timezone: string;
    utcLabel: string;
    email: string;
    linkedinUrl: string;
    linkedinHandle: string;
    availabilityLabel: string;
    availabilityShort: string;
    cvPath: string;
    socials: SocialLink[];
    heroHeadline: string;
    heroStatement: string;
    disciplines: { index: string; label: string }[];
    portrait: {
      src: string;
      alt: string;
      indexLabel: string;
    };
  };
  about: {
    pullQuote: string;
    paragraphs: string[];
    education: EducationItem[];
    tools: ToolGroup[];
    processSteps: BrainProcessStep[];
  };
  capabilities: CapabilityPillar[];
  projects: CaseStudyProject[];
  reels: ReelItem[];
  showTestimonials: boolean;
  testimonials: TestimonialItem[];
  contact: {
    headline: string;
    subcopy: string;
    projectTypes: string[];
  };
  footer: {
    copyright: string;
    locationLine: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    fullName: "Fatimah Azzahra Almuhdar",
    displayName: "Fatimah Azzahra",
    brandMark: "FATIMAH AZZAHRA",
    indexYear: "/26—27",
    role: "UI/UX Designer • Social Media Specialist • Digital Marketing • Visual Thinking & Storyteller",
    subtitle: "Brand, Packaging, UI/UX & Content — Digital Business",
    locationLabel: "BONDOWOSO, ID (UTC+7)",
    city: "Bondowoso",
    region: "East Java",
    country: "Indonesia",
    timezone: "Asia/Jakarta",
    utcLabel: "UTC+7",
    email: "zahrazahruny@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/fatimah-azzahra7",
    linkedinHandle: "linkedin.com/in/fatimah-azzahra7",
    availabilityLabel: "Open for Internships, Freelance Projects & Creative Collaborations",
    availabilityShort: "OPEN TO WORK",
    cvPath: "/assets/CV-Fatimah-Azzahra.pdf",
    socials: [
      {
        label: "LinkedIn",
        handle: "Fatimah Azzahra",
        url: "https://www.linkedin.com/in/fatimah-azzahra7",
      },
      {
        label: "TikTok",
        handle: "@zahrunyy.muchdorrr_",
        url: "https://www.tiktok.com/@zahrunyy.muchdorrr_?_r=1&_t=ZS-9Ceo4Z0OYRZ",
      },
      // Optional future profile slots — leave empty string to hide cleanly
      {
        label: "Instagram",
        handle: "@zahrunyy.muchdorrr_",
        url: "https://www.instagram.com/zahrunyy.muchdorrr_/",
      },
    ],
    heroHeadline: "IDEAS SHAPED INTO VISUALS WITH A PULSE.",
    heroStatement:
      "Digital Business student turning everyday references, market thinking, and obsessive visual craft into brand packaging, web interfaces, and short-form stories people actually remember.",
    disciplines: [
      { index: "01", label: "BRAND & PACKAGING" },
      { index: "02", label: "UI/UX & WEB DESIGN" },
      { index: "03", label: "CONTENT CREATION" },
      { index: "04", label: "DIGITAL STRATEGY" },
    ],
    portrait: {
      src: "/assets/images/portrait-hero.webp",
      alt: "Studio portrait of Fatimah Azzahra Almuhdar wearing a navy pinstripe blazer",
      indexLabel: "FIG. 01 — PORTRAIT",
    },
  },

  about: {
    pullQuote:
      "Turning everyday details, bold ideas, and endless references into work with a pulse.",
    paragraphs: [
      "My name is Fatimah Azzahra. I'm a Digital Business student with a soft spot for visual details—finding inspiration in good packaging, everyday stories, color pairings, layout rhythms, and random moments I definitely didn't need to document, yet somehow always do.",
      "I love taking an idea and figuring out how to make it look good, make sense, and feel unmistakably alive. My work moves between UI/UX design, packaging, content creation, and marketing strategy—usually starting with curiosity, a slightly chaotic folder of references, and way too much time spent comparing two details that probably look identical to everyone else.",
    ],
    education: [
      {
        period: "2024 — 2028",
        institution: "Politeknik Negeri Jember",
        program: "Digital Business",
        location: "Jember, ID",
      },
      {
        period: "2021 — 2024",
        institution: "SMAN 2 Bondowoso",
        program: "Social Sciences",
        location: "Bondowoso, ID",
      },
    ],
    tools: [
      {
        category: "Design & Prototyping",
        items: [
          "Figma (UI/UX & Interactive Prototypes)",
          "Packaging Systems",
          "Graphic & Editorial Layout",
        ],
      },
      {
        category: "Content & Motion",
        items: [
          "CapCut",
          "Short-Form Video Editing (TikTok / Reels)",
          "Social Media Planning",
        ],
      },
      {
        category: "Business & Analytics",
        items: [
          "Digital Marketing Strategy",
          "Campaign Planning",
          "Microsoft Excel",
        ],
      },
    ],
    processSteps: [
      {
        index: "01",
        title: "CURIOSITY & CHAOTIC REFERENCES",
        description:
          "Collecting everyday visual cues, market context, and audience habits before opening a design tool.",
      },
      {
        index: "02",
        title: "STRATEGIC FRAMING",
        description:
          "Applying Digital Business thinking: clarifying who the brand talks to, what problem the design solves, and what goal it serves.",
      },
      {
        index: "03",
        title: "OBSESSIVE VISUAL CRAFT",
        description:
          "Refining typography, color pairings, layout rhythm, and micro-details until every element feels intentional.",
      },
      {
        index: "04",
        title: "WORK WITH A PULSE",
        description:
          "Shipping cohesive systems—whether packaging, interfaces, or scroll-stopping reels—that people remember and engage with.",
      },
    ],
  },

  capabilities: [
    {
      index: "01",
      title: "Brand & Packaging Design",
      combines: "Packaging Design + Graphic Design",
      description:
        "Designing tactile packaging and clear graphic systems—from event posters and presentation decks to shelf-stopping product lines—built with hierarchy, breathing room, and memorable details too nice to throw away.",
      deliverables: [
        "Packaging Systems",
        "Hang-Tag & Box Design",
        "Visual Identity",
        "Event Posters",
      ],
    },
    {
      index: "02",
      title: "UI/UX & Web Design",
      combines: "UI/UX Design + Digital Product Thinking",
      description:
        "Crafting intuitive interfaces from early wireframes to interactive Figma prototypes—balancing clean structure with unmistakable brand personality so users never have to guess where to click next.",
      deliverables: [
        "Wireframing",
        "Figma Prototypes",
        "Web UI Design",
        "Design Systems",
      ],
    },
    {
      index: "03",
      title: "Content Creation & Digital Strategy",
      combines: "Content Creation + Social Media + Digital Marketing",
      description:
        "Backing crisp visuals with smart strategy—mapping content calendars, editing punchy short-form videos in CapCut, and shaping consistent brand voices that turn everyday moments into audience engagement.",
      deliverables: [
        "Reels & TikTok Editing",
        "Campaign Planning",
        "Content Calendars",
        "Social Strategy",
      ],
    },
  ],

  projects: [
    {
      slug: "doa-coffee-packaging",
      index: "01",
      featured: true,
      title: "DOA Coffee — Modular Packaging System",
      shortTitle: "DOA Coffee Packaging",
      category: "Packaging Design / Brand Storytelling",
      tags: ["Packaging Design", "Brand Storytelling", "SKU System"],
      year: "2026",
      client: "DOA Coffee — Bondowoso",
      role: "Packaging Designer & Brand Storyteller",
      tools: ["Figma", "Layout Grid Systems", "Print Spec Sheet"],
      deliverables: [
        "Illustrated Box Edition (Tri-Lingual)",
        "Modular White Pouch System",
        "8 Color-Coded Roast Hang-Tags",
        "Origin Storytelling Framework",
      ],
      tagline: "Turning mountain-grown beans into shelf-stopping stories.",
      summary:
        "Inspired by Bondowoso's three iconic mountains—Argopuro, Ijen, and Raung—translating local heritage and flavor notes into a scalable packaging system. Pairs a tri-lingual illustrated box edition with a modular pouch and color-coded hang-tag series standardizing 8 distinct roasts.",
      businessValueHighlight:
        "Modular white pouch base + swap-in variant hang-tags reduce printing friction across 8 SKUs while maximizing shelf differentiation.",
      coverImage: {
        src: "/assets/images/doa-packaging-cover.webp",
        alt: "DOA Coffee modular packaging system featuring illustrated box and hang-tag pouch",
        caption: "FIG. 01A — DOA Coffee primary pouch and illustrated mountain edition overview.",
        indexLabel: "PRJ. 01 / COVER",
        aspectRatio: "4/3",
      },
      gallery: [
        {
          src: "/assets/images/doa-packaging-grid.webp",
          alt: "Full grid of 8 color-coded roast hang-tags for DOA Coffee",
          caption: "FIG. 01B — Modular hang-tag color system standardizing all 8 single-origin & specialty roasts.",
          indexLabel: "PRJ. 01 / 8-SKU GRID",
          aspectRatio: "4/3",
        },
        {
          src: "/assets/images/doa-packaging-box.webp",
          alt: "Tri-lingual illustrated box edition inspired by Argopuro, Ijen, and Raung",
          caption: "FIG. 01C — Collector box edition featuring tri-lingual storytelling rooted in Bondowoso's three peaks.",
          indexLabel: "PRJ. 01 / BOX EDITION",
          aspectRatio: "4/3",
        },
      ],
      skuMatrix: [
        { index: "01", name: "Yellow Caturra", tagColor: "#D4A017", note: "Bright citrus-floral roast marker" },
        { index: "02", name: "Arabica Fullwash", tagColor: "#1B3B8C", note: "Crisp washed profile indicator" },
        { index: "03", name: "Arabica Wine", tagColor: "#7A283B", note: "Fermented dark-berry distinction" },
        { index: "04", name: "Excelsa", tagColor: "#2F6B4F", note: "Earthy lowland character cue" },
        { index: "05", name: "Robusta", tagColor: "#3B2F2F", note: "Bold body & high-contrast tag" },
        { index: "06", name: "Orange Bourbon", tagColor: "#C84B24", note: "Sweet stone-fruit warm accent" },
        { index: "07", name: "Arabica Natural", tagColor: "#8C5A2B", note: "Sun-dried natural warmth" },
        { index: "08", name: "Arabica Luwak", tagColor: "#111111", note: "Reserve black edition indicator" },
      ],
      challenge: {
        heading: "Scaling storytelling across 8 coffee variants without inflating print cost.",
        paragraphs: [
          "Specialty coffee brands with wide roast lineups often face an operational trade-off: custom-printing a dedicated bag for every single bean creates high minimum order quantities, dead inventory risk, and slow restocking—yet generic sticker labels dilute brand value on retail shelves.",
          "DOA Coffee needed a packaging language rooted in Bondowoso's coffee heritage (Argopuro, Ijen, and Raung) that felt gift-worthy for tourists and specialty buyers while staying lean and adaptable across eight distinct roast profiles.",
        ],
      },
      strategy: {
        heading: "One clean canvas pouch, eight high-contrast modular identifiers.",
        paragraphs: [
          "Instead of treating each roast as an isolated design job, I approached the line as a modular Digital Business system. A unified matte white pouch carries the core brand mark and structural hierarchy, while every roast variant shifts entirely onto a swap-in, color-coded hang-tag.",
          "For gift and export positioning, the companion illustrated box introduces tri-lingual storytelling—bridging local pride with broader reader accessibility without crowding the primary front panel.",
        ],
        points: [
          "Regional heritage translated through Argopuro, Ijen, and Raung visual cues.",
          "Consistent typographic grid across every tag so buyers scan origin, process, and roast instantly.",
          "Tri-lingual copy architecture on the illustrated box to broaden tourism and international appeal.",
          "Color-coded variant taxonomy covering all 8 SKUs at a glance.",
        ],
      },
      outcome: {
        heading: "Operational simplicity paired with unmistakable shelf presence.",
        paragraphs: [
          "By separating the base packaging container from the SKU identifier, DOA Coffee gains the flexibility to print a single high-volume pouch base while rotating seasonal harvest hang-tags on demand.",
          "The resulting system balances practical unit-economics thinking with tactile storytelling that earns its keep on shelves, in gift boxes, and in social media unboxing moments.",
        ],
        metrics: [
          { label: "Standardized SKUs", value: "08 Roasts" },
          { label: "Mountain Origins Referenced", value: "03 Peaks" },
          { label: "Box Storytelling Languages", value: "03 Languages" },
          { label: "Core Pouch Inventory Type", value: "01 Modular Base" },
        ],
      },
    },

    {
      slug: "doa-coffee-web",
      index: "02",
      featured: false,
      title: "DOA Coffee — Web Design & Visual Identity System",
      shortTitle: "DOA Coffee Web System",
      category: "UI/UX & Web Design / Brand System",
      tags: ["UI/UX & Web Design", "Brand System", "Responsive Web"],
      year: "2026",
      client: "DOA Coffee — Bondowoso",
      role: "UI/UX Designer & Visual Systems Lead",
      tools: ["Figma", "Interactive Prototyping", "Design Tokens"],
      deliverables: [
        "Responsive Desktop Storefront UI",
        "Mobile Browsing Experience",
        "Digital Typography & Color System",
        "Product Storytelling Architecture",
      ],
      tagline: "Translating tactile coffee heritage into a cohesive digital storefront.",
      summary:
        "Extending DOA Coffee's physical packaging personality into a responsive web experience and flexible visual identity system—aligning typography, color language, product storytelling, and digital touchpoints so the brand feels consistent without becoming repetitive.",
      businessValueHighlight:
        "A unified digital design system reduces friction between offline packaging recognition and online product discovery across desktop and mobile screens.",
      coverImage: {
        src: "/assets/images/doa-web-cover.webp",
        alt: "DOA Coffee responsive web design and visual identity system showcase",
        caption: "FIG. 02A — Digital storefront concept translating packaging structure into web UI.",
        indexLabel: "PRJ. 02 / COVER",
        aspectRatio: "4/3",
      },
      gallery: [
        {
          src: "/assets/images/doa-web-desktop.webp",
          alt: "Desktop web layout for DOA Coffee origin storytelling and roast catalog",
          caption: "FIG. 02B — Desktop storefront rhythm prioritizing editorial breathing room and roast clarity.",
          indexLabel: "PRJ. 02 / DESKTOP UI",
          aspectRatio: "16/9",
        },
        {
          src: "/assets/images/doa-web-mobile.webp",
          alt: "Mobile responsive interface for DOA Coffee browsing flow",
          caption: "FIG. 02C — Mobile-first product discovery flow built for social-media-referred shoppers.",
          indexLabel: "PRJ. 02 / MOBILE UI",
          aspectRatio: "4/3",
        },
      ],
      challenge: {
        heading: "Keeping a tactile brand alive on cold glass screens.",
        paragraphs: [
          "Strong packaging often loses its soul the moment it moves online—reduced to flat product thumbnails inside generic e-commerce templates. DOA Coffee needed its digital presence to carry the same quiet confidence and origin storytelling as its physical bags and boxes.",
        ],
      },
      strategy: {
        heading: "Mirror the packaging grid in a modular digital component library.",
        paragraphs: [
          "I mapped the brand's color cues, editorial spacing, and flavor-note hierarchy directly into reusable Figma tokens and layout modules. Rather than repeating identical card templates down the page, each section alternates pacing between origin narrative, product scanning, and clear inquiry/purchase pathways.",
        ],
        points: [
          "Aligned type scale and spacing rhythm directly with physical hang-tag hierarchy.",
          "Designed responsive desktop and mobile flows for Instagram/TikTok referral traffic.",
          "Structured flavor notes and process tags so casual drinkers and coffee enthusiasts both feel guided.",
        ],
      },
      outcome: {
        heading: "A recognizable, scalable bridge from shelf to screen.",
        paragraphs: [
          "Whether a customer encounters DOA Coffee at a local pop-up or taps a link from a short-form reel, the brand looks and speaks as one cohesive system—building trust faster and simplifying future catalog expansions.",
        ],
        metrics: [
          { label: "Target Breakpoints", value: "Desktop + Mobile" },
          { label: "Core System Alignment", value: "Packaging ↔ Web" },
          { label: "Prototype Tool", value: "Figma" },
          { label: "Catalog Structure", value: "8-Roast Ready" },
        ],
      },
    },

    {
      slug: "muslimah-abi-kehumasan",
      index: "03",
      featured: false,
      title: "Muslimah ABI Bondowoso — Public Relations Training Visual Campaign",
      shortTitle: "Muslimah ABI PR Poster",
      category: "Graphic Design / Event Communication",
      tags: ["Graphic Design", "Event Communication", "Mobile-First Poster"],
      year: "2026",
      client: "Muslimah ABI Bondowoso",
      role: "Graphic Designer",
      tools: ["Figma", "Layout Composition", "Color Hierarchy"],
      deliverables: [
        "Digital Promotional Poster",
        "Modular Information Grid",
        "Mobile-Feed Readability Pass",
      ],
      tagline: "Modular event poster built for instant digital readability.",
      summary:
        "Promotional poster design for 'Pelatihan Kehumasan: Penguatan Kapasitas Kehumasan Muslimah ABI' (Online Zoom sessions, July 10–11, 2026). Engineered with a cohesive green palette and modular information blocks so speaker lineups, schedules, and Zoom details are scannable at first glance on mobile feeds.",
      businessValueHighlight:
        "High-clarity modular blocks cut down participant confusion around dates, speakers, and Zoom access when shared via WhatsApp and Instagram.",
      coverImage: {
        src: "/assets/images/poster-kehumasan.webp",
        alt: "Promotional poster for Pelatihan Kehumasan Muslimah ABI Bondowoso",
        caption: "FIG. 03A — Final digital poster designed for WhatsApp broadcast & Instagram feed clarity.",
        indexLabel: "PRJ. 03 / POSTER",
        aspectRatio: "4/5",
      },
      gallery: [
        {
          src: "/assets/images/poster-kehumasan.webp",
          alt: "Detail view of modular information hierarchy in the Pelatihan Kehumasan poster",
          caption: "FIG. 03B — Cohesive green palette separating title, speaker roster, dates (July 10–11, 2026), and Zoom details.",
          indexLabel: "PRJ. 03 / DETAIL VIEW",
          aspectRatio: "4/5",
        },
      ],
      challenge: {
        heading: "Making dense event logistics scannable inside a 2-second mobile scroll.",
        paragraphs: [
          "Community training posters frequently pack long titles, multiple speaker names, dates, times, and online platform details into one cramped frame. Shared across WhatsApp groups and Instagram stories, cluttered layouts bury the exact details people need to actually register and attend.",
        ],
      },
      strategy: {
        heading: "Treat the poster like a calm, modular information card.",
        paragraphs: [
          "I organized every piece of event copy into strict functional modules: headline lockup, speaker lineup block, July 10–11, 2026 schedule strip, and clear Zoom session details. A disciplined, cohesive green palette anchors visual authority while preserving contrast and generous margins.",
        ],
        points: [
          "Clear visual weight priority: Event Title → Speakers → Date & Time → Platform Details.",
          "Cohesive green color system aligned with organizational identity.",
          "Generous padding engineered specifically for small phone screens and compressed chat shares.",
        ],
      },
      outcome: {
        heading: "Zero guesswork for prospective participants.",
        paragraphs: [
          "Organizers received a single, reliable visual asset that reads crisply whether viewed on an Instagram feed or forwarded as a WhatsApp attachment—reducing repetitive follow-up questions about schedule and session format.",
        ],
        metrics: [
          { label: "Event Dates", value: "Jul 10–11, 2026" },
          { label: "Format", value: "Online Zoom" },
          { label: "Primary Channel", value: "Mobile Social" },
          { label: "Visual System", value: "Modular Grid" },
        ],
      },
    },

    /*
    ─────────────────────────────────────────────────────────────────────
    TEMPLATE: COPY & UNCOMMENT TO ADD A 4TH CASE STUDY
    ─────────────────────────────────────────────────────────────────────
    {
      slug: "new-project-slug",
      index: "04",
      featured: false,
      title: "Brand Name — Project Headline",
      shortTitle: "Project Short Title",
      category: "UI/UX Design / Digital Marketing",
      tags: ["UI/UX", "Digital Marketing"],
      year: "2026",
      client: "Client Name",
      role: "Your Role",
      tools: ["Figma", "CapCut", "Microsoft Excel"],
      deliverables: ["Deliverable 1", "Deliverable 2"],
      tagline: "One sharp sentence summarizing the project promise.",
      summary: "Concise business-creative summary displayed on the homepage card.",
      businessValueHighlight: "Key operational or marketing value created.",
      coverImage: {
        src: "/assets/images/project-04-cover.webp",
        alt: "Descriptive alt text for cover image",
        caption: "FIG. 04A — Caption description.",
        indexLabel: "PRJ. 04 / COVER",
        aspectRatio: "4/3",
      },
      gallery: [],
      challenge: {
        heading: "Challenge headline.",
        paragraphs: ["Describe the problem and context."],
      },
      strategy: {
        heading: "Strategy headline.",
        paragraphs: ["Describe your Digital Business & visual direction."],
        points: ["Key decision 1", "Key decision 2"],
      },
      outcome: {
        heading: "Outcome headline.",
        paragraphs: ["Describe the impact or business value."],
        metrics: [{ label: "Key Metric", value: "Value" }],
      },
    },
    */
  ],

  reels: [
    {
      index: "REEL 01",
      title: "OOAZE.DIMSUM — F&B Promo Video Edit",
      platform: "TikTok",
      year: "2026",
      url: "https://vt.tiktok.com/ZSGDmTJ9D/",
      description:
        "Fun, punchy pacing crafted for F&B marketing—keeping the product's main selling points front and center from the first second.",
      coverSrc: "/assets/images/reel-ooaze.webp",
      coverAlt: "Cover frame for OOAZE.DIMSUM TikTok promotional video edit",
      // Optional hover preview clip: "/assets/videos/reel-ooaze.mp4"
    },
    {
      index: "REEL 02",
      title: "Seminar Kesehatan Mental — Event Recap & After-Report",
      platform: "Instagram Reels",
      client: "@muslimahabibondowoso",
      year: "2026",
      url: "", // Paste Instagram Reels URL here when ready
      description:
        "Condensed event highlights and key speaker snippets edited to keep the seminar's core message engaging and easy to digest.",
      coverSrc: "/assets/images/reel-seminar.webp",
      coverAlt: "Cover frame for Seminar Kesehatan Mental event recap reel",
    },
    {
      index: "REEL 03",
      title: "KAJEB TO YOUR SCHOOL — Video Editing & Event Highlight",
      platform: "Short-Form Video",
      year: "2026",
      url: "", // Paste TikTok or Reels URL here when ready
      description:
        "Dynamic school outreach video edit highlighting energy, crowd moments, and storytelling rhythm.",
      coverSrc: "/assets/images/reel-kajeb.webp",
      coverAlt: "Cover frame for KAJEB TO YOUR SCHOOL highlight video edit",
    },
  ],

  // Keep false until real collaborator quotes are collected — zero fabricated testimonials.
  showTestimonials: false,
  testimonials: [
    /*
    {
      index: "01",
      quote: "Real quote from collaborator or client.",
      author: "Full Name",
      role: "Role / Title",
      organization: "Organization Name",
    },
    */
  ],

  contact: {
    headline: "HAVE AN IDEA THAT NEEDS A PULSE? LET'S TALK.",
    subcopy:
      "Available for internships, freelance packaging or UI/UX projects, short-form content collaborations, and thoughtful creative conversations.",
    projectTypes: ["Packaging", "UI/UX", "Content", "Collaboration"],
  },

  footer: {
    copyright: "© 2026–2027 Fatimah Azzahra Almuhdar",
    locationLine: "Bondowoso, East Java, Indonesia",
  },
};

export function getProjectBySlug(slug: string): CaseStudyProject | undefined {
  return portfolioData.projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: CaseStudyProject | null;
  next: CaseStudyProject | null;
} {
  const index = portfolioData.projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? portfolioData.projects[index - 1] : null;
  const next =
    index < portfolioData.projects.length - 1
      ? portfolioData.projects[index + 1]
      : portfolioData.projects[0];
  return { prev, next: next.slug === slug ? null : next };
}
