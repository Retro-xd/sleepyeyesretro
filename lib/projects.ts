export type ProjectHighlight = {
  label: string;
  value: string;
};

export type Project = {
  title: string;
  slug: string;
  category: string;
  year: string;
  description: string;
  summary: string;
  url: string;
  image: string;
  imageAlt: string;
  accent: string;
  /** a one-line, handwritten aside shown when the row is hovered */
  hint: string;
  role: string;
  stack: string[];
  contribution: string;
  proof?: { value: string; label: string };
  highlights: ProjectHighlight[];
};

export type ShortWork = {
  title: string;
  kind: string;
  blurb: string;
  stack: string[];
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Milab Signatures",
    slug: "milab-signatures",
    category: "Digital agency",
    year: "Live",
    description:
      "An agency site presenting branding, UI/UX, software development, selected client work, and technology training.",
    summary:
      "A digital agency homepage built around a clear service offer, featured client work, and a practical training program.",
    url: "https://milabsignatures.com/",
    image: "/projects/milab-signatures-1440.jpg",
    imageAlt: "Milab Signatures homepage with its agency introduction and featured Wakapadi project.",
    accent: "#1685f8",
    hint: "the biggest one: branding, UI/UX, and training all under one roof.",
    role: "Frontend & Mobile Developer, Milab Signature",
    stack: ["Next.js", "React", "React Native", "Supabase"],
    contribution:
      "I engineered and optimized the primary agency website, strengthening its SEO structure, mobile touch interactions, and Core Web Vitals, and turned Figma design systems into reusable component libraries. Alongside it I built production web apps and cross-platform mobile portals for agency clients across mobility, fintech, and education.",
    proof: { value: "30%", label: "shorter development cycles from reusable component libraries" },
    highlights: [
      { label: "Services", value: "Brand identity, UI/UX, SEO, and software development." },
      { label: "Selected work", value: "Client projects include Wakapadi, CoRide, PayHere, and CPHI Health." },
      { label: "Training", value: "A three-month program covering design, web and mobile development, and 3D animation." },
    ],
  },
  {
    title: "Cooking With Sia",
    slug: "cooking-with-sia",
    category: "Digital cookbooks",
    year: "Live",
    description:
      "A digital cookbook store that sells recipe collections as instant PDFs, with a serverless checkout and automated delivery.",
    summary:
      "A full-stack storefront for digital cookbooks: browse the books, buy in a few taps, and get a print-ready PDF in your inbox.",
    url: "https://cookingwithsia.store",
    image: "/projects/cooking-with-sia-1440.jpg",
    imageAlt:
      "Cooking With Sia homepage with the headline “Dinner in thirty minutes, with the protein already counted.” beside a Protein, Made Easy cookbook cover.",
    accent: "#c23b2e",
    hint: "dinner in thirty minutes, a PDF in your inbox.",
    role: "Full-stack Developer",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Paystack & Stripe", "Puppeteer"],
    contribution:
      "I built the storefront and serverless checkout, wiring Paystack and Stripe with HMAC webhook verification and reference-gated PDF delivery so every book is released only after payment is confirmed. A Puppeteer pipeline compiles print-ready cookbooks and marketing pins from the same recipe data.",
    proof: { value: "58", label: "recipes across three cookbooks, each delivered as an instant PDF" },
    highlights: [
      { label: "Checkout", value: "Paystack and Stripe payments with HMAC-verified webhooks and reference-gated PDF delivery." },
      { label: "Bookshelf", value: "Individual book pages, a bundle, and an inside preview for every cookbook." },
      { label: "Tooling", value: "A Puppeteer pipeline that compiles print-ready cookbooks and marketing pins." },
    ],
  },
  {
    title: "LandlordnU",
    slug: "landlordnu",
    category: "Proptech platform",
    year: "Live",
    description:
      "A rental platform connecting Nigerian tenants directly with verified landlords, with escrowed rent and digital inspections.",
    summary:
      "A rental platform and careers site where tenants rent smarter and landlords manage better: escrow-protected rent, KYC-verified listings, and digital move-in inspections.",
    url: "https://landlordnu.com",
    image: "/projects/landlordnu-1440.jpg",
    imageAlt:
      "LandlordnU homepage with the headline “Rent smarter. Manage better. Inspect with confidence.” beside a verified 3-bedroom Lekki listing card.",
    accent: "#f26a1b",
    hint: "rent smarter, inspect with confidence.",
    role: "Frontend Developer",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Radix UI", "Brevo"],
    contribution:
      "I built the marketing site, waitlist, and careers portal for a rental platform connecting Nigerian tenants directly with verified landlords. Server Actions capture waitlist sign-ups, sync them to Brevo CRM, and track conversions, on top of accessible Radix UI primitives and a responsive, motion-led layout.",
    proof: { value: "24h", label: "rent hold in escrow before it ever reaches the landlord" },
    highlights: [
      { label: "Waitlist & CRM", value: "Server Actions capture sign-ups, sync contacts to Brevo, and track conversion events." },
      { label: "Careers portal", value: "A roles section for the team behind the platform, built on the same design system." },
      { label: "Platform story", value: "Pages for tenants, landlords, and managers covering escrow, KYC checks, and digital inspections." },
    ],
  },
  {
    title: "CoRide",
    slug: "coride",
    category: "Mobility platform",
    year: "Live",
    description:
      "A ride-sharing platform for affordable commutes and intercity trips, connecting people heading the same way.",
    summary:
      "A mobility website explaining shared ride options for riders and drivers, with a focus on convenience, safety, and lower travel costs.",
    url: "https://2coride.com/",
    image: "/projects/coride-1440.jpg",
    imageAlt: "CoRide homepage introducing shared rides, app downloads, and the ride-sharing experience.",
    accent: "#5945ed",
    hint: "shared seats, lighter fares, and a site that explains both sides.",
    role: "Frontend & Mobile Developer",
    stack: ["Next.js", "React Native", "TypeScript", "Tailwind CSS", "Supabase"],
    contribution:
      "I engineered a ride-sharing web and mobile product for urban and intercity commutes, designing driver ride-listing workflows, rider trip discovery with real-time seat tracking and route updates, and the static-exported marketing site deployed through automated CI/CD.",
    proof: { value: "1,000+", label: "active users on the platform" },
    highlights: [
      { label: "Ride options", value: "Carpool, city, intercity, and private rides." },
      { label: "For drivers", value: "Share available seats, earn toward fuel costs, and choose a flexible schedule." },
      { label: "For riders", value: "Plan trips ahead and find shared rides through the mobile app." },
    ],
  },
];

/** More shipped work from the CV, listed without screenshots on the work page. */
export const shortWork: ShortWork[] = [
  {
    title: "CoRide Admin",
    kind: "Operations & analytics dashboard",
    blurb:
      "A multi-module dashboard for managing drivers, riders, trips, revenue payouts, and role-based admin accounts, with Recharts trip and revenue views and authorization-gated driver verification.",
    stack: ["Next.js 15", "TypeScript", "Zustand", "Recharts", "Radix UI"],
  },
  {
    title: "This portfolio",
    kind: "The site you’re reading",
    blurb:
      "A brand-led personal site built around a white-page-at-midnight idea: a live WebGL orb, a glass navigation pill, a pen that draws its own margin line, and a lights-out mode that wakes the page back up.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Three.js"],
  },
];
