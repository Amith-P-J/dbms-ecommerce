"use client";

import { useRouter } from "next/navigation";

// Chen-notation ER diagram for the project.
// Rectangle = entity, Diamond = relationship, Ellipse = attribute,
// Underlined attribute = primary key, Double line = total participation,
// Dashed ellipse = derived attribute, Double ellipse = multivalued attribute.
//
// Layout: 8 entities arranged so attributes never overlap relationships.
//   Top row (left → right):
//     CUSTOMERS — PLACES — ORDERS — CONTAINS — ORDER_ITEMS — REFERS_TO — PRODUCTS — SOLD_BY — SELLERS
//   Below PRODUCTS, fanning down-left:
//     PRODUCTS → BELONGS_TO → CATEGORIES
//     PRODUCTS → HAS → REVIEWS
//     PRODUCTS → HAS → PRODUCT_KEYWORDS

export default function ERDiagramPage() {
  const router = useRouter();
  return (
    <div className="doc-page">
      <span className="back-link" onClick={() => router.push("/")}>&larr; Back to home</span>
      <h1>Entity–Relationship Diagram</h1>
      <div className="doc-desc">
        The ER diagram represents entities, attributes, and relationships in a graphical form.
        Rectangles are entities, diamonds are relationships, ellipses are attributes, underlined
        attributes are primary keys, a double line on a relationship edge indicates total
        participation, a dashed ellipse is a derived attribute, and a double ellipse is a
        multivalued attribute. Cardinalities are labelled next to each relationship edge.
      </div>

      <div className="diagram-box">
        <svg viewBox="0 0 1620 1120" width="100%" style={{ maxWidth: 1620 }}>

          {/* ============================================================
              MAIN ROW OF ENTITIES (y ≈ 480)
              ============================================================ */}

          {/* CUSTOMERS */}
          <Entity x={70}   y={480} w={160} label="CUSTOMERS" />
          {/* ORDERS */}
          <Entity x={420}  y={480} w={150} label="ORDERS" />
          {/* ORDER_ITEMS */}
          <Entity x={760}  y={480} w={170} label="ORDER_ITEMS" />
          {/* PRODUCTS */}
          <Entity x={1110} y={480} w={160} label="PRODUCTS" />
          {/* SELLERS */}
          <Entity x={1450} y={480} w={140} label="SELLERS" />

          {/* ============================================================
              BOTTOM ENTITIES
              ============================================================ */}

          {/* CATEGORIES (below PRODUCTS) */}
          <Entity x={1110} y={780} w={160} label="CATEGORIES" />
          {/* REVIEWS */}
          <Entity x={780}  y={870} w={170} label="REVIEWS" />
          {/* PRODUCT_KEYWORDS */}
          <Entity x={420}  y={870} w={200} label="PRODUCT_KEYWORDS" labelSize={12} />

          {/* ============================================================
              TOP-ROW RELATIONSHIPS
              ============================================================ */}

          {/* PLACES diamond */}
          <Diamond cx={300} cy={510} label1="PLACES" />
          {/* CUSTOMERS → PLACES (single) */}
          <line x1="230" y1="510" x2="265" y2="510" stroke="#000" strokeWidth="2" />
          <text x="240" y="500" fontSize="14" fontWeight="700">1</text>
          {/* PLACES → ORDERS (double = total participation on ORDERS) */}
          <line x1="335" y1="507" x2="420" y2="507" stroke="#000" strokeWidth="2" />
          <line x1="335" y1="513" x2="420" y2="513" stroke="#000" strokeWidth="2" />
          <text x="395" y="500" fontSize="14" fontWeight="700">N</text>

          {/* CONTAINS diamond */}
          <Diamond cx={665} cy={510} label1="CON-" label2="TAINS" />
          {/* ORDERS → CONTAINS (double) */}
          <line x1="570" y1="507" x2="630" y2="507" stroke="#000" strokeWidth="2" />
          <line x1="570" y1="513" x2="630" y2="513" stroke="#000" strokeWidth="2" />
          <text x="585" y="500" fontSize="14" fontWeight="700">1</text>
          {/* CONTAINS → ORDER_ITEMS (double) */}
          <line x1="700" y1="507" x2="760" y2="507" stroke="#000" strokeWidth="2" />
          <line x1="700" y1="513" x2="760" y2="513" stroke="#000" strokeWidth="2" />
          <text x="735" y="500" fontSize="14" fontWeight="700">N</text>

          {/* REFERS_TO diamond */}
          <Diamond cx={1020} cy={510} label1="REFERS" label2="TO" />
          {/* ORDER_ITEMS → REFERS_TO (double) */}
          <line x1="930" y1="507" x2="985" y2="507" stroke="#000" strokeWidth="2" />
          <line x1="930" y1="513" x2="985" y2="513" stroke="#000" strokeWidth="2" />
          <text x="945" y="500" fontSize="14" fontWeight="700">N</text>
          {/* REFERS_TO → PRODUCTS (single) */}
          <line x1="1055" y1="510" x2="1110" y2="510" stroke="#000" strokeWidth="2" />
          <text x="1080" y="500" fontSize="14" fontWeight="700">1</text>

          {/* SOLD_BY diamond */}
          <Diamond cx={1360} cy={510} label1="SOLD" label2="BY" />
          {/* PRODUCTS → SOLD_BY (double = total) */}
          <line x1="1270" y1="507" x2="1325" y2="507" stroke="#000" strokeWidth="2" />
          <line x1="1270" y1="513" x2="1325" y2="513" stroke="#000" strokeWidth="2" />
          <text x="1285" y="500" fontSize="14" fontWeight="700">N</text>
          {/* SOLD_BY → SELLERS (single) */}
          <line x1="1395" y1="510" x2="1450" y2="510" stroke="#000" strokeWidth="2" />
          <text x="1415" y="500" fontSize="14" fontWeight="700">1</text>

          {/* ============================================================
              VERTICAL RELATIONSHIPS (PRODUCTS → bottom entities)
              ============================================================ */}

          {/* BELONGS_TO diamond directly under PRODUCTS */}
          <Diamond cx={1190} cy={680} label1="BELONGS" label2="TO" w={70} h={32} fontSize={11} />
          {/* PRODUCTS → BELONGS_TO (double = total) */}
          <line x1="1187" y1="540" x2="1187" y2="648" stroke="#000" strokeWidth="2" />
          <line x1="1193" y1="540" x2="1193" y2="648" stroke="#000" strokeWidth="2" />
          <text x="1200" y="600" fontSize="14" fontWeight="700">N</text>
          {/* BELONGS_TO → CATEGORIES (single) */}
          <line x1="1190" y1="712" x2="1190" y2="780" stroke="#000" strokeWidth="2" />
          <text x="1200" y="755" fontSize="14" fontWeight="700">1</text>

          {/* HAS_REVIEWS diamond */}
          <Diamond cx={950} cy={700} label1="HAS" w={55} h={32} fontSize={12} />
          {/* PRODUCTS → HAS_REVIEWS (single) */}
          <line x1="1115" y1="540" x2="985" y2="685" stroke="#000" strokeWidth="2" />
          <text x="1075" y="615" fontSize="14" fontWeight="700">1</text>
          {/* HAS_REVIEWS → REVIEWS (double) */}
          <line x1="918" y1="717" x2="855" y2="870" stroke="#000" strokeWidth="2" />
          <line x1="923" y1="719" x2="860" y2="872" stroke="#000" strokeWidth="2" />
          <text x="870" y="800" fontSize="14" fontWeight="700">N</text>

          {/* HAS_KEYWORDS diamond */}
          <Diamond cx={680} cy={700} label1="HAS" w={55} h={32} fontSize={12} />
          {/* PRODUCTS → HAS_KEYWORDS (single) — long diagonal */}
          <line x1="1110" y1="540" x2="715" y2="685" stroke="#000" strokeWidth="2" />
          <text x="900" y="595" fontSize="14" fontWeight="700">1</text>
          {/* HAS_KEYWORDS → PRODUCT_KEYWORDS (double) */}
          <line x1="660" y1="717" x2="535" y2="870" stroke="#000" strokeWidth="2" />
          <line x1="664" y1="720" x2="539" y2="873" stroke="#000" strokeWidth="2" />
          <text x="565" y="800" fontSize="14" fontWeight="700">N</text>

          {/* ============================================================
              ATTRIBUTES — placed only where they cannot collide
              ============================================================ */}

          {/* ---------- CUSTOMERS ---------- */}
          <Attr cx={60}  cy={370} label="customer_id" pk />
          <line x1="80"  y1="385" x2="120" y2="480" stroke="#000" />
          <Attr cx={150} cy={335} label="name" />
          <line x1="150" y1="350" x2="150" y2="480" stroke="#000" />
          <Attr cx={250} cy={370} label="email" />
          <line x1="240" y1="385" x2="190" y2="480" stroke="#000" />
          <Attr cx={70}  cy={620} label="contact" />
          <line x1="100" y1="608" x2="125" y2="540" stroke="#000" />
          <Attr cx={190} cy={645} label="address" />
          <line x1="180" y1="628" x2="170" y2="540" stroke="#000" />

          {/* ---------- ORDERS ---------- */}
          <Attr cx={400} cy={355} label="order_id" pk />
          <line x1="420" y1="370" x2="450" y2="480" stroke="#000" />
          <Attr cx={495} cy={325} label="order_date" />
          <line x1="495" y1="343" x2="490" y2="480" stroke="#000" />
          <Attr cx={595} cy={355} label="delivered_date" />
          <line x1="585" y1="370" x2="535" y2="480" stroke="#000" />
          <Attr cx={495} cy={620} label="status" />
          <line x1="495" y1="603" x2="495" y2="540" stroke="#000" />

          {/* ---------- ORDER_ITEMS ---------- */}
          <Attr cx={755} cy={355} label="order_item_id" pk />
          <line x1="775" y1="370" x2="800" y2="480" stroke="#000" />
          <Attr cx={855} cy={325} label="quantity" />
          <line x1="855" y1="343" x2="845" y2="480" stroke="#000" />
          <Attr cx={945} cy={355} label="unit_price" />
          <line x1="935" y1="370" x2="895" y2="480" stroke="#000" />

          {/* ---------- PRODUCTS ---------- */}
          <Attr cx={1095} cy={355} label="product_id" pk />
          <line x1="1115" y1="370" x2="1140" y2="480" stroke="#000" />
          <Attr cx={1190} cy={325} label="name" />
          <line x1="1190" y1="343" x2="1190" y2="480" stroke="#000" />
          <Attr cx={1285} cy={355} label="brand" />
          <line x1="1275" y1="370" x2="1240" y2="480" stroke="#000" />
          <Attr cx={1335} cy={420} label="price" />
          <line x1="1308" y1="430" x2="1265" y2="485" stroke="#000" />
          <Attr cx={1015} cy={415} label="description" />
          <line x1="1050" y1="425" x2="1115" y2="485" stroke="#000" />
          {/* derived avg_rating */}
          <Attr cx={935}  cy={365} label="avg_rating" derived />
          <line x1="970"  y1="378" x2="1108" y2="485" stroke="#000" strokeDasharray="4 3" />

          {/* ---------- SELLERS ---------- */}
          <Attr cx={1530} cy={355} label="seller_id" pk />
          <line x1="1525" y1="370" x2="1510" y2="480" stroke="#000" />
          <Attr cx={1500} cy={620} label="name" />
          <line x1="1500" y1="603" x2="1500" y2="540" stroke="#000" />
          <Attr cx={1580} cy={400} label="seller_rating" />
          <line x1="1565" y1="412" x2="1545" y2="480" stroke="#000" />

          {/* ---------- CATEGORIES ---------- */}
          <Attr cx={1100} cy={905} label="category_id" pk />
          <line x1="1130" y1="892" x2="1160" y2="840" stroke="#000" />
          <Attr cx={1290} cy={905} label="name" />
          <line x1="1265" y1="892" x2="1230" y2="840" stroke="#000" />

          {/* ---------- REVIEWS ---------- */}
          <Attr cx={730}  cy={1020} label="review_id" pk />
          <line x1="760"  y1="1005" x2="810" y2="930" stroke="#000" />
          <Attr cx={840}  cy={1050} label="reviewer_name" />
          <line x1="845"  y1="1033" x2="855" y2="930" stroke="#000" />
          <Attr cx={945}  cy={1020} label="rating" />
          <line x1="930"  y1="1005" x2="900" y2="930" stroke="#000" />
          <Attr cx={1050} cy={985}  label="comment" />
          <line x1="1010" y1="985"  x2="950" y2="930" stroke="#000" />

          {/* ---------- PRODUCT_KEYWORDS ---------- */}
          {/* multivalued = double ellipse */}
          <ellipse cx={490} cy={1020} rx={62} ry={22} fill="#fff" stroke="#000" strokeWidth="2" />
          <ellipse cx={490} cy={1020} rx={56} ry={17} fill="#fff" stroke="#000" strokeWidth="1" />
          <text x={490} y={1024} textAnchor="middle" fontSize="13">{"{ keyword }"}</text>
          <line x1="510" y1="1000" x2="540" y2="930" stroke="#000" />

        </svg>
      </div>

      <div className="legend">
        <strong>Cardinalities:</strong>{" "}
        PLACES (CUSTOMERS : ORDERS) = <b>1 : N</b> &nbsp;·&nbsp;
        CONTAINS (ORDERS : ORDER_ITEMS) = <b>1 : N</b> &nbsp;·&nbsp;
        REFERS TO (ORDER_ITEMS : PRODUCTS) = <b>N : 1</b> &nbsp;·&nbsp;
        BELONGS TO (PRODUCTS : CATEGORIES) = <b>N : 1</b> &nbsp;·&nbsp;
        SOLD BY (PRODUCTS : SELLERS) = <b>N : 1</b> &nbsp;·&nbsp;
        HAS (PRODUCTS : REVIEWS) = <b>1 : N</b> &nbsp;·&nbsp;
        HAS (PRODUCTS : PRODUCT_KEYWORDS) = <b>1 : N</b>
      </div>
    </div>
  );
}

