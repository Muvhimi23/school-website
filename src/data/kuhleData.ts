/**
 * CENTRAL BUSINESS & EDITORIAL CONFIGURATION — KUHLE NAILS AND BEAUTY
 *
 * All business details, branches, pricing, social channels, lookbook shades,
 * gallery items, and developer credits live here so client handoff and updates
 * require zero code hunting.
 *
 * Items marked with `verificationStatus: "awaiting_confirmation"` or listed in
 * `UNCONFIRMED_CONFIG_NOTES` should be reviewed with the Kuhle management team
 * prior to final domain cutover.
 */

export interface HeroSlide {
  id: string;
  number: string;
  categoryLabel: string;
  eyebrow: string;
  headlineTop: string;
  headlineItalic: string;
  headlineBottom: string;
  description: string;
  primaryCta: {
    label: string;
    action: "book" | "academy";
    preselectService?: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  caption: string;
  isConceptVisual: boolean;
}

export interface ServiceVariation {
  name: string;
  duration?: string;
  priceZar?: string;
  note?: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  startingPriceLabel: string;
  durationSummary: string;
  variations: ServiceVariation[];
  isConceptVisual: boolean;
}

export interface NailLookSwatch {
  id: string;
  slug: string;
  name: string;
  editorialTitle: string;
  undertone: string;
  finish: string;
  shape: string;
  swatchHex: string;
  swatchSecondaryHex?: string;
  description: string;
  recommendedService: string;
  estimatedPriceHint: string;
  image: string;
  imageAlt: string;
  isConceptInspiration: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Nails" | "Pedicures" | "Lashes & Brows" | "Academy & Studio";
  editorialNote: string;
  serviceMatch: string;
  aspectClass: "portrait" | "square" | "tall" | "wide";
  image: string;
  imageAlt: string;
  focalPoint?: string;
  isConceptInspiration: boolean;
}

export interface SalonBranch {
  id: string;
  name: string;
  suburb: string;
  address: string;
  city: string;
  postalCode?: string;
  hoursWeekday: string;
  hoursWeekend: string;
  hoursNote: string;
  mapsQueryUrl: string;
  embedQuery: string;
  verificationNote?: string;
}

export const SITE_CONFIG = {
  brandName: "Kuhle Nails and Beauty",
  shortName: "KUHLE",
  tagline: "Redefining Beauty Across Africa.",
  foundedYear: 2018,
  foundingLocation: "Khayelitsha, Cape Town",
  siteUrl: "https://kuhlenails.com",

  contact: {
    whatsappNumberRaw: "27840250419",
    whatsappDisplay: "+27 84 025 0419",
    phoneHref: "tel:+27840250419",
    whatsappBaseUrl: "https://wa.me/27840250419",
    email: "kuhlenails@gmail.com",
  },

  socials: {
    instagram: "https://www.instagram.com/kuhle_nails_and_beauty/",
    instagramHandle: "@kuhle_nails_and_beauty",
    facebook: "https://www.facebook.com/kuhlenailsandbeauty",
    tiktok: "https://www.tiktok.com/@kuhlenails",
    tiktokHandle: "@kuhlenails",
    linktree: "https://linktr.ee/kuhlenailsandbeauty",
  },

  /**
   * Optional official online booking link (verified public site kuhlenails.com).
   * Kept configurable alongside the primary WhatsApp concierge booking drawer.
   */
  externalBookingPortal: {
    enabled: true,
    label: "Existing Online Portal",
    url: "https://kuhlenails.com",
  },

  /**
   * Configurable agency attribution in the footer.
   */
  developerCredit: {
    enabled: true,
    text: "Website by VakaStack",
    url: "https://vakastack.co.zw",
  },

  /**
   * Toggle between "Beauty Inspiration" (when displaying editorial concept imagery)
   * and "Made by Kuhle." (once the client drops in raw salon portfolio photographs).
   */
  portfolioUsesConceptImagery: true,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "nail-art",
    number: "01",
    categoryLabel: "Nail Artistry",
    eyebrow: "KUHLE NAILS & BEAUTY",
    headlineTop: "Beauty,",
    headlineItalic: "beautifully",
    headlineBottom: "done.",
    description:
      "From everyday elegance to statement sets, discover beauty that feels unmistakably you.",
    primaryCta: {
      label: "Book an Appointment",
      action: "book",
      preselectService: "Acrylic Nails",
    },
    secondaryCta: {
      label: "Explore Our Work",
      href: "#lookbook",
    },
    primaryImage: "/images/hero-nails-burgundy.webp",
    primaryImageAlt:
      "Close-up editorial photograph of manicured hands with glossy deep burgundy almond nails and minimalist gold rings against warm ivory silk",
    secondaryImage: "/images/gallery-secondary-hero.webp",
    secondaryImageAlt:
      "Detail view of glossy warm caramel nude sculpted nails on travertine stone",
    caption: "Signature Gloss Burgundy Almond — Editorial Concept Study",
    isConceptVisual: true,
  },
  {
    id: "lashes-beauty",
    number: "02",
    categoryLabel: "Lashes & Brows",
    eyebrow: "EYES & EXPRESSION",
    headlineTop: "Soft volume,",
    headlineItalic: "effortless",
    headlineBottom: "grace.",
    description:
      "Weightless classic, hybrid, and mega-volume lash sets tailored to frame your features with quiet confidence.",
    primaryCta: {
      label: "Book Lash Styling",
      action: "book",
      preselectService: "Lash Extensions",
    },
    secondaryCta: {
      label: "View The Beauty Menu",
      href: "#services",
    },
    primaryImage: "/images/hero-lashes-beauty.webp",
    primaryImageAlt:
      "Editorial beauty portrait of a South African woman showcasing wispy volume eyelash extensions and sculpted natural brows",
    secondaryImage: "/images/gallery-brows-skin.webp",
    secondaryImageAlt:
      "Close-up beauty portrait highlighting feathered brow styling and radiant natural skin",
    caption: "Tailored Volume Lashes & Brow Definition — Editorial Concept Study",
    isConceptVisual: true,
  },
  {
    id: "beauty-academy",
    number: "03",
    categoryLabel: "Beauty Academy",
    eyebrow: "TRAINING & MENTORSHIP",
    headlineTop: "Master craft,",
    headlineItalic: "build",
    headlineBottom: "your future.",
    description:
      "Practical nail and beauty training paired with business mentorship for aspiring beauty entrepreneurs across Africa.",
    primaryCta: {
      label: "Enquire About Training",
      action: "academy",
    },
    secondaryCta: {
      label: "Discover The Academy",
      href: "#academy",
    },
    primaryImage: "/images/hero-academy-mentorship.webp",
    primaryImageAlt:
      "Master beauty educator guiding an apprentice nail technician at a sunlit travertine manicure station",
    secondaryImage: "/images/story-studio.webp",
    secondaryImageAlt:
      "Modern sunlit Cape Town beauty studio interior with technicians preparing workstations",
    caption: "Hands-On Technique & Salon Mentorship — Editorial Concept Study",
    isConceptVisual: true,
  },
];

