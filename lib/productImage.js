// Product image resolver.
//
// Strategy (in order):
//   1. If the DB row has image_url set, use it.
//   2. Otherwise look for a local file at /images/products/<id>.jpg
//      (drop your own JPGs into public/images/products/ — see README in
//      that folder). The card uses an <img onError> fallback so a missing
//      file silently falls through to step 3.
//   3. Final fallback: a crisp inline-SVG card showing the product name +
//      brand on a category-coloured gradient. Always accurate, never a
//      random photo, no humans.

const CATEGORY_GRADIENT = {
  1: ["#1e3a8a", "#3b82f6"], // Mobiles - blue
  2: ["#831843", "#ec4899"], // Fashion - pink
  3: ["#78350f", "#f59e0b"], // Everyday - amber
  4: ["#14532d", "#22c55e"], // Fresh - green
  5: ["#1e1b4b", "#6366f1"], // Electronics - indigo
  6: ["#581c87", "#a855f7"], // Beauty - purple
  7: ["#7c2d12", "#ea580c"], // Furniture - orange
  8: ["#0c4a6e", "#0ea5e9"], // Appliances - sky
};

function svgPlaceholder(p) {
  const [c1, c2] = CATEGORY_GRADIENT[p.category_id] || ["#0f3a4a", "#14b8a6"];
  const name = (p.name || "").slice(0, 42);
  const brand = p.brand || "";
  // word-wrap the name into 2 lines so long names render cleanly
  const words = name.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,0.10)"/>
    </pattern>
  </defs>
  <rect width="400" height="400" fill="url(#g)"/>
  <rect width="400" height="400" fill="url(#dots)"/>
  <rect x="20" y="20" width="360" height="360" rx="18" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
  <text x="200" y="180" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="28" font-weight="800" fill="#fff">${escape(line1)}</text>
  <text x="200" y="218" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="28" font-weight="800" fill="#fff">${escape(line2)}</text>
  <text x="200" y="270" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="16" font-weight="500" fill="rgba(255,255,255,0.85)">${escape(brand)}</text>
</svg>`;
  // encodeURIComponent handles unicode + quotes safely
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function productImageUrl(p) {
  if (!p) return "";
  if (p.image_url) return p.image_url;
  return `/images/products/${p.product_id}.jpg`;
}

// Used as the <img onError={...}> handler so a missing local file falls
// back to the SVG placeholder without console spam.
export function productImageFallback(p) {
  return svgPlaceholder(p);
}
