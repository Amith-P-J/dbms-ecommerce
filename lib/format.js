// Format a number as Indian Rupees with the ₹ symbol and comma grouping.
export function formatINR(amount) {
  if (amount == null || isNaN(amount)) return "₹0";
  const n = Number(amount);
  return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

// Format an ISO date (YYYY-MM-DD) into a friendly Indian-style date.
export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });
}

export function ratingStars(rating) {
  if (rating == null) return "No reviews yet";
  return `${rating.toFixed(1)} ★`;
}