export const BUSINESS_PILLARS = [
  {
    number: "I",
    title: "Accessible Luxury",
    detail:
      "Thoughtfully priced professional nail, lash, and beauty care designed to fit comfortably into everyday life.",
  },
  {
    number: "II",
    title: "Practical Beauty Training",
    detail:
      "Hands-on technical instruction that equips aspiring technicians with real salon discipline and modern artistry.",
  },
  {
    number: "III",
    title: "Business Mentorship",
    detail:
      "Guidance beyond the treatment table—helping emerging beauty professionals navigate growth and client care.",
  },
  {
    number: "IV",
    title: "Skills & Entrepreneurship",
    detail:
      "Creating pathways to self-reliance, dignified employment, and independent beauty businesses across Africa.",
  },
] as const;

export const SERVICES_CATALOGUE: ServiceCategory[] = [
  {
    id: "acrylic-nails",
    number: "01",
    title: "Acrylic Nails",
    subtitle: "Sculpted length, balanced structure, and mirror-gloss finishes",
    description:
      "Precision-built acrylic enhancements and natural-nail overlays shaped to flatter your hands—from understated everyday nudes to expressive bespoke nail art.",
    image: "/images/hero-nails-burgundy.webp",
    imageAlt: "Glossy deep burgundy sculpted almond acrylic nails",
    startingPriceLabel: "From R180 · Confirm branch pricing on WhatsApp",
    durationSummary: "60 – 120 min",
    isConceptVisual: true,
    variations: [
      {
        name: "Acrylic / Polygel Natural Overlay",
        duration: "60 min",
        priceZar: "R180",
      },
      {
        name: "Acrylic Tips — Short to Medium (Plain)",
        duration: "75 min",
        priceZar: "R200",
      },
      {
        name: "Acrylic Tips — Short to Medium (With Nail Art)",
        duration: "90 min",
        priceZar: "R250 – R280",
      },
      {
        name: "Acrylic Tips — XXL Statement (Plain / Custom Art)",
        duration: "90 – 120 min",
        priceZar: "R300 – R350",
      },
    ],
  },
  {
    id: "gel-nails",
    number: "02",
    title: "Gel Nails",
    subtitle: "Weightless shine, clean cuticle work, and flexible strength",
    description:
      "Luminous gel manicures, soft-gel tip extensions, crisp French paint, and gentle soak-offs formulated for healthy natural nail retention.",
    image: "/images/look-milky-white.webp",
    imageAlt: "Sheer milky white glossy gel manicure on almond nails",
    startingPriceLabel: "From R150 · Confirm branch pricing on WhatsApp",
    durationSummary: "45 – 90 min",
    isConceptVisual: true,
    variations: [
      {
        name: "Gel Overlay on Natural Hands",
        duration: "60 min",
        priceZar: "R150",
      },
      {
        name: "Gel Tips — Short to Medium",
        duration: "75 min",
        priceZar: "R180",
      },
      {
        name: "Gel Tips — With Custom Art or XXL Length",
        duration: "60 – 90 min",
        priceZar: "R200 – R210",
      },
      {
        name: "Natural Buff & Shine / Gentle Gel Soak-Off",
        duration: "15 – 45 min",
        priceZar: "R50 – R120",
      },
    ],
  },
  {
    id: "pedicures",
    number: "03",
    title: "Pedicures",
    subtitle: "Unhurried foot care, warm water rituals, and lasting gel polish",
    description:
      "Restorative full pedicures and neat toe-gel treatments that soften, smooth, and finish with immaculate high-shine colour.",
    image: "/images/service-pedicure.webp",
    imageAlt: "Luxury pedicure treatment on warm travertine stone with soft nude gel polish",
    startingPriceLabel: "From R100 · Confirm branch pricing on WhatsApp",
    durationSummary: "45 – 60 min",
    isConceptVisual: true,
    variations: [
      {
        name: "Signature Full Spa Pedicure",
        duration: "60 min",
        priceZar: "R200",
      },
      {
        name: "Gel Feet / Acrylic Feet Finish",
        duration: "45 – 60 min",
        priceZar: "R100 – R180",
      },
      {
        name: "Precision Tip Enhancement on Toes",
        duration: "15 min",
        priceZar: "Enquire for pricing",
      },
    ],
  },
  {
    id: "lash-extensions",
    number: "04",
    title: "Lash Extensions",
    subtitle: "Custom-mapped classic, hybrid, and plush volume sets",
    description:
      "Featherlight lash artistry mapped to your eye shape—whether you love subtle everyday definition or full, fluttering glamour.",
    image: "/images/hero-lashes-beauty.webp",
    imageAlt: "Close-up beauty portrait showing wispy volume eyelash extensions",
    startingPriceLabel: "From R200 · Confirm branch pricing on WhatsApp",
    durationSummary: "60 – 90 min",
    isConceptVisual: true,
    variations: [
      {
        name: "Classic Individual Eyelashes",
        duration: "60 min",
        priceZar: "R200",
      },
      {
        name: "Textured Hybrid Lash Set",
        duration: "75 min",
        priceZar: "R270",
      },
      {
        name: "Soft Volume Lash Extensions",
        duration: "90 min",
        priceZar: "R320",
      },
      {
        name: "Mega Volume Statement Set",
        duration: "90 min",
        priceZar: "R350",
      },
    ],
  },
  {
    id: "brows-wellness",
    number: "05",
    title: "Brows & Wellness",
    subtitle: "Sculpted brow architecture, waxing, and restorative massage",
    description:
      "Verified salon treatments extending your self-care ritual—from clean brow waxing and tinting to deeply relaxing full-body massage at select wellness branches.",
    image: "/images/gallery-brows-skin.webp",
    imageAlt: "Sculpted natural brows and glowing skin editorial portrait",
    startingPriceLabel: "From R50 · Branch availability confirmed on request",
    durationSummary: "15 – 60 min",
    isConceptVisual: true,
    variations: [
      {
        name: "Brow Wax & Tint / Facial Waxing",
        duration: "15 – 30 min",
        priceZar: "From R50",
      },
      {
        name: "Microblading & Ombré Microshading",
        duration: "Consultation required",
        priceZar: "Enquire for pricing",
      },
      {
        name: "Full Body Relaxation Massage (Select Branches)",
        duration: "60 min",
        priceZar: "R350",
      },
    ],
  },
];

