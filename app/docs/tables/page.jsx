"use client";

import { useRouter } from "next/navigation";

// Table design — column name, data type, size, constraints (PK/FK/NOT NULL/UNIQUE)

const tables = [
  {
    name: "CUSTOMERS",
    desc: "Stores the 5 demo users of the shop.",
    columns: [
      ["customer_id", "INTEGER",  "-",    "PK, NOT NULL"],
      ["name",        "VARCHAR", "100",   "NOT NULL"],
      ["email",       "VARCHAR", "100",   "NOT NULL, UNIQUE"],
      ["contact",     "VARCHAR", "20",    "NOT NULL"],
      ["address",     "VARCHAR", "255",   "NOT NULL"],
    ],
  },
  {
    name: "CATEGORIES",
    desc: "The 8 product categories.",
    columns: [
      ["category_id", "INTEGER", "-",     "PK, NOT NULL"],
      ["name",        "VARCHAR", "50",    "NOT NULL, UNIQUE"],
    ],
  },
  {
    name: "SELLERS",
    desc: "Sellers with their personal reputation rating used in ranking.",
    columns: [
      ["seller_id",     "INTEGER", "-",  "PK, NOT NULL"],
      ["name",          "VARCHAR", "100","NOT NULL"],
      ["seller_rating", "DECIMAL", "3,2","NOT NULL (1.0 – 5.0)"],
    ],
  },
  {
    name: "PRODUCTS",
    desc: "160 products across all 8 categories.",
    columns: [
      ["product_id",  "INTEGER", "-",    "PK, NOT NULL"],
      ["name",        "VARCHAR", "150",  "NOT NULL"],
      ["brand",       "VARCHAR", "80",   "NOT NULL"],
      ["category_id", "INTEGER", "-",    "FK → CATEGORIES, NOT NULL"],
      ["seller_id",   "INTEGER", "-",    "FK → SELLERS, NOT NULL"],
      ["price",       "DECIMAL", "10,2", "NOT NULL (INR ₹)"],
      ["dimensions",  "VARCHAR", "100",  "NULLABLE"],
      ["description", "VARCHAR", "255",  "NULLABLE"],
      ["image_url",   "VARCHAR", "255",  "NULLABLE"],
    ],
  },
  {
    name: "PRODUCT_KEYWORDS",
    desc: "Search keywords attached to each product (powers the search bar).",
    columns: [
      ["product_id", "INTEGER", "-",   "FK → PRODUCTS, NOT NULL"],
      ["keyword",    "VARCHAR", "50",  "NOT NULL, INDEXED"],
    ],
  },
  {
    name: "REVIEWS",
    desc: "Customer reviews — product rating is AVG(rating) on this table.",
    columns: [
      ["review_id",     "INTEGER", "-",   "PK, NOT NULL"],
      ["product_id",    "INTEGER", "-",   "FK → PRODUCTS, NOT NULL"],
      ["reviewer_name", "VARCHAR", "80",  "NOT NULL"],
      ["rating",        "DECIMAL", "2,1", "NOT NULL (1.0 – 5.0)"],
      ["comment",       "VARCHAR", "255", "NULLABLE"],
    ],
  },
  {
    name: "ORDERS",
    desc: "Orders placed by customers.",
    columns: [
      ["order_id",       "INTEGER", "-",  "PK, NOT NULL"],
      ["customer_id",    "INTEGER", "-",  "FK → CUSTOMERS, NOT NULL"],
      ["order_date",     "DATE",    "-",  "NOT NULL"],
      ["delivered_date", "DATE",    "-",  "NOT NULL"],
      ["status",         "VARCHAR", "20", "NOT NULL (Delivered)"],
    ],
  },
  {
    name: "ORDER_ITEMS",
    desc: "Line items belonging to each order.",
    columns: [
      ["order_item_id", "INTEGER", "-",    "PK, NOT NULL"],
      ["order_id",      "INTEGER", "-",    "FK → ORDERS, NOT NULL"],
      ["product_id",    "INTEGER", "-",    "FK → PRODUCTS, NOT NULL"],
      ["quantity",      "INTEGER", "-",    "NOT NULL"],
      ["unit_price",    "DECIMAL", "10,2", "NOT NULL"],
    ],
  },
];

export default function TableDesignPage() {
  const router = useRouter();
  return (
    <div className="doc-page">
      <span className="back-link" onClick={() => router.push("/")}>&larr; Back to home</span>
      <h1>Table Design</h1>
      <div className="doc-desc">
        Table design defines the structure of each table with attributes, data types,
        and constraints. It ensures data integrity and proper storage. For every table
        below we list the column name, data type, size, and its constraints
        (NOT NULL, UNIQUE, PK, FK).
      </div>

      {tables.map((t) => (
        <div className="td-card" key={t.name}>
          <h3>{t.name}</h3>
          <div style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>{t.desc}</div>
          <table className="td-table">
            <thead>
              <tr>
                <th>Column Name</th>
                <th>Data Type</th>
                <th>Size</th>
                <th>Constraints</th>
              </tr>
            </thead>
            <tbody>
              {t.columns.map((c, i) => (
                <tr key={i}>
                  <td>{c[0]}</td>
                  <td>{c[1]}</td>
                  <td>{c[2]}</td>
                  <td>{c[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
