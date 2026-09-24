export const img = (seed, w = 800, h = 800) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// CATEGORY_LIST drives "Our Product Categories" section.
// Rahab should eventually be able to add more of these from an admin
// screen — for now it's a hardcoded array; swap for a WooCommerce
// product_cat taxonomy fetch when the backend is wired up.
export const CATEGORY_LIST = [
  {
    slug: "tops",
    name: "Tops",
    seed: "cat-tops",
    description: "Cropped tops, corsets, and reworked jersey tops.",
  },
  {
    slug: "tops-with-skirt",
    name: "Tops with Skirt",
    seed: "cat-tops-skirt",
    description: "Two-piece sets pairing a top with a matching skirt.",
  },
  {
    slug: "dresses",
    name: "Dresses",
    seed: "cat-dresses",
    description: "Full dresses reworked from one or more football shirts.",
  },
  {
    slug: "swimwear",
    name: "Swimwear",
    seed: "cat-swimwear",
    description: "Swimsuits and bikinis made from shirt fabric.",
  },
  {
    slug: "dogwear",
    name: "Dogwear",
    seed: "cat-dogwear",
    description: "Custom dog jerseys with your dog's name on the back.",
  },
];

// STATUS values: "reimagined" (designed/finished pieces) or
// "untouched" (original vintage shirts, not yet redesigned).
// PRODUCTS mirrors what a WooCommerce REST API response would give you,
// with `club` and `status` added as custom attributes/tags.
export const PRODUCTS = [
  { id: 1, name: "Arsenal Dress", club: "Arsenal", category: "dresses", status: "reimagined", featured: true, price: "€129", seed: "arsenal-dress" },
  { id: 2, name: "Newcastle Top", club: "Newcastle United", category: "tops", status: "reimagined", featured: true, price: "€89", seed: "newcastle-top" },
  { id: 3, name: "Barcelona Dogwear", club: "Barcelona", category: "dogwear", status: "reimagined", featured: true, price: "€45", seed: "barca-dog" },
  { id: 4, name: "AC Milan Tote Bag", club: "AC Milan", category: "accessories", status: "reimagined", featured: true, price: "€45", seed: "acmilan-tote" },
  { id: 5, name: "Chelsea Swimwear", club: "Chelsea", category: "swimwear", status: "reimagined", featured: true, price: "€79", seed: "swimwear" },
  { id: 6, name: "Juventus Cropped Top", club: "Juventus", category: "tops", status: "reimagined", featured: true, price: "€69", seed: "cropped-top" },
  { id: 7, name: "Brazil Set", club: "Brazil National Team", category: "tops-with-skirt", status: "reimagined", featured: true, price: "€129", seed: "brazil-set" },
  { id: 8, name: "PSG Corset Top", club: "PSG", category: "tops", status: "reimagined", featured: true, price: "€89", seed: "corset-top" },
  { id: 9, name: "AS Roma Silk Dress", club: "AS Roma", category: "dresses", status: "reimagined", featured: true, price: "€149", seed: "silk-dress" },
  { id: 10, name: "Liverpool Apron", club: "Liverpool", category: "accessories", status: "reimagined", featured: true, price: "€49", seed: "apron" },
  { id: 11, name: "Inter Milan Dress", club: "Inter Milan", category: "dresses", status: "reimagined", featured: true, price: "€129", seed: "inter-dress" },
  { id: 12, name: "BVB Rework Dress", club: "Borussia Dortmund", category: "dresses", status: "reimagined", featured: true, price: "€129", seed: "bvb-dress" },
  { id: 13, name: "Man United Tie", club: "Manchester United", category: "tops", status: "reimagined", featured: true, price: "€39", seed: "manu-tie" },
  { id: 14, name: "Real Madrid Swim Set", club: "Real Madrid", category: "swimwear", status: "reimagined", featured: true, price: "€79", seed: "real-swim" },
  { id: 15, name: "Liverpool Dogwear", club: "Liverpool", category: "dogwear", status: "reimagined", featured: true, price: "€45", seed: "liverpool-dog" },
  { id: 16, name: "Ajax Cropped Top", club: "Ajax", category: "tops", status: "reimagined", featured: true, price: "€69", seed: "ajax-top" },
  { id: 17, name: "Napoli Dress", club: "Napoli", category: "dresses", status: "reimagined", featured: true, price: "€129", seed: "napoli-dress" },
  { id: 18, name: "Celtic Skirt Set", club: "Celtic", category: "tops-with-skirt", status: "reimagined", featured: true, price: "€99", seed: "celtic-set" },
  { id: 19, name: "Arsenal Tote Bag", club: "Arsenal", category: "accessories", status: "reimagined", featured: false, price: "€45", seed: "arsenal-tote" },
  { id: 20, name: "Everton Dress", club: "Everton", category: "dresses", status: "reimagined", featured: false, price: "€119", seed: "everton-dress" },

  // Untouched / vintage originals — not yet redesigned.
  // These use `size` instead of passport fields, and their product page
  // shows front + back photos only (see ProductDetail.jsx).
  { id: 21, name: "Vintage Arsenal Shirt (1998)", club: "Arsenal", category: "tops", status: "untouched", featured: true, price: "€59", seed: "vintage-arsenal", size: "L" },
  { id: 22, name: "Vintage AC Milan Shirt (1994)", club: "AC Milan", category: "tops", status: "untouched", featured: true, price: "€65", seed: "vintage-acmilan", size: "M" },
  { id: 23, name: "Vintage Barcelona Shirt (2001)", club: "Barcelona", category: "tops", status: "untouched", featured: true, price: "€55", seed: "vintage-barca", size: "S" },
  { id: 24, name: "Vintage Chelsea Shirt (1997)", club: "Chelsea", category: "tops", status: "untouched", featured: true, price: "€49", seed: "vintage-chelsea", size: "XL" },
  { id: 25, name: "Vintage Brazil Shirt (2002)", club: "Brazil National Team", category: "tops", status: "untouched", featured: true, price: "€75", seed: "vintage-brazil", size: "M" },
  { id: 26, name: "Vintage Juventus Shirt (1999)", club: "Juventus", category: "tops", status: "untouched", featured: true, price: "€59", seed: "vintage-juve", size: "L" },
];

