export interface StorySlide {
  type: "image" | "cta";
  url?: string;
  caption?: string;
  heading?: string;
  subheading?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface HighlightItem {
  id: string;
  label: string;
  cover?: string;
  iconUrl?: string;
  iconText?: string;
  iconColor?: string;
  bgColor: string;
  gradient: string;
  isBudgetTrigger?: boolean;
  items: StorySlide[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  altTagline: string;
  description: string;
  image: string;
}

export interface WeddingPost {
  id: string;
  location: string;
  subtitle: string;
  heading: string;
  caption: string;
  aspectRatio?: "4 / 5" | "1 / 1" | "9 / 16";
  images: {
    url: string;
    alt: string;
    caption?: string;
  }[];
  tags: string[];
  enquiryLabel?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  alt: string;
  caption: string;
  category: "Udaipur" | "Jaipur" | "Goa" | "Décor & Details";
  title: string;
}

export interface TestimonialSlide {
  id: string;
  couple: string;
  origin: string;
  venue: string;
  quote: string;
  image: string;
}

export interface JourneySlide {
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  highlight?: string;
}

export interface DifferenceSlide {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  isFinalCta?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  cover: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

const BASE = import.meta.env.BASE_URL;
export const assetUrl = (path: string) => `${BASE}${path.replace(/^\//, "")}`;

export const BRAND = {
  name: "Weddings by Rubina Patel",
  shortName: "RP Weddings",
  monogram: "RP",
  handle: "WeddingsByRubinaPatel",
  tagline: "Where Forever Begins.",
  logo: assetUrl("/logo.svg"),
  since: "Since 2003",
  email: "concierge@rpweddings.in",
  phoneDisplay: "+91 98290 00000",
  phoneHref: "tel:+919829000000",
  whatsappNumber: "919829000000",
  address: "Heritage Courtyard Studio, Fateh Sagar Road, Udaipur, Rajasthan 313001",
};

export const HERO_CONTENT = {
  badge: "Udaipur · Jaipur · Goa · Kerala",
  scriptEyebrow: "Love, Planned Beautifully.",
  headline: "Where Forever Begins.",
  description:
    "Creating extraordinary wedding experiences, beautifully crafted around your story.",
  primaryCta: "Plan Your Wedding",
  secondaryCta: "Explore Our World",
  footerNote:
    "Every celebration deserves a story of its own — thoughtfully planned weddings, unforgettable memories.",
  image: assetUrl("/images/hero-royal-vows.jpg"),
  imageAlt: "Royal Indian lakeside palace wedding ceremony in Udaipur by RP Weddings",
};

export const ABOUT_CONTENT = {
  eyebrow: "The People Behind The Moments",
  subtitle: "Our World Of Weddings",
  heading: "More Than Just A Celebration.",
  lead: "We believe every wedding deserves to be extraordinary.",
  body: "At RP Weddings, we bring your vision to life through thoughtful planning, creative design and beautifully curated celebrations. From intimate gatherings to grand destination weddings, we make every moment meaningful.",
  closing:
    "From the first idea to the final celebration, we create weddings that reflect your personality, style and story.",
  ctaText: "Plan Your Wedding",
  image: assetUrl("/images/about-editorial-detail.jpg"),
  imageAlt: "Bespoke luxury Indian wedding stationery, brass vessel with ivory roses, and heritage palace craft",
};

export const MICROCOPY = {
  imageBanner: "Love deserves a little magic.",
  services: "Every detail tells a story.",
  gallery: "Beautifully yours, forever.",
  contact: "It's your love story. Make it unforgettable.",
  transition: "Some days deserve to last forever.",
};

export const FINAL_CTA_CONTENT = {
  eyebrow: "It's your love story. Make it unforgettable.",
  heading: "Let's Create Your Forever.",
  description:
    "Your dream wedding deserves a beautiful beginning. Let's make it unforgettable.",
  ctaText: "Let's Plan Your Wedding",
  image: assetUrl("/images/coordination-moments.jpg"),
  imageAlt: "Radiant Indian bridal entrance beneath fresh jasmine and ivory rose phoolon ki chadar",
};

export const CONTACT_CONTENT = {
  eyebrow: "It's Your Love Story. Make It Unforgettable.",
  heading: "Your Forever Starts With A Hello.",
  subtitle:
    "Let's start planning something beautiful. Tell us your vision — we'll take it from here.",
  dialogHeading: "Let's Make Your Dream Wedding Happen.",
  dialogSubtitle: "Tell us your vision. We'll take it from here.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "destination-weddings",
    number: "01",
    title: "Destination Weddings",
    tagline: "Love Has No Destination.",
    altTagline: "Beautiful Places, Beautiful Beginnings.",
    description:
      "Extraordinary celebrations in unforgettable locations — royal palaces in Udaipur & Jaipur, sunlit beaches in Goa, and tranquil sanctuaries across India.",
    image: assetUrl("/images/udaipur-mandap.jpg"),
  },
  {
    id: "wedding-planning-design",
    number: "02",
    title: "Wedding Planning & Design",
    tagline: "Every Detail, In Place.",
    altTagline: "Planned To Perfection.",
    description:
      "Every detail thoughtfully planned to perfection — from venue curation and moodboards to timeless concepts shaped around your story.",
    image: assetUrl("/images/about-editorial-detail.jpg"),
  },
  {
    id: "wedding-decor-styling",
    number: "03",
    title: "Wedding Décor & Styling",
    tagline: "Designed To Delight.",
    altTagline: "Beauty In Every Detail.",
    description:
      "Beautiful spaces that bring your vision to life — sculptural florals, crystal chandeliers, mirrored aisles, and atmospheric candlelit styling.",
    image: assetUrl("/images/decor-floral-mandap.jpg"),
  },
  {
    id: "guest-management",
    number: "04",
    title: "Guest Management",
    tagline: "Hospitality With Heart.",
    altTagline: "Every Guest, Every Detail.",
    description:
      "Thoughtful hospitality for a seamless celebration — warm airport welcomes, curated room hampers, dedicated concierge desks, and effortless care.",
    image: assetUrl("/images/guest-hospitality.jpg"),
  },
  {
    id: "wedding-entertainment",
    number: "05",
    title: "Wedding Entertainment",
    tagline: "Moments That Come Alive.",
    altTagline: "Let The Celebration Begin.",
    description:
      "Bringing every celebration to life with unforgettable experiences — soulful folk ensembles, dazzling Sangeet productions, and joyful after-parties.",
    image: assetUrl("/images/entertainment-sangeet.jpg"),
  },
  {
    id: "wedding-coordination",
    number: "06",
    title: "Wedding Coordination",
    tagline: "Seamless By Design.",
    altTagline: "Behind Every Beautiful Moment.",
    description:
      "Calm, invisible orchestration behind every beautiful moment — so you and your family simply celebrate while we create the magic.",
    image: assetUrl("/images/coordination-moments.jpg"),
  },
];

export const WHY_CHOOSE_POINTS = [
  "Personalised Wedding Experiences",
  "Creative Concepts & Designs",
  "Attention To The Finest Details",
  "Dedicated Planning & Coordination",
  "Seamless Wedding Execution",
  "Memories That Last A Lifetime",
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "about-us",
    label: "About Us",
    iconUrl: assetUrl("/logo.svg"),
    iconText: "RP\nWeddings",
    iconColor: "#f6f3e4",
    bgColor: "#811419",
    gradient: "from-amber-400 to-rose-500",
    items: [
      {
        type: "cta",
        heading: "More Than Just A Celebration.",
        subheading:
          "We believe every wedding deserves to be extraordinary.\n\nAt RP Weddings, we bring your vision to life through thoughtful planning, creative design and beautifully curated celebrations.\n\n✦ Personalised Wedding Experiences\n✦ Creative Concepts & Designs\n✦ Seamless Wedding Execution",
        ctaText: "Plan Your Wedding",
        ctaLink: "/contact",
      },
    ],
  },
  {
    id: "our-couples",
    label: "Our Couples",
    iconUrl: assetUrl("/images/hero-royal-vows.jpg"),
    bgColor: "#680f14",
    gradient: "from-pink-400 to-red-400",
    items: [
      {
        type: "image",
        url: assetUrl("/images/hero-royal-vows.jpg"),
        caption: "Where Forever Begins — twilight vows overlooking Lake Pichola",
      },
      {
        type: "image",
        url: assetUrl("/images/coordination-moments.jpg"),
        caption: "A radiant bridal entrance beneath fresh jasmine and ivory roses",
      },
      {
        type: "image",
        url: assetUrl("/images/jaipur-couple.jpg"),
        caption: "Golden hour portraits inside royal sandstone arches — Jaipur",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    iconUrl: assetUrl("/images/decor-floral-mandap.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-400 to-yellow-500",
    items: [
      {
        type: "image",
        url: assetUrl("/images/decor-floral-mandap.jpg"),
        caption: "Wedding Décor & Styling — Designed To Delight. Beauty In Every Detail.",
      },
      {
        type: "image",
        url: assetUrl("/images/guest-hospitality.jpg"),
        caption: "Guest Management — Hospitality With Heart. Every Guest, Every Detail.",
      },
      {
        type: "image",
        url: assetUrl("/images/entertainment-sangeet.jpg"),
        caption: "Wedding Entertainment — Moments That Come Alive.",
      },
    ],
  },
  {
    id: "budget",
    label: "Budget",
    iconText: "₹\nBudget",
    iconColor: "#f6f3e4",
    bgColor: "#680f14",
    gradient: "from-emerald-400 to-teal-500",
    isBudgetTrigger: true,
    items: [],
  },
  {
    id: "udaipur",
    label: "Udaipur",
    iconUrl: assetUrl("/images/udaipur-mandap.jpg"),
    bgColor: "#680f14",
    gradient: "from-rose-400 to-orange-400",
    items: [
      {
        type: "image",
        url: assetUrl("/images/udaipur-mandap.jpg"),
        caption: "Lakeside marigold & rose mandap facing heritage palaces in Udaipur",
      },
      {
        type: "image",
        url: assetUrl("/images/haldi-courtyard.jpg"),
        caption: "Sun-drenched sandstone haveli courtyard for Haldi & Mehendi",
      },
    ],
  },
  {
    id: "jaipur",
    label: "Jaipur",
    iconUrl: assetUrl("/images/entertainment-sangeet.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-400 to-orange-500",
    items: [
      {
        type: "image",
        url: assetUrl("/images/entertainment-sangeet.jpg"),
        caption: "Sparkling fairy lights & courtyard Sangeet celebrations in Jaipur",
      },
      {
        type: "image",
        url: assetUrl("/images/reception-gala.jpg"),
        caption: "Candlelit royal palace lawn gala under heritage arches",
      },
    ],
  },
  {
    id: "goa",
    label: "Goa",
    iconUrl: assetUrl("/images/goa-beach.jpg"),
    bgColor: "#680f14",
    gradient: "from-sky-400 to-amber-300",
    items: [
      {
        type: "image",
        url: assetUrl("/images/goa-beach.jpg"),
        caption: "Love Has No Destination — coastal vows as the Arabian Sea turns gold",
      },
    ],
  },
  {
    id: "details",
    label: "Details",
    iconUrl: assetUrl("/images/about-editorial-detail.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-500 to-yellow-600",
    items: [
      {
        type: "image",
        url: assetUrl("/images/about-editorial-detail.jpg"),
        caption: "Every detail tells a story — curated stationery, blooms, and heirloom styling",
      },
      {
        type: "cta",
        heading: "Your Forever Starts With A Hello.",
        subheading:
          "From intimate gatherings to grand destination weddings, we make every moment meaningful.",
        ctaText: "Let's Plan Your Wedding",
        ctaLink: "/contact",
      },
    ],
  },
];

export const HERO_STATS = [
  { value: "500+", label: "Celebrations" },
  { value: "20+", label: "Years" },
  { value: "6", label: "Signature Services" },
  { value: "100%", label: "Personalised" },
];

export const TESTIMONIAL_SLIDES: TestimonialSlide[] = [
  {
    id: "t1",
    couple: "Ananya & Rohan",
    origin: "London, UK",
    venue: "Lake Pichola Palace, Udaipur",
    quote:
      "Planning from London felt completely effortless. RP Weddings brought every detail of our vision to life with warmth, creativity, and calm precision.",
    image: assetUrl("/images/jaipur-couple.jpg"),
  },
  {
    id: "t2",
    couple: "Meera & Dev",
    origin: "New York, USA",
    venue: "Heritage Fort Courtyard, Jaipur",
    quote:
      "Our guests are still talking about the candlelit Sangeet night and the welcome hospitality. Not once did we worry — we simply celebrated every moment.",
    image: assetUrl("/images/entertainment-sangeet.jpg"),
  },
  {
    id: "t3",
    couple: "Tara & Kabir",
    origin: "Singapore",
    venue: "South Goa Coastal Resort",
    quote:
      "From the breezy coastal vows to the farewell brunch, RP Weddings turned our dream into timeless memories that felt deeply and uniquely ours.",
    image: assetUrl("/images/goa-beach.jpg"),
  },
  {
    id: "t4",
    couple: "Diya & Veer",
    origin: "Mumbai & Dubai",
    venue: "Heritage Haveli, Udaipur",
    quote:
      "Every single detail told our story — from the phoolon ki chadar entry to the mirrored floral aisle. Thoughtful, personal, and truly unforgettable.",
    image: assetUrl("/images/coordination-moments.jpg"),
  },
];

export const FEED_POSTS: WeddingPost[] = [
  {
    id: "udaipur-lakeside-vows",
    location: "Udaipur, Rajasthan",
    subtitle: "A Day Like No Other",
    heading: "AARAV & KIARA · LAKE PICHOLA",
    caption:
      "Every detail crafted around your love story.\n\nThree days of sunlit heritage celebrations overlooking Lake Pichola — from warm welcome hampers and marigold mornings to twilight vows surrounded by ivory roses, brass lamps, and shimmering water.",
    aspectRatio: "4 / 5",
    tags: ["Destination Weddings", "Udaipur", "Personalised Celebration"],
    images: [
      {
        url: assetUrl("/images/udaipur-mandap.jpg"),
        alt: "Sunset lakeside mandap in Udaipur",
        caption: "Sunset Pheras by Lake Pichola",
      },
      {
        url: assetUrl("/images/guest-hospitality.jpg"),
        alt: "Bespoke wedding welcome hampers and brass marigold trays",
        caption: "Hospitality With Heart · Welcome Lounge",
      },
      {
        url: assetUrl("/images/haldi-courtyard.jpg"),
        alt: "Haldi courtyard in Udaipur",
        caption: "Sun-Drenched Marigold Haldi Courtyard",
      },
    ],
  },
  {
    id: "jaipur-royal-sangeet",
    location: "Jaipur, Rajasthan",
    subtitle: "Moments Made Magical",
    heading: "SIDDHARTH & RHEA · JAIPUR COURTYARD",
    caption:
      "Turning wedding visions into timeless memories.\n\nUnder crystal chandeliers, mirrored floral aisles, and a dazzling canopy of warm fairy lights, 240 guests gathered from Mumbai, London, and Toronto for an unforgettable Rajasthani Sangeet and black-tie courtyard gala.",
    aspectRatio: "4 / 5",
    tags: ["Wedding Décor", "Entertainment", "Jaipur"],
    images: [
      {
        url: assetUrl("/images/decor-floral-mandap.jpg"),
        alt: "Mirrored aisle with crystal chandeliers and maroon ivory florals",
        caption: "Designed To Delight · Crystal & Floral Courtyard",
      },
      {
        url: assetUrl("/images/entertainment-sangeet.jpg"),
        alt: "Bride and groom dancing beneath fairy lights and sparklers",
        caption: "Moments That Come Alive · Sangeet Night",
      },
      {
        url: assetUrl("/images/reception-gala.jpg"),
        alt: "Candlelit reception dinner",
        caption: "Candlelit Palace Garden Reception",
      },
    ],
  },
  {
    id: "goa-coastal-serenade",
    location: "South Goa",
    subtitle: "Love Has No Destination",
    heading: "VIKRAM & ISHA · SUNSET BY THE SEA",
    caption:
      "Beautiful places, beautiful beginnings.\n\nSoft ocean breeze, sculpted champagne florals, and barefoot elegance — designed for couples seeking an unhurried three-day coastal celebration where architecture, music, and twilight tides set the rhythm of forever.",
    aspectRatio: "4 / 5",
    tags: ["Goa", "Coastal Vows", "Bespoke Styling"],
    images: [
      {
        url: assetUrl("/images/goa-beach.jpg"),
        alt: "Goa sunset beach wedding mandap",
        caption: "Twilight Mandap Overlooking the Arabian Sea",
      },
      {
        url: assetUrl("/images/jaipur-sangeet.jpg"),
        alt: "Evening illuminated courtyard festivities",
        caption: "Starlit Evening Celebration",
      },
    ],
  },
  {
    id: "udaipur-heritage-details",
    location: "Udaipur & Jaipur",
    subtitle: "Love In Every Detail",
    heading: "NEHA & ARJUN · BEAUTIFULLY YOURS",
    caption:
      "Bringing elegance and meaning to every moment.\n\nFrom handmade deckle-edge invitations sealed in brass wax to a joyful rose-petal phoolon ki chadar entrance — behind every beautiful moment is calm, seamless coordination designed around you.",
    aspectRatio: "4 / 5",
    tags: ["Wedding Coordination", "Editorial Details", "Heritage"],
    images: [
      {
        url: assetUrl("/images/coordination-moments.jpg"),
        alt: "Indian bridal entrance under fresh jasmine and rose phoolon ki chadar",
        caption: "Seamless By Design · Golden Hour Bridal Entry",
      },
      {
        url: assetUrl("/images/about-editorial-detail.jpg"),
        alt: "Handmade cream wedding stationery with maroon silk ribbon and brass bowl",
        caption: "Every Detail Tells A Story · Bespoke Stationery & Craft",
      },
      {
        url: assetUrl("/images/jaipur-couple.jpg"),
        alt: "Bride and groom in Jaipur palace corridor",
        caption: "Golden Hour Portraits in Sandstone Arches",
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: "g-hero",
    url: assetUrl("/images/hero-royal-vows.jpg"),
    alt: "Royal lakeside vows in Udaipur at twilight",
    caption: "Where Forever Begins — Twilight Vows by Lake Pichola",
    category: "Udaipur",
    title: "Lakeside Royal Vows",
  },
  {
    id: "g-decor",
    url: assetUrl("/images/decor-floral-mandap.jpg"),
    alt: "Opulent palace courtyard floral décor with chandeliers and mirrored aisle",
    caption: "Designed To Delight — Crystal Chandeliers & Mirrored Aisle",
    category: "Décor & Details",
    title: "Royal Courtyard Décor",
  },
  {
    id: "g-sangeet-dance",
    url: assetUrl("/images/entertainment-sangeet.jpg"),
    alt: "Couple dancing under fairy lights and cold sparklers at Sangeet",
    caption: "Moments That Come Alive — Sangeet Under Fairy Lights",
    category: "Jaipur",
    title: "Starlit Sangeet Night",
  },
  {
    id: "g-entry",
    url: assetUrl("/images/coordination-moments.jpg"),
    alt: "Bridal entrance beneath fresh jasmine phoolon ki chadar",
    caption: "Behind Every Beautiful Moment — Golden Hour Bridal Entrance",
    category: "Udaipur",
    title: "Phoolon Ki Chadar Entry",
  },
  {
    id: "g-hospitality",
    url: assetUrl("/images/guest-hospitality.jpg"),
    alt: "Luxury wedding welcome hampers with maroon ribbons and marigold trays",
    caption: "Hospitality With Heart — Curated Welcome Hampers & Lounges",
    category: "Décor & Details",
    title: "Royal Guest Welcome",
  },
  {
    id: "g-details",
    url: assetUrl("/images/about-editorial-detail.jpg"),
    alt: "Cream handmade wedding stationery tied with maroon silk ribbon",
    caption: "Every Detail Tells A Story — Bespoke Paper & Silk Swatches",
    category: "Décor & Details",
    title: "Heirloom Wedding Details",
  },
  {
    id: "g-udaipur-mandap",
    url: assetUrl("/images/udaipur-mandap.jpg"),
    alt: "Sunset lakeside marigold mandap in Udaipur",
    caption: "Beautiful Places, Beautiful Beginnings — Lake Pichola Mandap",
    category: "Udaipur",
    title: "Udaipur Lakeside Mandap",
  },
  {
    id: "g-goa",
    url: assetUrl("/images/goa-beach.jpg"),
    alt: "Goa sunset beach wedding mandap",
    caption: "Love Has No Destination — Twilight Coastal Vows in South Goa",
    category: "Goa",
    title: "South Goa Beach Vows",
  },
  {
    id: "g-couple",
    url: assetUrl("/images/jaipur-couple.jpg"),
    alt: "Bride and groom walking through sandstone palace arches in Jaipur",
    caption: "A Glimpse Of Forever — Golden Hour Portraits in Jaipur",
    category: "Jaipur",
    title: "Sandstone Palace Portraits",
  },
  {
    id: "g-haldi",
    url: assetUrl("/images/haldi-courtyard.jpg"),
    alt: "Sunlit marigold Haldi courtyard in Rajasthan",
    caption: "Love, Laughter & Everything In Between — Marigold Haldi Morning",
    category: "Udaipur",
    title: "Haveli Haldi Courtyard",
  },
  {
    id: "g-sangeet-court",
    url: assetUrl("/images/jaipur-sangeet.jpg"),
    alt: "Illuminated Jaipur heritage courtyard celebration",
    caption: "Let The Celebration Begin — Pink City Heritage Courtyard",
    category: "Jaipur",
    title: "Jaipur Fort Celebration",
  },
  {
    id: "g-reception",
    url: assetUrl("/images/reception-gala.jpg"),
    alt: "Candlelit black-tie palace garden reception",
    caption: "An Affair To Remember — Candlelit Palace Reception Gala",
    category: "Décor & Details",
    title: "Royal Reception Gala",
  },
];

export const JOURNEY_SLIDES: JourneySlide[] = [
  {
    step: "01",
    eyebrow: "Let's Connect",
    title: "The Conversation",
    description:
      "We begin by understanding your vision. Every beautiful wedding starts with a warm, unhurried conversation about your story, your families, and what matters most.",
    image: assetUrl("/images/about-editorial-detail.jpg"),
    highlight: "Step 01 · First Hello",
  },
  {
    step: "02",
    eyebrow: "Dream Together",
    title: "The Vision",
    description:
      "We shape your ideas into a beautiful concept. Together we discover your style, destination setting, floral palettes, and signature guest experiences.",
    image: assetUrl("/images/decor-floral-mandap.jpg"),
    highlight: "Step 02 · Creative Concept",
  },
  {
    step: "03",
    eyebrow: "Bring It Together",
    title: "The Planning",
    description:
      "Every detail comes together seamlessly. We plan every element with care and creativity — from hotel blocks and décor architecture to warm guest hospitality.",
    image: assetUrl("/images/guest-hospitality.jpg"),
    highlight: "Step 03 · Care & Craft",
  },
  {
    step: "04",
    eyebrow: "Celebrate Forever",
    title: "The Celebration",
    description:
      "You enjoy the moments. We take care of the rest. You make memories that last a lifetime while our team seamlessly creates the magic behind the scenes.",
    image: assetUrl("/images/coordination-moments.jpg"),
    highlight: "Step 04 · Pure Magic",
  },
];

export const DIFFERENCE_SLIDES: DifferenceSlide[] = [
  {
    eyebrow: "The Difference Is In The Details.",
    title: "Personalised Celebrations",
    body: "Every wedding has a story. We craft personalised wedding experiences tailored to your personality, traditions, and vision — never templated.",
    image: assetUrl("/images/hero-royal-vows.jpg"),
  },
  {
    eyebrow: "Thoughtful By Nature. Exceptional By Design.",
    title: "Creative Concepts & Finest Details",
    body: "From architectural floral mandaps to bespoke stationery and candlelit ambiance, we bring creative concepts and attention to the finest details.",
    image: assetUrl("/images/decor-floral-mandap.jpg"),
  },
  {
    eyebrow: "Because Every Detail Matters.",
    title: "Dedicated Planning & Seamless Execution",
    body: "Behind every beautiful moment stands dedicated planning, heartfelt guest coordination, and seamless wedding execution from first hello to farewell brunch.",
    image: assetUrl("/images/guest-hospitality.jpg"),
  },
  {
    eyebrow: "Your Vision, Our Passion.",
    title: "Memories That Last A Lifetime",
    body: "Making every moment count — let's design an unforgettable wedding experience crafted beautifully around your story.",
    image: assetUrl("/images/reception-gala.jpg"),
    isFinalCta: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How much does a destination wedding in Udaipur or Jaipur typically cost?",
    a: "Most boutique heritage palace weddings for 100–150 guests over 2 nights range between ₹85 Lakh and ₹2.2 Crore, depending on venue tier and décor scale. Full luxury palace buyouts at iconic lakeside properties can range from ₹3 Crore to ₹5.5 Crore. Room inventory and F&B usually represent 45–55% of the total investment.",
  },
  {
    q: "How far in advance should we book RP Weddings and our venue?",
    a: "For peak season dates (November to February), we recommend beginning 14–18 months ahead so we can lock prime heritage palaces in Udaipur and Jaipur. Intimate gatherings and coastal weddings in Goa or Kerala can often be crafted comfortably in 8–10 months.",
  },
  {
    q: "Do you work with NRI and international couples planning from abroad?",
    a: "Yes — many of our celebrations are thoughtfully planned for couples and families based in the UK, USA, Canada, UAE, and Singapore. We coordinate across your time zone, conduct live video venue walkthroughs, and manage every ground detail in India.",
  },
  {
    q: "Which destination suits us best — Udaipur, Jaipur, Goa, or Kerala?",
    a: "Udaipur is unmatched for romantic lakeside palaces and intimate heritage settings (80–200 guests). Jaipur excels for royal fort grandeur and larger guest lists (150–350+ guests). Goa is ideal for relaxed sunset beach vows, while Kerala offers serene coastal backwaters.",
  },
  {
    q: "What services are included when planning with RP Weddings?",
    a: "Our end-to-end scope covers all six pillars: Destination Weddings, Wedding Planning & Design, Wedding Décor & Styling, Guest Management, Wedding Entertainment, and seamless on-site Wedding Coordination — from first hello to forever.",
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "cost-of-destination-wedding-in-udaipur",
    category: "Budget & Planning",
    readTime: "6 min read",
    date: "Season 2026–27 Guide",
    title: "The Real Cost of a Destination Wedding in Udaipur",
    excerpt:
      "A transparent breakdown of palace buyouts, décor production, hospitality, and thoughtful ways to allocate your wedding investment.",
    cover: assetUrl("/images/udaipur-mandap.jpg"),
    sections: [
      {
        heading: "1. Venue Buyout & Hospitality (45–55%)",
        body: "At most Udaipur heritage hotels and lakeside palaces, accommodation and curated multi-event catering make up roughly half of the overall budget. Booking 12–15 months ahead often secures stronger shoulder-date room blocks.",
      },
      {
        heading: "2. Wedding Décor, Florals & Lighting (20–25%)",
        body: "Udaipur palaces already possess dramatic sandstone backdrops. Strategic architectural lighting, candle clusters, and seasonal botanical installations create editorial impact where every detail tells a story.",
      },
      {
        heading: "3. Entertainment, Cinema & Guest Management (20–30%)",
        body: "From welcome hampers and folk musicians greeting guests on arrival to multi-camera cinema crews and live acoustic sunset bands, allocating thoughtfully to guest experience makes the weekend unforgettable.",
      },
    ],
  },
  {
    slug: "udaipur-vs-jaipur-vs-goa-choosing-your-venue",
    category: "Destinations",
    readTime: "5 min read",
    date: "Curated Comparison",
    title: "Udaipur vs. Jaipur vs. Goa: Choosing Your Ideal Setting",
    excerpt:
      "Compare palace capacities, airport connectivity, weather windows, and celebratory mood across India's top three luxury wedding destinations.",
    cover: assetUrl("/images/decor-floral-mandap.jpg"),
    sections: [
      {
        heading: "Udaipur — Romantic Lakeside Serenity",
        body: "Best for 80–200 guests who dream of boat processions, Aravalli views, and sunset mandaps reflected on Lake Pichola.",
      },
      {
        heading: "Jaipur — Royal Forts & Grandeur",
        body: "Unrivaled international flight connectivity via Delhi/Jaipur and expansive historic courtyards capable of hosting grand Sangeets and 250+ guest lists.",
      },
      {
        heading: "Goa — Effortless Coastal Luxury",
        body: "Perfect for couples craving sundowner pool parties, ocean-facing vows, and boutique resort comfort from November through March.",
      },
    ],
  },
];