export const NAIL_LOOKBOOK_SWATCHES: NailLookSwatch[] = [
  {
    id: "burgundy",
    slug: "burgundy",
    name: "Burgundy",
    editorialTitle: "Velvet Pinot Noir",
    undertone: "Deep mulled wine with warm plum depth",
    finish: "Mirror Gel Topcoat",
    shape: "Sculpted Medium Almond",
    swatchHex: "#591B35",
    description:
      "Our house signature: rich, moody burgundy applied in three ultra-thin coats for glass-like depth that flatters every undertone.",
    recommendedService: "Acrylic Nails",
    estimatedPriceHint: "Acrylic / Gel Set · Enquire for exact art tier",
    image: "/images/hero-nails-burgundy.webp",
    imageAlt: "Deep glossy burgundy almond manicure on rich African skin tone",
    isConceptInspiration: true,
  },
  {
    id: "milky-white",
    slug: "milky-white",
    name: "Milky White",
    editorialTitle: "Sheer Silk Cloud",
    undertone: "Translucent warm ivory veil",
    finish: "Soft Cushion Gloss",
    shape: "Natural Short-Medium Almond",
    swatchHex: "#F4EFEA",
    description:
      "Clean, luminous sheer ivory layered softly so the nail looks effortlessly healthy, polished, and quietly editorial.",
    recommendedService: "Gel Nails",
    estimatedPriceHint: "Gel Overlay or Tips · Enquire for availability",
    image: "/images/look-milky-white.webp",
    imageAlt: "Sheer glossy milky white almond gel nails",
    isConceptInspiration: true,
  },
  {
    id: "cherry-red",
    slug: "cherry-red",
    name: "Cherry Red",
    editorialTitle: "Iconic Crimson Glaze",
    undertone: "True vibrant cherry with balanced warmth",
    finish: "High-Shine Lacquer Gel",
    shape: "Classic Oval-Almond",
    swatchHex: "#A9111D",
    description:
      "Unapologetic and timeless—a crisp, saturated red manicure finished with precision cuticle detailing.",
    recommendedService: "Acrylic Nails",
    estimatedPriceHint: "Gel or Acrylic Set · Enquire for availability",
    image: "/images/look-cherry-red.webp",
    imageAlt: "High-gloss cherry red oval-almond manicure against warm linen",
    isConceptInspiration: true,
  },
  {
    id: "espresso",
    slug: "espresso",
    name: "Espresso",
    editorialTitle: "Roasted Cacao Gloss",
    undertone: "Dark bitter-chocolate neutral",
    finish: "Ultra-Gloss Gel",
    shape: "Soft Rounded Almond",
    swatchHex: "#2E1914",
    description:
      "A modern fashion-week staple: deep roasted espresso brown with decadent warmth and an immaculate reflective surface.",
    recommendedService: "Gel Nails",
    estimatedPriceHint: "Gel or Acrylic Set · Enquire for availability",
    image: "/images/look-espresso.webp",
    imageAlt: "Rich glossy espresso brown manicure resting on travertine stone",
    isConceptInspiration: true,
  },
  {
    id: "soft-nude",
    slug: "soft-nude",
    name: "Soft Nude",
    editorialTitle: "Caramel Pearl Glaze",
    undertone: "Warm honeyed caramel neutral",
    finish: "Luminous Satin-Gloss",
    shape: "Tapered Medium Almond",
    swatchHex: "#B78368",
    description:
      "Blended to harmonise seamlessly with melanin-rich hands—delivering elongated fingers and refined everyday luxury.",
    recommendedService: "Gel Nails",
    estimatedPriceHint: "Overlay or Extensions · Enquire for availability",
    image: "/images/gallery-secondary-hero.webp",
    imageAlt: "Warm caramel soft nude glossy sculpted nails on travertine",
    isConceptInspiration: true,
  },
  {
    id: "blush-pink",
    slug: "blush-pink",
    name: "Blush Pink",
    editorialTitle: "Rosewater Petal Sheer",
    undertone: "Soft dusty rose-blush tint",
    finish: "Sheer Builder Gel",
    shape: "Delicate Almond",
    swatchHex: "#DCA6AD",
    description:
      "A whisper of romantic dusty blush paired with fine champagne-gold cuticle detailing for understated celebration.",
    recommendedService: "Gel Nails",
    estimatedPriceHint: "Gel or Acrylic with Minimalist Art · Enquire",
    image: "/images/look-blush-pink.webp",
    imageAlt: "Sheer dusty blush pink gel nails with delicate gold accent",
    isConceptInspiration: true,
  },
  {
    id: "french-tips",
    slug: "french-tips",
    name: "French Tips",
    editorialTitle: "Gilded Micro-French",
    undertone: "Sheer rose nude base with champagne-ivory smile line",
    finish: "Precision Fine-Line Gel",
    shape: "Refined Oval-Almond",
    swatchHex: "#EBD8D0",
    swatchSecondaryHex: "#C2A477",
    description:
      "A contemporary couture spin on the French tip—razor-thin metallic champagne and ivory arcs framing a sheer nude nail bed.",
    recommendedService: "Acrylic Nails",
    estimatedPriceHint: "French / Minimalist Art Set · Enquire",
    image: "/images/gallery-gold-chrome.webp",
    imageAlt: "Modern micro-French manicure with sheer blush base and fine gold tip detailing",
    isConceptInspiration: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-burgundy-silk",
    title: "Velvet Burgundy Almond",
    category: "Nails",
    editorialNote: "Concept Inspiration · High-gloss deep wine sculpted set",
    serviceMatch: "Acrylic Nails",
    aspectClass: "tall",
    image: "/images/hero-nails-burgundy.webp",
    imageAlt: "Deep burgundy glossy almond nails resting on warm ivory silk",
    focalPoint: "center 45%",
    isConceptInspiration: true,
  },
  {
    id: "gal-micro-french",
    title: "Gilded Micro-French Contour",
    category: "Nails",
    editorialNote: "Concept Inspiration · Sheer blush base with fine champagne rim",
    serviceMatch: "Gel Nails",
    aspectClass: "square",
    image: "/images/gallery-gold-chrome.webp",
    imageAlt: "Sheer blush gel manicure with fine champagne gold line art",
    focalPoint: "center center",
    isConceptInspiration: true,
  },
  {
    id: "gal-wispy-volume",
    title: "Feathered Volume Lash Mapping",
    category: "Lashes & Brows",
    editorialNote: "Concept Inspiration · Tailored hybrid-volume curl styling",
    serviceMatch: "Lash Extensions",
    aspectClass: "portrait",
    image: "/images/hero-lashes-beauty.webp",
    imageAlt: "Editorial portrait featuring wispy volume eyelash extensions",
    focalPoint: "center 35%",
    isConceptInspiration: true,
  },
  {
    id: "gal-cherry-crimson",
    title: "Crimson Lacquer Classic",
    category: "Nails",
    editorialNote: "Concept Inspiration · Saturated cherry red medium oval set",
    serviceMatch: "Acrylic Nails",
    aspectClass: "portrait",
    image: "/images/look-cherry-red.webp",
    imageAlt: "Classic glossy cherry red manicure against ivory linen",
    focalPoint: "center center",
    isConceptInspiration: true,
  },
  {
    id: "gal-spa-pedicure",
    title: "Travertine Ritual Pedicure",
    category: "Pedicures",
    editorialNote: "Concept Inspiration · Warm soak & soft nude toe gel finish",
    serviceMatch: "Pedicures",
    aspectClass: "tall",
    image: "/images/service-pedicure.webp",
    imageAlt: "Luxury pedicure with soft nude gel polish beside ceramic soak bowl",
    focalPoint: "center 60%",
    isConceptInspiration: true,
  },
  {
    id: "gal-espresso-gloss",
    title: "Roasted Espresso Oval",
    category: "Nails",
    editorialNote: "Concept Inspiration · Rich cacao-brown mirror gel overlay",
    serviceMatch: "Gel Nails",
    aspectClass: "square",
    image: "/images/look-espresso.webp",
    imageAlt: "Dark espresso glossy manicure on warm travertine surface",
    focalPoint: "center center",
    isConceptInspiration: true,
  },
  {
    id: "gal-sculpted-brows",
    title: "Brushed Brow & Classic Lash",
    category: "Lashes & Brows",
    editorialNote: "Concept Inspiration · Natural brow tint, shape & light lash set",
    serviceMatch: "Brows & Wellness",
    aspectClass: "portrait",
    image: "/images/gallery-brows-skin.webp",
    imageAlt: "Editorial beauty portrait highlighting sculpted natural eyebrows",
    focalPoint: "center 30%",
    isConceptInspiration: true,
  },
  {
    id: "gal-milky-sheer",
    title: "Sheer Silk Milky Gel",
    category: "Nails",
    editorialNote: "Concept Inspiration · Translucent ivory builder gel finish",
    serviceMatch: "Gel Nails",
    aspectClass: "portrait",
    image: "/images/look-milky-white.webp",
    imageAlt: "Milky white translucent gel manicure on almond nails",
    focalPoint: "center 40%",
    isConceptInspiration: true,
  },
  {
    id: "gal-academy-table",
    title: "Inside The Mentorship Studio",
    category: "Academy & Studio",
    editorialNote: "Concept Inspiration · Practical nail artistry & salon guidance",
    serviceMatch: "Beauty Academy Enquiry",
    aspectClass: "wide",
    image: "/images/hero-academy-mentorship.webp",
    imageAlt: "Educator guiding an apprentice technician during practical nail training",
    focalPoint: "center 35%",
    isConceptInspiration: true,
  },
];

