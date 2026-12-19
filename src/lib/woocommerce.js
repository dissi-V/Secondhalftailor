/**
 * src/lib/woocommerce.js
 * -------------------------
 * Reads products from WooCommerce's public Store API.
 * No consumer key or secret is needed, so nothing sensitive
 * ends up in the browser. Only VITE_WC_URL is required, e.g.
 *   VITE_WC_URL=https://cms.secondhalftailor.com
 *
 * The Store API only returns published, publicly visible products.
 */

const WC_URL = import.meta.env.VITE_WC_URL;
const STORE_API = `${WC_URL}/wp-json/wc/store/v1`;

// Cache the in-flight request (the promise) so two components that ask
// for the same data at once only trigger one network call.
const cache = {};

function storeFetch(endpoint) {
  if (!cache[endpoint]) {
    // No custom headers on purpose: a plain GET is a "simple" request,
    // so the browser skips the CORS preflight check.
    cache[endpoint] = fetch(`${STORE_API}${endpoint}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Store API error: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .catch((err) => {
        delete cache[endpoint]; // don't cache failures
        throw err;
      });
  }
  return cache[endpoint];
}

/**
 * Store API prices are strings in the smallest currency unit
 * (e.g. "12900" with currency_minor_unit 2 means 129.00).
 */
function formatPrice(prices) {
  if (!prices || prices.price === "" || prices.price == null) return "—";
  const minor = Number(prices.currency_minor_unit ?? 2);
  const amount = Number(prices.price) / 10 ** minor;
  const text = Number.isInteger(amount) ? String(amount) : amount.toFixed(minor);
  const prefix = prices.currency_prefix ?? prices.currency_symbol ?? "";
  const suffix = prices.currency_suffix ?? "";
  return `${prefix}${text}${suffix}`;
}

/**
 * Pull a value out of a tag by its prefix.
 * e.g. tag slug "club-ac-milan" with prefix "club-" gives "Ac Milan".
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
 * Read a custom attribute (e.g. "Manufacturer") from a Store API product.
 * Store API attributes look like: { name: "Manufacturer", terms: [{ name: "Nike" }] }
 */
function getAttribute(wc, name) {
  const attr = (wc.attributes || []).find(
    (a) => a.name?.toLowerCase() === name.toLowerCase()
  );
  return attr?.terms?.[0]?.name || "";
}

/**
 * Convert a Store API product into the shape the React components expect.
 */
function mapProduct(wc) {
  const tags = wc.tags || [];
  const categories = wc.categories || [];
  const images = (wc.images || []).map((img) => img.src);

  return {
    id: wc.id,
    name: wc.name,
    price: formatPrice(wc.prices),
    image: images[0] || null,
    images,
    club: extractTag(tags, "club-") || "Unknown",
    status: extractTag(tags, "status-")?.toLowerCase() || "reimagined",
    featured: tags.some((t) => t.slug === "featured-18"),
    category: categories[0]?.slug || "tops",
    isInStock: wc.is_in_stock,
    isPurchasable: wc.is_purchasable,
    description: wc.description || "",
    shortDescription: wc.short_description || "",
    // Passport fields: add these as visible custom attributes in WooCommerce.
    // Left empty when missing so the passport row simply doesn't show.
    manufacturer: getAttribute(wc, "Manufacturer"),
    origin: getAttribute(wc, "Origin"),
    reimaginedDate: getAttribute(wc, "Reimagined Date"),
    // For untouched vintage shirts
    size: getAttribute(wc, "Size"),
    _raw: wc,
  };
}

/**
 * Fetch all published products. The Store API allows up to 100 per
 * page, so keep requesting pages until one comes back short.
 */
export async function fetchProducts() {
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await storeFetch(`/products?per_page=100&page=${page}`);
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all.map(mapProduct);
}

/**
 * Fetch a single product by ID.
 */
export async function fetchProduct(id) {
  const data = await storeFetch(`/products/${id}`);
  return mapProduct(data);
}

/**
 * Fetch all product categories.
 */
export async function fetchCategories() {
  const data = await storeFetch("/products/categories?per_page=100");
  return data.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    image: cat.image?.src || null,
    count: cat.count,
  }));
}