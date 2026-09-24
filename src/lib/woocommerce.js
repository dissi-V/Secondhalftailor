/**
 * src/lib/woocommerce.js
 * -------------------------
 * All WooCommerce API calls live here.
 * Components never fetch directly — they import from here.
 * When you move to real hosting later, only VITE_WC_URL changes.
 */

const WC_URL = import.meta.env.VITE_WC_URL;
const KEY = import.meta.env.VITE_WC_CONSUMER_KEY;
const SECRET = import.meta.env.VITE_WC_CONSUMER_SECRET;

// Basic Auth header — more reliable than query params in LocalWP
const AUTH_HEADER = "Basic " + btoa(`${KEY}:${SECRET}`);

/**
 * Core fetch wrapper — adds auth header, handles errors.
 */
async function wcFetch(endpoint) {
  const res = await fetch(`${WC_URL}/wp-json/wc/v3${endpoint}`, {
    headers: {
      Authorization: AUTH_HEADER,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    throw new Error(`WooCommerce API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

/**
 * Extract a tag value by prefix from a WooCommerce product's tags array.
 * e.g. extractTag(tags, "club-") → "Arsenal"
 *      extractTag(tags, "status-") → "reimagined"
 */
function extractTag(tags, prefix) {
  const match = tags.find((t) => t.slug.startsWith(prefix));
  if (!match) return null;
  return match.slug
    .replace(prefix, "")
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Map a raw WooCommerce product object to the shape your
 * React components expect (matching your shopProducts.js structure).
 */
function mapProduct(wc) {
  const tags = wc.tags || [];
  const categories = wc.categories || [];

  return {
    id: wc.id,
    name: wc.name,
    price: wc.price ? `€${wc.price}` : "—",
    // First product image, fallback to placeholder
    image: wc.images?.[0]?.src || null,
    // All product images (for gallery on product detail page)
    images: wc.images?.map((img) => img.src) || [],
    // Club extracted from e.g. "club-arsenal" tag → "Arsenal"
    club: extractTag(tags, "club-") || "Unknown",
    // Status extracted from "status-reimagined" or "status-untouched"
    status: extractTag(tags, "status-")?.toLowerCase() || "reimagined",
    // Featured: does it have the "featured-18" tag?
    featured: tags.some((t) => t.slug === "featured-18"),
    // Category slug (first category assigned)
    category: categories?.[0]?.slug || "tops",
    // Stock quantity — 1 means "one of one"
    stockQuantity: wc.stock_quantity,
    // Raw description from WooCommerce (Rahab's written content)
    description: wc.description || "",
    shortDescription: wc.short_description || "",
    // Passport fields (set as custom attributes in WooCommerce)
    manufacturer: wc.attributes?.find((a) => a.name === "Manufacturer")?.options?.[0] || "Adidas",
    origin: wc.attributes?.find((a) => a.name === "Origin")?.options?.[0] || "",
    reimaginedDate: wc.attributes?.find((a) => a.name === "Reimagined Date")?.options?.[0] || "",
    // Size — for untouched vintage shirts
    size: wc.attributes?.find((a) => a.name === "Size")?.options?.[0] || "",
    // Keep the raw WC data accessible if needed
    _raw: wc,
  };
}

/**
 * Fetch all products from WooCommerce.
 * WC paginates at 10 by default — we request 100 to get everything.
 * Increase per_page or add pagination logic if catalog grows past 100.
 */
export async function fetchProducts() {
  const data = await wcFetch("/products?per_page=100&status=publish");
  return data.map(mapProduct);
}

/**
 * Fetch a single product by ID.
 */
export async function fetchProduct(id) {
  const data = await wcFetch(`/products/${id}`);
  return mapProduct(data);
}

/**
 * Fetch all product categories from WooCommerce.
 */
export async function fetchCategories() {
  const data = await wcFetch("/products/categories?per_page=100");
  return data.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    image: cat.image?.src || null,
    count: cat.count,
  }));
}
