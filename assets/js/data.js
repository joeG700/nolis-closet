/* ==========================================================================
   NOLI'S CLOSET — Dress catalogue & site configuration
   SITE and CATEGORIES drive every page. The PRODUCTS list below is the
   offline fallback: once Supabase is connected (supabase-config.js), the shop
   loads the live catalogue from the database instead. Manage dresses in
   admin.html — not here.
   ========================================================================== */

const SITE = {
  name: "Noli's Closet",
  tagline: "Dresses for every occasion",
  whatsappNumber: "233501867426",
  whatsappDisplay: "050 186 7426",
  instagram: "https://www.instagram.com/nolis_closeth",
  instagramHandle: "@nolis_closeth",
  tiktok: "https://www.tiktok.com/@nolis.closet",
  tiktokHandle: "@nolis.closet",
  snapchat: "https://www.snapchat.com/add/vinoliaotchere",
  snapchatHandle: "Vinoliaotchere",
  location: "Accra, Ghana",
  currency: "GH₵",
  deliveryNote:
    "Complimentary delivery within Accra on orders over GH₵800. Nationwide and worldwide shipping quoted on WhatsApp.",
};

const CATEGORIES = [
  { key: "all", label: "All dresses" },
  { key: "dresses", label: "Signature" },
  { key: "occasion", label: "Occasion" },
  { key: "bridal", label: "Bridal & guest" },
];

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

let PRODUCTS = [
  {
    id: "amara",
    name: "Amara Draped Satin Midi",
    category: "dresses",
    price: 890,
    image: "assets/images/dress-chocolate.jpg",
    alt: "Model wearing the Amara chocolate satin draped midi dress with a cowl neckline",
    badge: "Bestseller",
    featured: true,
    colors: [{ name: "Chocolate", hex: "#4b2f24" }, { name: "Espresso", hex: "#2a1c16" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A quiet showstopper. The Amara falls in liquid folds from a softly draped cowl neck, with a gathered waist that moves beautifully from dinner to dancing. Cut from heavyweight satin with a subtle sheen that photographs like a dream.",
    fabric: "Heavyweight satin — 97% polyester, 3% elastane. Fully lined.",
    care: "Dry clean recommended. Cool iron on the reverse.",
    fit: "True to size with a relaxed drape. Model is 5'9\" and wears a size S.",
  },
  {
    id: "solene",
    name: "Solène Sequin Column Gown",
    category: "occasion",
    price: 1450,
    image: "assets/images/dress-champagne.jpg",
    alt: "Model wearing the Solène champagne gold sequin column gown",
    badge: "New in",
    featured: true,
    colors: [{ name: "Champagne", hex: "#d9bd94" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Liquid gold, made for the entrance. Hand-set sequins catch every light along a clean column silhouette, with delicate straps and a softly scooped neckline. The kind of dress that needs nothing more than you.",
    fabric: "Hand-embellished sequin mesh over stretch lining. Fully lined.",
    care: "Dry clean only. Store flat in the dust bag provided.",
    fit: "Close fit with stretch. Size up if between sizes. Model is 5'9\" and wears a size S.",
  },
  {
    id: "adjoa",
    name: "Adjoa Pleated Maxi",
    category: "dresses",
    price: 780,
    image: "assets/images/dress-rose.jpg",
    alt: "Model wearing the Adjoa dusty rose pleated maxi dress with a sash waist",
    badge: "",
    featured: false,
    colors: [{ name: "Dusty rose", hex: "#c9a296" }, { name: "Sand", hex: "#d8c3a7" }],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description:
      "Softly structured pleats fall from a self-tie sash into a sweeping maxi hem. The Adjoa is our answer to the wedding-guest dress code — elegant, easy to move in, and impossible to forget.",
    fabric: "Pleated crepe — 100% polyester. Fully lined.",
    care: "Dry clean recommended. Do not tumble dry.",
    fit: "Relaxed through the hip with an adjustable waist tie. Model is 5'9\" and wears a size S.",
  },
  {
    id: "esi",
    name: "Esi Lace Midi Dress",
    category: "bridal",
    price: 960,
    image: "assets/images/dress-ivory.jpg",
    alt: "Model wearing the Esi ivory lace midi dress with long sleeves",
    badge: "Bestseller",
    featured: true,
    colors: [{ name: "Ivory", hex: "#efe6d5" }, { name: "Blush", hex: "#e2c6ba" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Romance, refined. Scalloped floral lace, a fitted bodice and sheer sleeves that end at the wrist. Esi works for the bride's mother, the rehearsal dinner, or any occasion that calls for a little grace.",
    fabric: "Stretch floral lace with satin lining. Sheer sleeves.",
    care: "Dry clean only. Handle with care around jewellery.",
    fit: "Fitted bodice with a flexible lace. Model is 5'9\" and wears a size S.",
  },
  {
    id: "naa",
    name: "Naa Sequin Mini",
    category: "occasion",
    price: 1180,
    image: "assets/images/dress-black.jpg",
    alt: "Model wearing the Naa black sequin sleeveless evening dress",
    badge: "New in",
    featured: false,
    colors: [{ name: "Black", hex: "#1c1a19" }],
    sizes: ["XS", "S", "M", "L"],
    description:
      "After-dark glamour with a sculpted waist and a hem that means business. Naa is fully sequinned, fully lined, and made for birthday dinners, concerts and the last dance.",
    fabric: "Sequin mesh with stretch lining. Fully lined.",
    care: "Dry clean only. Store flat.",
    fit: "Close fit. Model is 5'9\" and wears a size S.",
  },
  {
    id: "vivian",
    name: "Vivian Bias Slip",
    category: "dresses",
    price: 720,
    compareAt: 850,
    image: "assets/images/dress-burgundy.jpg",
    alt: "Model wearing the Vivian deep wine bias-cut satin slip dress",
    badge: "Last pieces",
    featured: false,
    colors: [{ name: "Wine", hex: "#5d2430" }],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A bias-cut slip that skims rather than clings, in a deep wine satin that flatters every skin tone. Layer it under knitwear by day, or wear it alone with a heel after six.",
    fabric: "Bias-cut satin — 100% polyester. Fully lined.",
    care: "Hand wash cold or dry clean. Cool iron on the reverse.",
    fit: "Skimming bias fit. Model is 5'9\" and wears a size S.",
  },
];

const COLLECTIONS = [
  {
    title: "Evening & Occasion",
    kicker: "The after-six edit",
    category: "occasion",
    image: "assets/images/dress-champagne.jpg",
    alt: "Champagne sequin gown from the evening collection",
  },
  {
    title: "The Signature Edit",
    kicker: "Satin, pleats and bias cuts",
    category: "dresses",
    image: "assets/images/dress-chocolate.jpg",
    alt: "Chocolate satin draped midi dress from the signature collection",
  },
  {
    title: "Bridal & Guest",
    kicker: "For the aisle and after",
    category: "bridal",
    image: "assets/images/dress-ivory.jpg",
    alt: "Ivory lace midi dress from the bridal and guest collection",
  },
];
