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
  category: "Crimson & Gold" | "Cakolas Pavilion" | "Ramada Mehendi" | "Pastel & Details";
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
  email: "rubina@anythink.media",
  phoneDisplay: "+91 9513708090",
  phoneHref: "tel:+919513708090",
  whatsappNumber: "919513708090",
  address: "Ulsoor, 1st Floor, Bangalore - 560063",
};

export const HELP_US_DECIDE_DESTINATION = "Help us decide where to host your event";

export const INDIA_DESTINATION_GROUPS: { label: string; locations: string[] }[] = [
  {
    label: "Popular Wedding Destinations in India",
    locations: [
      "Bangalore (Bengaluru)",
      "Udaipur",
      "Jaipur",
      "Goa",
      "Mumbai",
      "Delhi NCR",
      "Hyderabad",
      "Chennai",
      "Kochi",
      "Mysore",
      "Coorg (Kodagu)",
      "Chikmagalur",
      "Hampi",
      "Mangalore",
      "Jodhpur",
      "Jaisalmer",
      "Pushkar",
      "Ranthambore",
      "Agra",
      "Alibaug",
      "Lonavala",
      "Mahabaleshwar",
      "Pune",
      "Nashik",
      "Kumarakom",
      "Munnar",
      "Kovalam",
      "Wayanad",
      "Ooty",
      "Pondicherry (Puducherry)",
      "Shimla",
      "Manali",
      "Mussoorie",
      "Rishikesh",
      "Jim Corbett",
      "Nainital",
      "Chandigarh",
      "Amritsar",
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Kolkata",
      "Darjeeling",
      "Srinagar (Kashmir)",
      "Leh-Ladakh",
      "Andaman & Nicobar Islands",
      "Lucknow",
      "Varanasi",
      "Indore",
      "Bhopal",
      "Visakhapatnam",
      "Gangtok",
      "Shillong",
    ],
  },
  {
    label: "All States & Union Territories of India",
    locations: [
      "Andhra Pradesh",
      "Arunachal Pradesh",
      "Assam",
      "Bihar",
      "Chhattisgarh",
      "Goa (State)",
      "Gujarat",
      "Haryana",
      "Himachal Pradesh",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Manipur",
      "Meghalaya",
      "Mizoram",
      "Nagaland",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Sikkim",
      "Tamil Nadu",
      "Telangana",
      "Tripura",
      "Uttar Pradesh",
      "Uttarakhand",
      "West Bengal",
      "Andaman and Nicobar Islands (UT)",
      "Chandigarh (UT)",
      "Dadra and Nagar Haveli and Daman and Diu (UT)",
      "Delhi (NCT)",
      "Jammu and Kashmir (UT)",
      "Ladakh (UT)",
      "Lakshadweep (UT)",
      "Puducherry (UT)",
    ],
  },
];