/* ---------- Reusable SVG primitives ---------- */

function Entity({ x, y, w, h = 60, label, labelSize = 15 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#eaeaea" stroke="#000" strokeWidth="2" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize={labelSize} fontWeight="700">
        {label}
      </text>
    </g>
  );
}

function Diamond({ cx, cy, label1, label2, w = 70, h = 35, fontSize = 12 }) {
  const points = `${cx - w},${cy} ${cx},${cy - h} ${cx + w},${cy} ${cx},${cy + h}`;
  return (
    <g>
      <polygon points={points} fill="#eaeaea" stroke="#000" strokeWidth="2" />
      {label2 ? (
        <>
          <text x={cx} y={cy - 2}  textAnchor="middle" fontSize={fontSize} fontWeight="700">{label1}</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fontSize={fontSize} fontWeight="700">{label2}</text>
        </>
      ) : (
        <text x={cx} y={cy + 5} textAnchor="middle" fontSize={fontSize} fontWeight="700">{label1}</text>
      )}
    </g>
  );
}

function Attr({ cx, cy, label, pk = false, derived = false }) {
  const rx = Math.max(38, label.length * 4 + 12);
  return (
    <g>
      <ellipse
        cx={cx} cy={cy} rx={rx} ry={18}
        fill="#fff" stroke="#000" strokeWidth={derived ? 1 : 1.5}
        strokeDasharray={derived ? "4 3" : undefined}
      />
      <text
        x={cx} y={cy + 4} textAnchor="middle"
        fontSize="12"
        fontStyle={derived ? "italic" : "normal"}
        textDecoration={pk ? "underline" : "none"}
      >
        {label}
      </text>
    </g>
  );
}
