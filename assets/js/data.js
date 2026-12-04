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
    "Delivery within Accra in 48 hours. Rider fees are paid directly to the rider. Outside Accra, orders travel by parcel office or bus service and the cost is confirmed with you. In-store pickup available.",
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
    name: "Amara Draped Midi",
    category: "dresses",
    price: 890,
    image: "assets/images/dress-chocolate.jpg",
    alt: "Model wearing the Amara chocolate draped midi dress with a cowl neckline",
    badge: "Bestseller",
    featured: true,
    colors: [{ name: "Chocolate", hex: "#4b2f24" }, { name: "Espresso", hex: "#2a1c16" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "A quiet showstopper. A softly draped cowl neck falls into a gathered waist that moves beautifully from dinner to dancing. The kind of dress that photographs like a dream.",
    fit: "True to size with a relaxed drape. Model is 5'9\" and wears a size S.",
  },
  {
    id: "solene",
    name: "Solène Column Gown",
    category: "occasion",
    price: 1450,
    image: "assets/images/dress-champagne.jpg",
    alt: "Model wearing the Solène champagne column gown",
    badge: "New in",
    featured: true,
    colors: [{ name: "Champagne", hex: "#d9bd94" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Liquid gold, made for the entrance. A clean column silhouette with delicate straps and a softly scooped neckline catches every light. The kind of dress that needs nothing more than you.",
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
    fit: "Relaxed through the hip with an adjustable waist tie. Model is 5'9\" and wears a size S.",
  },
  {
    id: "esi",
    name: "Esi Midi Dress",
    category: "bridal",
    price: 960,
    image: "assets/images/dress-ivory.jpg",
    alt: "Model wearing the Esi ivory midi dress with long sleeves",
    badge: "Bestseller",
    featured: true,
    colors: [{ name: "Ivory", hex: "#efe6d5" }, { name: "Blush", hex: "#e2c6ba" }],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Romance, refined. A fitted bodice, sheer sleeves that end at the wrist and a beautifully detailed finish. Esi works for the bride's mother, the rehearsal dinner, or any occasion that calls for a little grace.",
    fit: "Fitted bodice with a flexible stretch. Model is 5'9\" and wears a size S.",
  },
  {
    id: "naa",
    name: "Naa Mini Dress",
    category: "occasion",
    price: 1180,
    image: "assets/images/dress-black.jpg",
    alt: "Model wearing the Naa black sleeveless evening dress",
    badge: "New in",
    featured: false,
    colors: [{ name: "Black", hex: "#1c1a19" }],
    sizes: ["XS", "S", "M", "L"],
    description:
      "After-dark glamour with a sculpted waist and a hem that means business. Naa is made for birthday dinners, concerts and the last dance.",
    fit: "Close fit. Model is 5'9\" and wears a size S.",
  },
  {
    id: "vivian",
    name: "Vivian Bias Slip",
    category: "dresses",
    price: 720,
    compareAt: 850,
    image: "assets/images/dress-burgundy.jpg",
    alt: "Model wearing the Vivian deep wine bias-cut slip dress",
    badge: "Last pieces",
    featured: false,
    colors: [{ name: "Wine", hex: "#5d2430" }],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A bias-cut slip that skims rather than clings, in a deep wine shade that flatters every skin tone. Layer it under a jacket by day, or wear it alone with a heel after six.",
    fit: "Skimming bias fit. Model is 5'9\" and wears a size S.",
  },
];

const COLLECTIONS = [
  {
    title: "Evening & Occasion",
    kicker: "The after-six edit",
    category: "occasion",
    image: "assets/images/dress-champagne.jpg",
    alt: "Champagne gown from the evening collection",
  },
  {
    title: "The Signature Edit",
    kicker: "The house signature",
    category: "dresses",
    image: "assets/images/dress-chocolate.jpg",
    alt: "Chocolate draped midi dress from the signature collection",
  },
  {
    title: "Bridal & Guest",
    kicker: "For the aisle and after",
    category: "bridal",
    image: "assets/images/dress-ivory.jpg",
    alt: "Ivory midi dress from the bridal and guest collection",
  },
];
