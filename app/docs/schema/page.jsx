"use client";

import { useRouter } from "next/navigation";

// Relational schema: table-boxes with FK→PK arrows.
// Rewritten for clarity: larger text, coloured arrows, clean routing.

const HEADER_H = 36;
const ROW_H = 28;
const PAD = 16;

function rowY(tableY, i) {
  return tableY + HEADER_H + i * ROW_H + ROW_H / 2 + 2;
}

// Each arrow gets its own colour so crossings are distinguishable.
const ARROW_COLORS = [
  "#2563eb", // blue
  "#dc2626", // red
  "#16a34a", // green
  "#9333ea", // purple
  "#ea580c", // orange
  "#0891b2", // cyan
  "#be185d", // pink
];

function Table({ x, y, w, title, attrs }) {
  const h = HEADER_H + attrs.length * ROW_H + 10;
  return (
    <g>
      {/* shadow */}
      <rect x={x + 3} y={y + 3} width={w} height={h} rx="6" fill="rgba(0,0,0,0.08)" />
      {/* body */}
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" stroke="#0f3a4a" strokeWidth="2.5" />
      {/* header */}
      <rect x={x} y={y} width={w} height={HEADER_H} rx="6" fill="#0f3a4a" />
      {/* square-off bottom corners of header */}
      <rect x={x} y={y + HEADER_H - 8} width={w} height={8} fill="#0f3a4a" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="16" fontWeight="800"
            fill="#fff" fontFamily="Inter, Arial, sans-serif">
        {title}
      </text>
      {attrs.map((a, i) => {
        const ty = y + HEADER_H + (i + 1) * ROW_H - 5;
        return (
          <text key={i} x={x + PAD} y={ty}
            fontSize="15"
            fontFamily="'Courier New', monospace"
            fontWeight={a.pk || a.fk ? 700 : 400}
            fill={a.fk ? "#b8860b" : "#1e293b"}
            textDecoration={a.pk ? "underline" : "none"}>
            {a.name}
          </text>
        );
      })}
    </g>
  );
}

