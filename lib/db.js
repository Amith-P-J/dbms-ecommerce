// Loads sql.js (SQLite WASM) in the browser, runs schema.sql,
// then seeds the in-memory database from lib/seedData.js.
//
// The DB is snapshotted to localStorage after every mutation so that
// orders placed in the cart persist across page reloads.

import {
  customers, categories, sellers, products,
  generateReviews, generateKeywords, seededOrders
} from "./seedData";

const STORAGE_KEY = "dbms_project_db_v1";

let _db = null;
let _dbPromise = null;

export function getDb() {
  if (!_dbPromise) _dbPromise = createDb();
  return _dbPromise;
}

// Export the current DB to localStorage. Call this after INSERT/UPDATE/DELETE.
export function saveDb() {
  if (!_db || typeof window === "undefined") return;
  try {
    const bytes = _db.export();              // Uint8Array — full SQLite file
    // base64 encode so it fits in localStorage (string)
    let binary = "";
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    window.localStorage.setItem(STORAGE_KEY, window.btoa(binary));
  } catch (e) {
    console.warn("saveDb failed:", e);
  }
}

// Wipe the persisted DB and reload a fresh seeded copy (useful for demos).
export function resetDb() {
  if (typeof window !== "undefined") window.localStorage.removeItem(STORAGE_KEY);
  _db = null;
  _dbPromise = null;
  if (typeof window !== "undefined") window.location.reload();
}

async function waitForSqlJs() {
  // sql.js is loaded via a <script> tag in app/layout.jsx, which exposes
  // window.initSqlJs. Wait for it to become available.
  for (let i = 0; i < 100; i++) {
    if (typeof window !== "undefined" && window.initSqlJs) return window.initSqlJs;
    await new Promise((r) => setTimeout(r, 50));
  }
  throw new Error("sql.js failed to load from CDN");
}

async function createDb() {
  const initSqlJs = await waitForSqlJs();
  const SQL = await initSqlJs({
    locateFile: (file) => `https://sql.js.org/dist/${file}`,
  });

  // 0. If we already have a persisted DB snapshot, load it and skip seeding.
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const binary = window.atob(saved);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        _db = new SQL.Database(bytes);
        return _db;
      } catch (e) {
        console.warn("failed to restore DB, reseeding:", e);
      }
    }
  }

  const db = new SQL.Database();
  _db = db;

  // 1. Schema
  const schemaResp = await fetch("/db/schema.sql");
  const schemaSql = await schemaResp.text();
  db.run(schemaSql);

  // 2. Seed -- transactional for speed
  db.run("BEGIN;");

  const insertMany = (sql, rows) => {
    const stmt = db.prepare(sql);
    for (const r of rows) stmt.run(r);
    stmt.free();
  };

  insertMany(
    "INSERT INTO customers(customer_id,name,email,contact,address) VALUES (?,?,?,?,?)",
    customers
  );
  insertMany(
    "INSERT INTO categories(category_id,name) VALUES (?,?)",
    categories
  );
  insertMany(
    "INSERT INTO sellers(seller_id,name,seller_rating) VALUES (?,?,?)",
    sellers
  );
  insertMany(
    "INSERT INTO products(product_id,name,brand,category_id,seller_id,price,dimensions,description) VALUES (?,?,?,?,?,?,?,?)",
    products
  );

  insertMany(
    "INSERT INTO product_keywords(product_id,keyword) VALUES (?,?)",
    generateKeywords()
  );

  insertMany(
    "INSERT INTO reviews(review_id,product_id,reviewer_name,rating,comment) VALUES (?,?,?,?,?)",
    generateReviews()
  );

  // Pre-seeded orders (so each user has buying history)
  const orderStmt = db.prepare(
    "INSERT INTO orders(order_id,customer_id,order_date,delivered_date,status) VALUES (?,?,?,?,?)"
  );
  const itemStmt = db.prepare(
    "INSERT INTO order_items(order_id,product_id,quantity,unit_price) VALUES (?,?,?,(SELECT price FROM products WHERE product_id=?))"
  );
  for (const o of seededOrders) {
    const [oid, cid, od, dd, status, items] = o;
    orderStmt.run([oid, cid, od, dd, status]);
    for (const [pid, qty] of items) itemStmt.run([oid, pid, qty, pid]);
  }
  orderStmt.free();
  itemStmt.free();

  db.run("COMMIT;");

  // Save the freshly seeded DB so subsequent loads are instant.
  saveDb();
  return db;
}

// Helper: run a SELECT and return rows as plain JS objects.
export function selectAll(db, sql, params = {}) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows;
}

// Helper: run a single-row SELECT.
export function selectOne(db, sql, params = {}) {
  const rows = selectAll(db, sql, params);
  return rows[0] || null;
}

// Helper: run an INSERT/UPDATE/DELETE.
export function exec(db, sql, params = {}) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  stmt.step();
  stmt.free();
}