export const ACADEMY_OFFERINGS = [
  {
    id: "training",
    number: "01",
    title: "Professional Beauty Training",
    description:
      "Structured, studio-based instruction in nail prep, acrylic & gel architecture, neat cuticle care, and lash application fundamentals.",
  },
  {
    id: "skills",
    number: "02",
    title: "Practical Skills Development",
    description:
      "Real-world speed, hygiene standards, product control, and client consultation habits honed through guided hands-on practice.",
  },
  {
    id: "mentorship",
    number: "03",
    title: "Business Mentorship",
    description:
      "Direct mentorship on pricing sustainably, retaining loyal clients, managing stock, and running a disciplined beauty space.",
  },
  {
    id: "entrepreneurship",
    number: "04",
    title: "Entrepreneurship Pathways",
    description:
      "Empowering ambitious women and youth to turn creative skill into independent income and thriving community salons.",
  },
] as const;

export const SALON_BRANCHES: SalonBranch[] = [
  {
    id: "litha-park",
    name: "Litha Park (Ngcwalazi Flagship)",
    suburb: "Khayelitsha",
    address: "62 Ngcwalazi Drive, Litha Park",
    city: "Cape Town",
    postalCode: "7784",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Hours listed on public site; confirm holiday & branch schedule via WhatsApp.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=62+Ngcwalazi+Drive+Litha+Park+Cape+Town+7784",
    embedQuery: "62 Ngcwalazi Drive, Litha Park, Cape Town, 7784",
  },
  {
    id: "wellness-litha",
    name: "Ngcwalazi Wellness Studio",
    suburb: "Village 1 South, Khayelitsha",
    address: "70 Ngcwalazi Drive, Village 1 South",
    city: "Cape Town",
    postalCode: "7784",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Confirm specific wellness treatment availability via WhatsApp.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=70+Ngcwalazi+Drive+Khayelitsha+Cape+Town+7784",
    embedQuery: "70 Ngcwalazi Drive, Khayelitsha, Cape Town, 7784",
  },
  {
    id: "bellville",
    name: "Bellville Branch",
    suburb: "Kempenville, Bellville",
    address: "219 Voortrekker Road, Kempenville",
    city: "Cape Town",
    postalCode: "7530",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Branch-specific closing times may vary; confirmed on booking.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=219+Voortrekker+Road+Kempenville+Bellville+Cape+Town+7530",
    embedQuery: "219 Voortrekker Road, Kempenville, Bellville, Cape Town, 7530",
  },
  {
    id: "parklands",
    name: "Parklands / Table View Branch",
    suburb: "Parklands",
    address: "51 Parklands Main Road, Parklands",
    city: "Cape Town",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Branch-specific closing times may vary; confirmed on booking.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=51+Parklands+Main+Road+Parklands+Cape+Town",
    embedQuery: "51 Parklands Main Road, Parklands, Cape Town",
  },
  {
    id: "mandalay",
    name: "Mandalay Branch",
    suburb: "Mandalay",
    address: "Across 1 Dickens Drive, Mandalay",
    city: "Cape Town",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Exact unit landmark confirmed via WhatsApp upon booking.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=1+Dickens+Drive+Mandalay+Cape+Town",
    embedQuery: "1 Dickens Drive, Mandalay, Cape Town",
  },
  {
    id: "makhaza",
    name: "Makhaza Branch",
    suburb: "Makhaza, Khayelitsha",
    address: "29 Mbeko Street, T3-V3",
    city: "Cape Town",
    postalCode: "7784",
    hoursWeekday: "Mon – Fri: 08:00 – 20:00",
    hoursWeekend: "Sat – Sun: 08:00 – 17:00",
    hoursNote: "Branch-specific closing times may vary; confirmed on booking.",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=29+Mbeko+Street+Khayelitsha+Cape+Town+7784",
    embedQuery: "29 Mbeko Street, Khayelitsha, Cape Town, 7784",
  },
];