export const HERO_CONTENT = {
  badge: "Weddings by Rubina Patel · Signature Celebrations",
  scriptEyebrow: "Love, Planned Beautifully.",
  headline: "Where Forever Begins.",
  description:
    "Creating extraordinary wedding experiences, beautifully crafted around your story.",
  primaryCta: "Plan Your Wedding",
  secondaryCta: "Explore Our World",
  footerNote:
    "Every celebration deserves a story of its own — thoughtfully planned weddings, unforgettable memories.",
  image: assetUrl("/images/crimson-hero-stage.jpg"),
  imageAlt: "Royal crimson velvet and antique gold candlelit wedding stage by RP Weddings",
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
  image: assetUrl("/images/crimson-gold-candles.jpg"),
  imageAlt: "Glowing tall taper candles, antique brass chalices, and deep red rose cascades by RP Weddings",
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
  image: assetUrl("/images/cakolas-grand-aisle.jpg"),
  imageAlt: "Grand candlelit ivory-and-gold wedding aisle and stage at Cakolas Pavilion by RP Weddings",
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
      "Extraordinary celebrations in unforgettable locations — grand glass pavilions, heritage venues, luxury resorts, and bespoke destination settings.",
    image: assetUrl("/images/cakolas-pavilion-entrance.jpg"),
  },
  {
    id: "wedding-planning-design",
    number: "02",
    title: "Wedding Planning & Design",
    tagline: "Every Detail, In Place.",
    altTagline: "Planned To Perfection.",
    description:
      "Every detail thoughtfully planned to perfection — from architectural stage layouts and color palettes to cohesive visual storytelling.",
    image: assetUrl("/images/pastel-chandelier-arch.jpg"),
  },
  {
    id: "wedding-decor-styling",
    number: "03",
    title: "Wedding Décor & Styling",
    tagline: "Designed To Delight.",
    altTagline: "Beauty In Every Detail.",
    description:
      "Beautiful spaces that bring your vision to life — opulent floral arches, antique brass lanterns, crystal chandeliers, and glowing candlelight.",
    image: assetUrl("/images/crimson-chandelier-arch.jpg"),
  },
  {
    id: "guest-management",
    number: "04",
    title: "Guest Management",
    tagline: "Hospitality With Heart.",
    altTagline: "Every Guest, Every Detail.",
    description:
      "Thoughtful hospitality for a seamless celebration — grand welcome corridors, curated guest seating, bespoke floral favors, and effortless care.",
    image: assetUrl("/images/cakolas-banquet-hall.jpg"),
  },
  {
    id: "wedding-entertainment",
    number: "05",
    title: "Wedding Entertainment",
    tagline: "Moments That Come Alive.",
    altTagline: "Let The Celebration Begin.",
    description:
      "Bringing every celebration to life with unforgettable experiences — starlit fairy-light canopies, live ensembles, and captivating evening atmosphere.",
    image: assetUrl("/images/ramada-starlit-hall.jpg"),
  },
  {
    id: "wedding-coordination",
    number: "06",
    title: "Wedding Coordination",
    tagline: "Seamless By Design.",
    altTagline: "Behind Every Beautiful Moment.",
    description:
      "Calm, invisible orchestration behind every beautiful moment — so you and your loved ones simply celebrate while we create the magic.",
    image: assetUrl("/images/cakolas-moorish-arch.jpg"),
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
    id: "crimson-gold",
    label: "Crimson",
    iconUrl: assetUrl("/images/crimson-chandelier-arch.jpg"),
    bgColor: "#680f14",
    gradient: "from-red-500 to-amber-400",
    items: [
      {
        type: "image",
        url: assetUrl("/images/crimson-hero-stage.jpg"),
        caption: "Where Forever Begins — Royal Crimson Velvet & Antique Gold",
      },
      {
        type: "image",
        url: assetUrl("/images/crimson-grand-stage.jpg"),
        caption: "Symmetrical Crimson Rose & Chandelier Reception Stage",
      },
      {
        type: "image",
        url: assetUrl("/images/crimson-velvet-entrance.jpg"),
        caption: "Draped Velvet & Red Rose Grand Ballroom Entrance",
      },
    ],
  },
  {
    id: "cakolas",
    label: "Cakolas",
    iconUrl: assetUrl("/images/cakolas-grand-aisle.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-300 to-rose-300",
    items: [
      {
        type: "image",
        url: assetUrl("/images/cakolas-pavilion-entrance.jpg"),
        caption: "Ivory & Blush Rose Archway Framed by Moroccan Lanterns",
      },
      {
        type: "image",
        url: assetUrl("/images/cakolas-grand-aisle.jpg"),
        caption: "Elevated Floral Wedding Aisle & Illuminated Ivory Stage",
      },
      {
        type: "image",
        url: assetUrl("/images/cakolas-candle-walkway.jpg"),
        caption: "Glowing Brass Lantern & Rose-Lined Celebration Walkway",
      },
    ],
  },
  {
    id: "ramada",
    label: "Ramada",
    iconUrl: assetUrl("/images/ramada-crescent-arch.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-400 to-orange-500",
    items: [
      {
        type: "image",
        url: assetUrl("/images/ramada-floral-entrance.jpg"),
        caption: "Lush Botanical Archway Welcome at Ramada",
      },
      {
        type: "image",
        url: assetUrl("/images/ramada-crescent-stage.jpg"),
        caption: "Sculptural Crescent Floral Stage & Royal Seating",
      },
      {
        type: "image",
        url: assetUrl("/images/ramada-starlit-hall.jpg"),
        caption: "Starlit Fairy-Light Draped Ceiling & Chandelier Pavilion",
      },
    ],
  },
  {
    id: "pastel",
    label: "Pastel",
    iconUrl: assetUrl("/images/pastel-chandelier-arch.jpg"),
    bgColor: "#680f14",
    gradient: "from-pink-300 to-amber-300",
    items: [
      {
        type: "image",
        url: assetUrl("/images/pastel-chandelier-arch.jpg"),
        caption: "Dreamy Ivory Chandelier & Champagne Sheer Arch",
      },
      {
        type: "image",
        url: assetUrl("/images/pastel-floral-sofa.jpg"),
        caption: "Blush Rose & Antique Brass Lounge Styling",
      },
      {
        type: "image",
        url: assetUrl("/images/pastel-favors-box.jpg"),
        caption: "Curated Floral Welcome Favors — Hospitality With Heart",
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
    id: "details",
    label: "Details",
    iconUrl: assetUrl("/images/cakolas-brass-lanterns.jpg"),
    bgColor: "#680f14",
    gradient: "from-amber-500 to-yellow-500",
    items: [
      {
        type: "image",
        url: assetUrl("/images/cakolas-brass-lanterns.jpg"),
        caption: "Antique Carved Brass Lanterns & Garden Blooms",
      },
      {
        type: "image",
        url: assetUrl("/images/crimson-gold-urns.jpg"),
        caption: "Sculptural Hammered Gold Urns & Crimson Roses",
      },
      {
        type: "image",
        url: assetUrl("/images/pastel-gold-lantern.jpg"),
        caption: "Every detail tells a story — warm golden lantern accents",
      },
    ],
  },
  {
    id: "enquire",
    label: "Book Call",
    iconUrl: assetUrl("/images/cakolas-moorish-arch.jpg"),
    bgColor: "#680f14",
    gradient: "from-rose-400 to-amber-400",
    items: [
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
    couple: "Nuzha & Rifat",
    origin: "Cakolas Pavilion",
    venue: "Ivory & Gold Grand Wedding",
    quote:
      "Walking down that candlelit floral aisle at Cakolas felt like stepping into a dream. Every Moorish arch, lantern, and rose cluster was planned to perfection.",
    image: assetUrl("/images/cakolas-royal-stage.jpg"),
  },
  {
    id: "t2",
    couple: "Nuzha's Mehendi",
    origin: "Ramada Pavilion",
    venue: "Starlit Garden Celebration",
    quote:
      "From the crescent floral stage to the starry fairy-light canopy overhead, RP Weddings turned our vision into pure magic while we enjoyed every single moment.",
    image: assetUrl("/images/ramada-crescent-stage.jpg"),
  },
  {
    id: "t3",
    couple: "Farzana & Yaseer",
    origin: "Royal Ballroom",
    venue: "Crimson Velvet & Gold Reception",
    quote:
      "The deep red roses, towering brass candles, and antique chandeliers took everyone's breath away. Thoughtful, personal, and seamlessly orchestrated from start to finish.",
    image: assetUrl("/images/crimson-grand-stage.jpg"),
  },
  {
    id: "t4",
    couple: "Umme Hani & Aqib",
    origin: "Grand Banquet Hall",
    venue: "Blush & Lavender Engagement",
    quote:
      "Every detail told our story — from the soft ivory chandelier arch and pastel floral styling to the curated guest favors. We will cherish these memories forever.",
    image: assetUrl("/images/pastel-floral-sofa.jpg"),
  },
];

export const FEED_POSTS: WeddingPost[] = [
  {
    id: "crimson-velvet-reception",
    location: "Signature Royal Reception",
    subtitle: "A Day Like No Other",
    heading: "CRIMSON VELVET & ANTIQUE GOLD",
    caption:
      "Every detail crafted around your love story.\n\nDeep velvety red roses, sculptural hammered-gold urns, glowing crystal chandeliers, and dramatic black-and-gold velvet drapery — creating an unforgettable atmosphere of royal warmth and timeless elegance.",
    aspectRatio: "4 / 5",
    tags: ["Wedding Décor", "Crimson & Gold", "Royal Reception"],
    images: [
      {
        url: assetUrl("/images/crimson-chandelier-arch.jpg"),
        alt: "Golden arch with crystal chandelier, red roses, and hammered brass urns",
        caption: "Designed To Delight · Crimson & Gold Arch",
      },
      {
        url: assetUrl("/images/crimson-grand-stage.jpg"),
        alt: "Grand symmetrical crimson and gold wedding stage with black velvet loveseat",
        caption: "Grand Velvet & Floral Reception Stage",
      },
      {
        url: assetUrl("/images/crimson-velvet-entrance.jpg"),
        alt: "Black velvet draped entrance topped with red roses leading into banquet hall",
        caption: "Grand Ballroom Welcome Corridor",
      },
      {
        url: assetUrl("/images/crimson-chandelier-detail.jpg"),
        alt: "Brass chandelier glowing amidst deep crimson rose blooms",
        caption: "Beauty In Every Detail · Chandelier Framing",
      },
    ],
  },
  {
    id: "cakolas-ivory-grand-wedding",
    location: "Cakolas Pavilion · 24 Dec",
    subtitle: "Moments Made Magical",
    heading: "IVORY, BLUSH & MOORISH GOLD",
    caption:
      "Turning wedding visions into timeless memories.\n\nInside the soaring timber-and-glass Cakolas pavilion, we layered thousands of ivory and blush garden roses with carved Moroccan brass lanterns, backlit Moorish arches, and an elevated candlelit walkway leading to the royal stage.",
    aspectRatio: "4 / 5",
    tags: ["Cakolas Pavilion", "Destination Weddings", "Grand Stage"],
    images: [
      {
        url: assetUrl("/images/cakolas-grand-aisle.jpg"),
        alt: "Symmetrical elevated ivory floral aisle leading to grand wedding stage",
        caption: "Grand Floral Aisle & Illuminated Ivory Stage",
      },
      {
        url: assetUrl("/images/cakolas-pavilion-entrance.jpg"),
        alt: "Lush white and blush rose floral entrance arch flanked by Moroccan brass lanterns",
        caption: "Pavilion Floral Entrance & Brass Lanterns",
      },
      {
        url: assetUrl("/images/cakolas-candle-walkway.jpg"),
        alt: "Long candlelit floral walkway lined with pillar candles and lanterns",
        caption: "Candlelit Rose & Lantern Walkway",
      },
      {
        url: assetUrl("/images/cakolas-dining-tables.jpg"),
        alt: "Long rustic-luxury wooden banquet dining tables with floral runners",
        caption: "Hospitality With Heart · VIP Dining Styling",
      },
    ],
  },
  {
    id: "ramada-starlit-mehendi",
    location: "Ramada Pavilion · 23 Dec",
    subtitle: "Let The Celebration Begin",
    heading: "STARLIT CANOPY & CRESCENT BLOOMS",
    caption:
      "Love, laughter, and everything in between.\n\nUnder a sweeping black canopy illuminated by thousands of warm fairy lights and crystal chandeliers, vibrant coral, peach, and dusty-blue florals wrapped a sculptural crescent stage for an enchanting evening celebration.",
    aspectRatio: "4 / 5",
    tags: ["Ramada", "Mehendi & Sangeet", "Starlit Canopy"],
    images: [
      {
        url: assetUrl("/images/ramada-crescent-arch.jpg"),
        alt: "Sculptural crescent moon arch wrapped in vibrant florals with hanging Moroccan lanterns",
        caption: "Sculptural Crescent Floral Installation",
      },
      {
        url: assetUrl("/images/ramada-crescent-stage.jpg"),
        alt: "Full Ramada stage featuring crescent floral arch and champagne royal sofa",
        caption: "Golden Hour Stage & Royal Seating",
      },
      {
        url: assetUrl("/images/ramada-starlit-hall.jpg"),
        alt: "Wide view of starlit fairy-light ceiling with crystal chandeliers and banquet seating",
        caption: "Moments That Come Alive · Starlit Pavilion",
      },
      {
        url: assetUrl("/images/ramada-floral-entrance.jpg"),
        alt: "Outdoor golden geometric archway draped in vibrant florals",
        caption: "Garden Entrance Floral Archway",
      },
    ],
  },
  {
    id: "pastel-blush-romance",
    location: "Bespoke Pastel Celebration",
    subtitle: "Love In Every Detail",
    heading: "BLUSH, LAVENDER & CHAMPAGNE GOLD",
    caption:
      "Bringing elegance and meaning to every moment.\n\nSoft sheer champagne drapes, glowing golden chandeliers, delicate lavender and blush rose arrangements, and curated floral favor boxes — thoughtfully styled for an intimate, sunlit celebration.",
    aspectRatio: "4 / 5",
    tags: ["Pastel Styling", "Wedding Planning", "Curated Favors"],
    images: [
      {
        url: assetUrl("/images/pastel-chandelier-arch.jpg"),
        alt: "Sheer champagne draped golden arch with glowing crystal chandelier and blush roses",
        caption: "Champagne Drape & Crystal Chandelier Arch",
      },
      {
        url: assetUrl("/images/pastel-grand-stage.jpg"),
        alt: "Wide blush, ivory, and purple floral wedding stage with glowing brass vases",
        caption: "Blush & Lavender Floral Stage",
      },
      {
        url: assetUrl("/images/pastel-gold-lantern.jpg"),
        alt: "Pierced gold dome lantern glowing beside lavender blooms",
        caption: "Every Detail Tells A Story · Lantern Glow",
      },
      {
        url: assetUrl("/images/pastel-favors-box.jpg"),
        alt: "Wooden favor box filled with pastel pink and ivory roses",
        caption: "Bespoke Floral Guest Favors",
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  // Crimson & Gold (9)
  {
    id: "g-crimson-hero",
    url: assetUrl("/images/crimson-hero-stage.jpg"),
    alt: "Royal crimson rose arch with antique gold urns and tall taper candles",
    caption: "Where Forever Begins — Crimson Velvet & Antique Gold",
    category: "Crimson & Gold",
    title: "Royal Candlelit Stage",
  },
  {
    id: "g-crimson-arch",
    url: assetUrl("/images/crimson-chandelier-arch.jpg"),
    alt: "Golden geometric arches with crystal chandelier and lush red roses",
    caption: "Designed To Delight — Golden Arches & Red Rose Cascades",
    category: "Crimson & Gold",
    title: "Crimson Chandelier Arch",
  },
  {
    id: "g-crimson-stage",
    url: assetUrl("/images/crimson-grand-stage.jpg"),
    alt: "Wide symmetrical crimson and gold wedding reception stage",
    caption: "An Affair To Remember — Grand Velvet & Floral Reception Stage",
    category: "Crimson & Gold",
    title: "Grand Crimson Stage",
  },
  {
    id: "g-crimson-candles",
    url: assetUrl("/images/crimson-gold-candles.jpg"),
    alt: "Glowing brass taper candles, chalices, and crimson rose arrangements",
    caption: "Love In Every Detail — Brass Taper Candles & Floral Styling",
    category: "Crimson & Gold",
    title: "Candlelit Gold Vignette",
  },
  {
    id: "g-crimson-entrance",
    url: assetUrl("/images/crimson-velvet-entrance.jpg"),
    alt: "Draped black velvet ballroom entrance crowned with red roses",
    caption: "Hospitality With Heart — Velvet & Crimson Ballroom Entry",
    category: "Crimson & Gold",
    title: "Velvet Grand Entrance",
  },
  {
    id: "g-crimson-urns",
    url: assetUrl("/images/crimson-gold-urns.jpg"),
    alt: "Sculptural hammered antique gold floor urns beneath red roses",
    caption: "Every Detail Tells A Story — Hammered Brass Urns",
    category: "Crimson & Gold",
    title: "Antique Gold Urns",
  },
  {
    id: "g-crimson-lantern",
    url: assetUrl("/images/crimson-lantern-blooms.jpg"),
    alt: "Pierced gold lantern glowing amidst deep red roses",
    caption: "Beauty In Every Detail — Warm Brass Lantern Glow",
    category: "Crimson & Gold",
    title: "Golden Lantern & Blooms",
  },
  {
    id: "g-crimson-ch-detail",
    url: assetUrl("/images/crimson-chandelier-detail.jpg"),
    alt: "Ornate chandelier framed by red rose arches",
    caption: "The Art Of Celebrating Love — Chandelier Arch Framing",
    category: "Crimson & Gold",
    title: "Chandelier Arch Detail",
  },
  {
    id: "g-crimson-urn",
    url: assetUrl("/images/crimson-floral-urn.jpg"),
    alt: "Fluted brass vessel overflowing with crimson garden roses",
    caption: "Moments Made Magical — Fluted Brass Floral Accent",
    category: "Crimson & Gold",
    title: "Crimson Floral Vessel",
  },

  // Cakolas Pavilion (10)
  {
    id: "g-cak-aisle",
    url: assetUrl("/images/cakolas-grand-aisle.jpg"),
    alt: "Grand symmetrical elevated floral aisle at Cakolas Pavilion",
    caption: "Moments Worth Remembering — Grand Ivory Aisle at Cakolas",
    category: "Cakolas Pavilion",
    title: "Cakolas Grand Aisle",
  },
  {
    id: "g-cak-stage",
    url: assetUrl("/images/cakolas-royal-stage.jpg"),
    alt: "Ivory and gold Moorish wedding stage with chandelier and floral arch",
    caption: "Beautifully Planned — Ivory & Gold Royal Stage",
    category: "Cakolas Pavilion",
    title: "Ivory Royal Stage",
  },
  {
    id: "g-cak-entrance",
    url: assetUrl("/images/cakolas-pavilion-entrance.jpg"),
    alt: "White and blush rose floral entrance arch with tall brass lanterns",
    caption: "Beautiful Places, Beautiful Beginnings — Pavilion Floral Arch",
    category: "Cakolas Pavilion",
    title: "Floral Pavilion Entrance",
  },
  {
    id: "g-cak-walkway",
    url: assetUrl("/images/cakolas-candle-walkway.jpg"),
    alt: "Candlelit walkway lined with ivory roses and antique lanterns",
    caption: "Love Deserves A Little Magic — Candlelit Rose Walkway",
    category: "Cakolas Pavilion",
    title: "Candlelit Floral Walkway",
  },
  {
    id: "g-cak-hall",
    url: assetUrl("/images/cakolas-banquet-hall.jpg"),
    alt: "Sweeping chandelier-lit banquet seating inside Cakolas hall",
    caption: "Every Guest, Every Detail — Grand Ballroom Seating",
    category: "Cakolas Pavilion",
    title: "Grand Chandelier Hall",
  },
  {
    id: "g-cak-dining",
    url: assetUrl("/images/cakolas-dining-tables.jpg"),
    alt: "Long wooden VIP dining tables dressed with ivory runners and floral garlands",
    caption: "Seamless By Design — Curated Banquet Dining Tables",
    category: "Cakolas Pavilion",
    title: "VIP Floral Dining",
  },
  {
    id: "g-cak-wide",
    url: assetUrl("/images/cakolas-pavilion-wide.jpg"),
    alt: "Wide architectural view of timber-and-glass Cakolas pavilion entrance",
    caption: "A Glimpse Of Forever — Timber & Glass Pavilion Arrival",
    category: "Cakolas Pavilion",
    title: "Cakolas Architecture",
  },
  {
    id: "g-cak-arch",
    url: assetUrl("/images/cakolas-moorish-arch.jpg"),
    alt: "Carved ivory Moorish arch with filigree gold lantern and white floral urn",
    caption: "Thoughtful By Nature — Backlit Moorish Arch Detail",
    category: "Cakolas Pavilion",
    title: "Moorish Arch & Jali",
  },
  {
    id: "g-cak-lanterns",
    url: assetUrl("/images/cakolas-brass-lanterns.jpg"),
    alt: "Carved antique Moroccan brass lanterns nestled in white and blush roses",
    caption: "Beauty In Every Detail — Moroccan Lantern Cluster",
    category: "Cakolas Pavilion",
    title: "Moroccan Brass Lanterns",
  },
  {
    id: "g-cak-candle",
    url: assetUrl("/images/cakolas-candle-lantern.jpg"),
    alt: "Glowing pillar candles and brass lantern beside white blooms",
    caption: "Warm Candlelit Details — Evening Glow at Cakolas",
    category: "Cakolas Pavilion",
    title: "Candlelight & Blooms",
  },

  // Ramada Mehendi (7)
  {
    id: "g-ram-stage",
    url: assetUrl("/images/ramada-crescent-stage.jpg"),
    alt: "Ramada crescent floral stage with royal cream sofa and warm lighting",
    caption: "A Day Like No Other — Ramada Crescent Floral Stage",
    category: "Ramada Mehendi",
    title: "Ramada Crescent Stage",
  },
  {
    id: "g-ram-hall",
    url: assetUrl("/images/ramada-starlit-hall.jpg"),
    alt: "Starlit fairy-light canopy and crystal chandeliers inside Ramada pavilion",
    caption: "Moments That Come Alive — Starlit Fairy-Light Canopy",
    category: "Ramada Mehendi",
    title: "Starlit Pavilion Canopy",
  },
  {
    id: "g-ram-arch",
    url: assetUrl("/images/ramada-crescent-arch.jpg"),
    alt: "Close-up of vibrant floral crescent arch and hanging Moroccan lanterns",
    caption: "Creative Concepts & Designs — Botanical Crescent Arch",
    category: "Ramada Mehendi",
    title: "Crescent Moon Blooms",
  },
  {
    id: "g-ram-entry",
    url: assetUrl("/images/ramada-floral-entrance.jpg"),
    alt: "Outdoor floral-draped golden geometric archway at Ramada",
    caption: "Let The Celebration Begin — Garden Archway Welcome",
    category: "Ramada Mehendi",
    title: "Garden Entrance Arch",
  },
  {
    id: "g-ram-stars",
    url: assetUrl("/images/ramada-chandelier-stars.jpg"),
    alt: "Crystal chandelier glowing against dark starry fairy-light ceiling",
    caption: "Some Days Deserve To Last Forever — Starry Chandelier",
    category: "Ramada Mehendi",
    title: "Starry Night Chandelier",
  },
  {
    id: "g-ram-table",
    url: assetUrl("/images/ramada-floral-table.jpg"),
    alt: "Seasonal floral centerpiece in brass bowl on moody black banquet table",
    caption: "Attention To The Finest Details — Brass Compote Centerpiece",
    category: "Ramada Mehendi",
    title: "Botanical Table Styling",
  },
  {
    id: "g-ram-aisle",
    url: assetUrl("/images/ramada-aisle-blooms.jpg"),
    alt: "Tall gold floral pedestal standing along velvet-bowed aisle",
    caption: "Love, Laughter & Everything In Between — Aisle Florals",
    category: "Ramada Mehendi",
    title: "Aisle Floral Stand",
  },

  // Pastel & Details (6)
  {
    id: "g-pas-arch",
    url: assetUrl("/images/pastel-chandelier-arch.jpg"),
    alt: "Ivory and champagne sheer draped arch with glowing chandelier and pastel roses",
    caption: "Beautifully Yours, Forever — Champagne Chandelier Arch",
    category: "Pastel & Details",
    title: "Champagne Chandelier Arch",
  },
  {
    id: "g-pas-sofa",
    url: assetUrl("/images/pastel-floral-sofa.jpg"),
    alt: "Blush rose cascade framing cream bridal sofa and glowing gold vases",
    caption: "Your Story. Our Canvas. — Blush & Brass Bridal Lounge",
    category: "Pastel & Details",
    title: "Blush Bridal Lounge",
  },
  {
    id: "g-pas-stage",
    url: assetUrl("/images/pastel-grand-stage.jpg"),
    alt: "Wide blush, ivory, and purple floral wedding stage",
    caption: "Planned To Perfection — Pastel & Lavender Grand Stage",
    category: "Pastel & Details",
    title: "Pastel Floral Stage",
  },
  {
    id: "g-pas-lantern",
    url: assetUrl("/images/pastel-gold-lantern.jpg"),
    alt: "Pierced gold dome lantern beside purple blooms",
    caption: "Every Detail Tells A Story — Pierced Gold Lantern",
    category: "Pastel & Details",
    title: "Gold Dome Lantern",
  },
  {
    id: "g-pas-favors",
    url: assetUrl("/images/pastel-favors-box.jpg"),
    alt: "Wooden welcome box filled with pastel rosebuds",
    caption: "Hospitality With Heart — Curated Floral Favors",
    category: "Pastel & Details",
    title: "Floral Welcome Box",
  },
  {
    id: "g-pas-blooms",
    url: assetUrl("/images/pastel-blooms-lantern.jpg"),
    alt: "Fluted gold vase with pink and lavender blooms beside candle lantern",
    caption: "Love In Every Detail — Soft Botanical Corner",
    category: "Pastel & Details",
    title: "Lavender & Brass Accent",
  },
];

export const JOURNEY_SLIDES: JourneySlide[] = [
  {
    step: "01",
    eyebrow: "Let's Connect",
    title: "The Conversation",
    description:
      "We begin by understanding your vision. Every beautiful wedding starts with a warm, unhurried conversation about your story, your families, and what matters most.",
    image: assetUrl("/images/pastel-gold-lantern.jpg"),
    highlight: "Step 01 · First Hello",
  },
  {
    step: "02",
    eyebrow: "Dream Together",
    title: "The Vision",
    description:
      "We shape your ideas into a beautiful concept. Together we discover your style, floral palettes, architectural stage designs, and signature guest experiences.",
    image: assetUrl("/images/crimson-gold-urns.jpg"),
    highlight: "Step 02 · Creative Concept",
  },
  {
    step: "03",
    eyebrow: "Bring It Together",
    title: "The Planning",
    description:
      "Every detail comes together seamlessly. We plan every element with care and creativity — from venue layouts and lighting cues to warm guest hospitality.",
    image: assetUrl("/images/cakolas-candle-walkway.jpg"),
    highlight: "Step 03 · Care & Craft",
  },
  {
    step: "04",
    eyebrow: "Celebrate Forever",
    title: "The Celebration",
    description:
      "You enjoy the moments. We take care of the rest. You make memories that last a lifetime while our team seamlessly creates the magic behind the scenes.",
    image: assetUrl("/images/cakolas-pavilion-entrance.jpg"),
    highlight: "Step 04 · Pure Magic",
  },
];

export const DIFFERENCE_SLIDES: DifferenceSlide[] = [
  {
    eyebrow: "The Difference Is In The Details.",
    title: "Personalised Celebrations",
    body: "Every wedding has a story. We craft personalised wedding experiences tailored to your personality, traditions, and vision — never templated.",
    image: assetUrl("/images/crimson-lantern-blooms.jpg"),
  },
  {
    eyebrow: "Thoughtful By Nature. Exceptional By Design.",
    title: "Creative Concepts & Finest Details",
    body: "From sculptural crescent floral arches and Moorish backdrops to glowing brass lanterns, we bring creative concepts and attention to the finest details.",
    image: assetUrl("/images/ramada-crescent-arch.jpg"),
  },
  {
    eyebrow: "Because Every Detail Matters.",
    title: "Dedicated Planning & Seamless Execution",
    body: "Behind every beautiful moment stands dedicated planning, heartfelt guest coordination, and seamless wedding execution from first hello to final farewell.",
    image: assetUrl("/images/cakolas-dining-tables.jpg"),
  },
  {
    eyebrow: "Your Vision, Our Passion.",
    title: "Memories That Last A Lifetime",
    body: "Making every moment count — let's design an unforgettable wedding experience crafted beautifully around your story.",
    image: assetUrl("/images/ramada-chandelier-stars.jpg"),
    isFinalCta: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "How much does a luxury or destination wedding typically cost?",
    a: "Most boutique heritage and luxury resort celebrations for 100–200 guests over 2 nights range between ₹85 Lakh and ₹2.2 Crore, depending on venue tier, bespoke stage architecture, and floral scale. Room inventory and catering usually represent 45–55% of the total investment.",
  },
  {
    q: "How far in advance should we book RP Weddings and our venue?",
    a: "For peak season dates (November to February), we recommend beginning 12–18 months ahead so we can lock prime venues and design every detail without rush. Intimate celebrations and single-day receptions can often be crafted comfortably in 4–8 months.",
  },
  {
    q: "Do you work with NRI and international couples planning from abroad?",
    a: "Yes — many of our celebrations are thoughtfully planned for couples and families based overseas. We coordinate across your time zone, share detailed design moodboards and walkthroughs, and manage every ground detail seamlessly.",
  },
  {
    q: "Can you customize décor palettes like Crimson Velvet, Ivory Moorish, or Pastel?",
    a: "Absolutely — every wedding is designed from scratch around your story and venue architecture. Whether you envision dramatic crimson velvet and antique brass, sunlit ivory-and-gold Moorish arches, starlit garden canopies, or soft blush pastels, we craft bespoke concepts exclusively for you.",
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
    title: "How to Plan & Budget a Luxury Wedding Celebration",
    excerpt:
      "A transparent breakdown of venue hospitality, bespoke floral architecture, lighting, and thoughtful ways to allocate your wedding investment.",
    cover: assetUrl("/images/cakolas-grand-aisle.jpg"),
    sections: [
      {
        heading: "1. Venue & Hospitality (45–55%)",
        body: "Accommodation and curated multi-event catering make up roughly half of most destination budgets. Securing your venue early unlocks better room-block terms and flexible décor access.",
      },
      {
        heading: "2. Wedding Décor, Florals & Lighting (20–25%)",
        body: "Thoughtful architectural framing — from candlelit walkways and antique brass urns to chandelier canopies — transforms any hall or outdoor pavilion so every detail tells a story.",
      },
      {
        heading: "3. Entertainment, Cinema & Guest Management (20–30%)",
        body: "From curated welcome favors and warm guest lounges to starlit Sangeet production and seamless timelines, allocating thoughtfully to guest experience makes the celebration unforgettable.",
      },
    ],
  },
  {
    slug: "udaipur-vs-jaipur-vs-goa-choosing-your-venue",
    category: "Design & Styling",
    readTime: "5 min read",
    date: "Curated Style Guide",
    title: "Crimson Velvet, Ivory Moorish, or Starlit Garden: Choosing Your Mood",
    excerpt:
      "Explore how palette, floral architecture, and lighting transform each wedding function into an unforgettable visual chapter.",
    cover: assetUrl("/images/crimson-grand-stage.jpg"),
    sections: [
      {
        heading: "Crimson Velvet & Antique Gold — Regal Evening Drama",
        body: "Rich deep red roses, hammered gold vessels, glowing taper candles, and crystal chandeliers bring timeless imperial warmth to grand evening receptions.",
      },
      {
        heading: "Ivory, Blush & Moorish Arches — Grand Cathedral Elegance",
        body: "Backlit filigree arches, elevated white floral aisles, and antique Moroccan lanterns create ethereal romance for daylight or evening ceremonies.",
      },
      {
        heading: "Starlit Fairy-Light Canopies — Joyful Mehendi & Sangeet Energy",
        body: "Sculptural botanical arches paired with starry draped ceilings and warm chandeliers invite effortless celebration under the lights.",
      },
    ],
  },
];