// ---------------------------------------------------------------------
// Product detail page helpers
// ---------------------------------------------------------------------

/**
 * Gallery images for a "reimagined" product's detail page.
 * Reuses the product's seed with suffixes so each thumbnail is a
 * distinct placeholder photo. Swap for a real `product.images` array
 * from WooCommerce once connected.
 */
export function getGalleryImages(product) {
  return [
    img(`${product.seed}-1`, 900, 1125),
    img(`${product.seed}-2`, 900, 1125),
    img(`${product.seed}-3`, 900, 1125),
    img(`${product.seed}-4`, 900, 1125),
  ];
}

/**
 * Front + back photos for an "untouched" vintage shirt's detail page.
 */
export function getFrontBackImages(product) {
  return {
    front: img(`${product.seed}-front`, 900, 1125),
    back: img(`${product.seed}-back`, 900, 1125),
  };
}

/**
 * "Passport" data shown alongside every reimagined product.
 * Real values (manufacturer, origin, reimagined date) can be set per
 * product in PRODUCTS above — anything left unset falls back to a
 * sensible default here. Signature is a placeholder and does not need
 * to be a real signature.
 */
export function getPassportData(product) {
  return {
    objectNo: `#${String(product.id).padStart(4, "0")}`,
    title: product.name,
    originalObject: `Authentic ${product.club} football shirt`,
    manufacturer: product.manufacturer || "Adidas",
    origin: product.origin || "Italy",
    reimaginedDate: product.reimaginedDate || "May 2026",
    designer: "Rahab Musungu",
    edition: "1 of 1",
  };
}

export const ALL_CLUBS = [...new Set(PRODUCTS.map((p) => p.club))];

export const CATEGORY_FILTERS = [
  { slug: "tops", label: "Tops" },
  { slug: "dresses", label: "Dresses" },
  { slug: "swimwear", label: "Swimwear" },
  { slug: "underwear", label: "Underwear" },
  { slug: "dogwear", label: "Dogwear" },
  { slug: "accessories", label: "Accessories" },
];