export const PREFERRED_TIME_SLOTS = [
  "Morning (08:30 – 11:30)",
  "Midday (11:30 – 14:30)",
  "Afternoon (14:30 – 17:00)",
  "Late Afternoon / Evening (17:00 – 19:30)",
] as const;

export const UNCONFIRMED_CONFIG_NOTES = [
  "Editorial Campaign & Lookbook Imagery: Currently populated with art-directed campaign visuals explicitly labelled as Concept Inspiration. Replace with official client photography and founder portraits prior to public launch.",
  "Official Vector Logo: Using a bespoke editorial wordmark until the client supplies high-resolution SVG/PNG master brand marks.",
  "Branch-by-Branch Operating Hours & Active Roster: General hours (Mon–Fri 08:00–20:00, Sat–Sun 08:00–17:00) and the 6 Cape Town branches from kuhlenails.com are included; confirm active status and exact per-branch closing hours with management.",
  "Service Menu Tier Pricing: Base prices sourced from Kuhle's public booking catalogue are shown as starting guides with a prompt to confirm exact nail-art tiers via WhatsApp.",
  "Academy Intake Dates, Tuition & Syllabus Structure: No unverified accreditation, course duration, or fee claims are made; enquiries route directly to Kuhle via validated WhatsApp prefill.",
] as const;