export default function RelationalSchemaPage() {
  const router = useRouter();

  // Layout coordinates — generous spacing
  const R1Y = 80;   // row 1 top
  const R2Y = 600;  // row 2 top

  const T = {
    customers:     { x: 40,   y: R1Y, w: 240 },
    orders:        { x: 400,  y: R1Y, w: 240 },
    order_items:   { x: 760,  y: R1Y, w: 240 },
    products:      { x: 1120, y: R1Y, w: 260 },
    prod_kw:       { x: 40,   y: R2Y, w: 240 },
    reviews:       { x: 400,  y: R2Y, w: 240 },
    categories:    { x: 760,  y: R2Y, w: 240 },
    sellers:       { x: 1120, y: R2Y, w: 260 },
  };

  return (
    <div className="doc-page">
      <span className="back-link" onClick={() => router.push("/")}>&larr; Back to home</span>
      <h1>Relational Schema</h1>
      <div className="doc-desc">
        The relational schema represents the database in table format derived from the ER model.
        Each box is a table with its attributes; primary keys are <u>underlined</u>; foreign keys are
        shown in <span style={{ color: "#b8860b", fontWeight: 700 }}>gold</span>. Coloured arrows
        connect each foreign key to the primary key it references, enforcing referential integrity.
      </div>

      <div className="diagram-box" style={{ background: "#f8fafc" }}>
        <svg viewBox="0 0 1520 1000" width="100%" style={{ maxWidth: 1520, display: "block" }}>
          <defs>
            {ARROW_COLORS.map((c, i) => (
              <marker key={i} id={`arr${i}`} markerWidth="12" markerHeight="12"
                      refX="10" refY="6" orient="auto">
                <path d="M0,0 L12,6 L0,12 Z" fill={c} />
              </marker>
            ))}
          </defs>

          {/* ──── ROW 1: customers → orders → order_items → products ──── */}

          <Table {...T.customers} title="customers" attrs={[
            { name: "customer_id", pk: true },
            { name: "name" },
            { name: "email" },
            { name: "contact" },
            { name: "address" },
          ]} />

          <Table {...T.orders} title="orders" attrs={[
            { name: "order_id", pk: true },
            { name: "customer_id", fk: true },
            { name: "order_date" },
            { name: "delivered_date" },
            { name: "status" },
          ]} />

          <Table {...T.order_items} title="order_items" attrs={[
            { name: "order_item_id", pk: true },
            { name: "order_id", fk: true },
            { name: "product_id", fk: true },
            { name: "quantity" },
            { name: "unit_price" },
          ]} />

          <Table {...T.products} title="products" attrs={[
            { name: "product_id", pk: true },
            { name: "name" },
            { name: "brand" },
            { name: "category_id", fk: true },
            { name: "seller_id", fk: true },
            { name: "price" },
            { name: "dimensions" },
            { name: "description" },
            { name: "image_url" },
          ]} />

          {/* ──── ROW 2: product_keywords, reviews, categories, sellers ──── */}

          <Table {...T.prod_kw} title="product_keywords" attrs={[
            { name: "product_id", fk: true },
            { name: "keyword" },
          ]} />

          <Table {...T.reviews} title="reviews" attrs={[
            { name: "review_id", pk: true },
            { name: "product_id", fk: true },
            { name: "reviewer_name" },
            { name: "rating" },
            { name: "comment" },
          ]} />

          <Table {...T.categories} title="categories" attrs={[
            { name: "category_id", pk: true },
            { name: "name" },
          ]} />

          <Table {...T.sellers} title="sellers" attrs={[
            { name: "seller_id", pk: true },
            { name: "name" },
            { name: "seller_rating" },
          ]} />

          {/* ════════════════════════════════════════════════════════════
              FK → PK ARROWS  (each a distinct colour)
              ════════════════════════════════════════════════════════════ */}

          {/* 1. orders.customer_id (row 1) → customers.customer_id (row 0)  — BLUE */}
          <path
            d={`M ${T.orders.x},${rowY(R1Y, 1)}
                L ${T.customers.x + T.customers.w + 15},${rowY(R1Y, 1)}
                L ${T.customers.x + T.customers.w + 15},${rowY(R1Y, 0)}
                L ${T.customers.x + T.customers.w},${rowY(R1Y, 0)}`}
            fill="none" stroke={ARROW_COLORS[0]} strokeWidth="2.5" markerEnd="url(#arr0)"
            strokeLinejoin="round"
          />
          <text x={(T.orders.x + T.customers.x + T.customers.w) / 2}
                y={rowY(R1Y, 1) - 6}
                fontSize="11" fill={ARROW_COLORS[0]} textAnchor="middle" fontWeight="600">
            customer_id
          </text>

          {/* 2. order_items.order_id (row 1) → orders.order_id (row 0)  — RED */}
          <path
            d={`M ${T.order_items.x},${rowY(R1Y, 1)}
                L ${T.orders.x + T.orders.w + 15},${rowY(R1Y, 1)}
                L ${T.orders.x + T.orders.w + 15},${rowY(R1Y, 0)}
                L ${T.orders.x + T.orders.w},${rowY(R1Y, 0)}`}
            fill="none" stroke={ARROW_COLORS[1]} strokeWidth="2.5" markerEnd="url(#arr1)"
            strokeLinejoin="round"
          />
          <text x={(T.order_items.x + T.orders.x + T.orders.w) / 2}
                y={rowY(R1Y, 1) - 6}
                fontSize="11" fill={ARROW_COLORS[1]} textAnchor="middle" fontWeight="600">
            order_id
          </text>

          {/* 3. order_items.product_id (row 2) → products.product_id (row 0)  — GREEN */}
          <path
            d={`M ${T.order_items.x + T.order_items.w},${rowY(R1Y, 2)}
                L ${T.products.x - 15},${rowY(R1Y, 2)}
                L ${T.products.x - 15},${rowY(R1Y, 0)}
                L ${T.products.x},${rowY(R1Y, 0)}`}
            fill="none" stroke={ARROW_COLORS[2]} strokeWidth="2.5" markerEnd="url(#arr2)"
            strokeLinejoin="round"
          />
          <text x={(T.order_items.x + T.order_items.w + T.products.x) / 2}
                y={rowY(R1Y, 2) - 6}
                fontSize="11" fill={ARROW_COLORS[2]} textAnchor="middle" fontWeight="600">
            product_id
          </text>

          {/* 4. products.category_id (row 3) → categories.category_id (row 0)  — PURPLE */}
          <path
            d={`M ${T.products.x},${rowY(R1Y, 3)}
                L ${T.products.x - 40},${rowY(R1Y, 3)}
                L ${T.products.x - 40},${R2Y - 20}
                L ${T.categories.x + T.categories.w / 2},${R2Y - 20}
                L ${T.categories.x + T.categories.w / 2},${R2Y}`}
            fill="none" stroke={ARROW_COLORS[3]} strokeWidth="2.5" markerEnd="url(#arr3)"
            strokeLinejoin="round"
          />
          <text x={T.products.x - 50} y={(rowY(R1Y, 3) + R2Y) / 2}
                fontSize="11" fill={ARROW_COLORS[3]} fontWeight="600"
                textAnchor="end" dominantBaseline="middle">
            category_id
          </text>

          {/* 5. products.seller_id (row 4) → sellers.seller_id (row 0)  — ORANGE */}
          <path
            d={`M ${T.products.x + T.products.w / 2},${rowY(R1Y, 4) + ROW_H * 4 + 20}
                L ${T.products.x + T.products.w / 2},${R2Y - 40}
                L ${T.sellers.x + T.sellers.w / 2},${R2Y - 40}
                L ${T.sellers.x + T.sellers.w / 2},${R2Y}`}
            fill="none" stroke={ARROW_COLORS[4]} strokeWidth="2.5" markerEnd="url(#arr4)"
            strokeLinejoin="round"
          />
          <text x={(T.products.x + T.products.w / 2 + T.sellers.x + T.sellers.w / 2) / 2}
                y={R2Y - 46}
                fontSize="11" fill={ARROW_COLORS[4]} textAnchor="middle" fontWeight="600">
            seller_id
          </text>

          {/* 6. product_keywords.product_id (row 0) → products.product_id (row 0)  — CYAN */}
          <path
            d={`M ${T.prod_kw.x + T.prod_kw.w / 2},${R2Y}
                L ${T.prod_kw.x + T.prod_kw.w / 2},${R2Y - 55}
                L ${T.products.x + T.products.w + 25},${R2Y - 55}
                L ${T.products.x + T.products.w + 25},${rowY(R1Y, 0)}
                L ${T.products.x + T.products.w},${rowY(R1Y, 0)}`}
            fill="none" stroke={ARROW_COLORS[5]} strokeWidth="2.5" markerEnd="url(#arr5)"
            strokeLinejoin="round"
          />
          <text x={T.prod_kw.x + T.prod_kw.w / 2 + 10} y={R2Y - 60}
                fontSize="11" fill={ARROW_COLORS[5]} fontWeight="600">
            product_id (keywords)
          </text>

          {/* 7. reviews.product_id (row 1) → products.product_id (row 0)  — PINK */}
          <path
            d={`M ${T.reviews.x + T.reviews.w / 2},${R2Y}
                L ${T.reviews.x + T.reviews.w / 2},${R2Y - 75}
                L ${T.products.x + T.products.w + 45},${R2Y - 75}
                L ${T.products.x + T.products.w + 45},${rowY(R1Y, 0) + 10}
                L ${T.products.x + T.products.w},${rowY(R1Y, 0) + 10}`}
            fill="none" stroke={ARROW_COLORS[6]} strokeWidth="2.5" markerEnd="url(#arr6)"
            strokeLinejoin="round"
          />
          <text x={T.reviews.x + T.reviews.w / 2 + 10} y={R2Y - 80}
                fontSize="11" fill={ARROW_COLORS[6]} fontWeight="600">
            product_id (reviews)
          </text>

        </svg>
      </div>

      <div className="legend">
        <strong>Legend:</strong>{" "}
        Dark header = table name &nbsp;·&nbsp;
        <u>underlined</u> = Primary Key (PK) &nbsp;·&nbsp;
        <span style={{ color: "#b8860b", fontWeight: 700 }}>gold text</span> = Foreign Key (FK) &nbsp;·&nbsp;
        Coloured arrows = FK → PK reference (referential integrity) &nbsp;·&nbsp;
        Arrow labels indicate the FK column name
      </div>
    </div>
  );
}