/**
 * Helper: Build properly URL-encoded WhatsApp booking link
 */
export function buildAppointmentWhatsAppUrl(params: {
  name: string;
  service: string;
  branch: string;
  date: string;
  time: string;
  notes?: string;
}): string {
  const message = [
    "Hi Kuhle Nails and Beauty!",
    "",
    "I would like to request an appointment.",
    "",
    `Name: ${params.name.trim()}`,
    `Service: ${params.service}`,
    `Preferred branch: ${params.branch}`,
    `Preferred date: ${params.date}`,
    `Preferred time: ${params.time}`,
    `Additional notes: ${params.notes?.trim() ? params.notes.trim() : "None"}`,
    "",
    "Please confirm availability and pricing. Thank you!",
  ].join("\n");

  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Helper: Build properly URL-encoded WhatsApp Lookbook request link
 */
export function buildLookRequestWhatsAppUrl(params: {
  designName: string;
  shareUrl?: string;
}): string {
  const baseText = `Hi Kuhle! I love the ${params.designName} nail design on your website. Could you please confirm the price and your availability?`;
  const fullText = params.shareUrl
    ? `${baseText}\n\nReference link: ${params.shareUrl}`
    : baseText;

  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(fullText)}`;
}

/**
 * Helper: Build properly URL-encoded WhatsApp Academy & Mentorship enquiry link
 */
export function buildAcademyWhatsAppUrl(params: {
  fullName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}): string {
  const text = [
    "Hi Kuhle Nails and Beauty Academy!",
    "",
    "I would like to enquire about your training and mentorship programmes.",
    "",
    `Full name: ${params.fullName.trim()}`,
    `Email: ${params.email.trim()}`,
    `Phone: ${params.phone.trim()}`,
    `Area of interest: ${params.interest}`,
    `Message: ${params.message.trim()}`,
    "",
    "Could you please share details on upcoming intakes and requirements? Thank you!",
  ].join("\n");

  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
