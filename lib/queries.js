// =====================================================================
// All SQL queries that power the website live here, named, with comments.
// This file is the primary artifact for the DBMS report:
// every query below corresponds to a screen in the app.
// Every query is real SQL run by SQLite (sql.js) in the browser.
// =====================================================================

import { selectAll, selectOne, exec, saveDb } from "./db";

// ---------- 1. Entry page: list 5 users ----------
export function listCustomers(db) {
  return selectAll(db, `
    SELECT customer_id, name, email, contact, address
    FROM customers
    ORDER BY customer_id;
  `);
}

export function getCustomer(db, customerId) {
  return selectOne(db, `
    SELECT customer_id, name, email, contact, address
    FROM customers
    WHERE customer_id = :cid;
  `, { ":cid": customerId });
}

// ---------- 2. Home page: 8 category tiles ----------
export function listCategories(db) {
  return selectAll(db, `
    SELECT category_id, name FROM categories ORDER BY category_id;
  `);
}

// ---------- 3. Home page: 20 personalized recommendations ----------
// THE headline query. Mixes products from every category the user has
// previously ordered from. Uses CTEs and a window function (ROW_NUMBER
// OVER PARTITION) so the result is balanced across categories.
//
// Score formula: 0.6 * AVG(product rating) + 0.4 * seller rating
// Excludes products the user already bought.
export function getRecommendations(db, customerId, limit = 20) {
  return selectAll(db, `
    WITH user_cats AS (
      SELECT DISTINCT pr.category_id
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.order_id
      JOIN products    pr ON pr.product_id = oi.product_id
      WHERE o.customer_id = :cid
    ),
    already_bought AS (
      SELECT DISTINCT oi.product_id
      FROM orders o
      JOIN order_items oi ON oi.order_id = o.order_id
      WHERE o.customer_id = :cid
    ),
    scored AS (
      SELECT  p.product_id, p.name, p.brand, p.price, p.category_id,
              c.name AS category_name,
              ROUND(AVG(r.rating), 2) AS product_rating,
              s.seller_rating,
              (COALESCE(AVG(r.rating), 0) * 0.6 + s.seller_rating * 0.4) AS score
      FROM products p
      JOIN sellers     s ON s.seller_id   = p.seller_id
      JOIN categories  c ON c.category_id = p.category_id
      LEFT JOIN reviews r ON r.product_id = p.product_id
      WHERE p.category_id IN (SELECT category_id FROM user_cats)
        AND p.product_id NOT IN (SELECT product_id FROM already_bought)
      GROUP BY p.product_id
    ),
    ranked AS (
      SELECT *,
             ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY score DESC) AS rn
      FROM scored
    )
    SELECT product_id, name, brand, price, category_id, category_name,
           product_rating, seller_rating, score
    FROM ranked
    WHERE rn <= 5
    ORDER BY score DESC
    LIMIT :lim;
  `, { ":cid": customerId, ":lim": limit });
}

// ---------- 4a. Search: resolve a keyword to its best-fit category ----------
export function resolveCategoryFromKeyword(db, keyword) {
  return selectOne(db, `
    SELECT p.category_id, COUNT(*) AS hits
    FROM product_keywords k
    JOIN products p ON p.product_id = k.product_id
    WHERE k.keyword LIKE :q
    GROUP BY p.category_id
    ORDER BY hits DESC
    LIMIT 1;
  `, { ":q": `%${keyword.toLowerCase()}%` });
}

// ---------- 4b. Ranked products in a category, with optional keyword bias ----------
// Three-criteria ranking from the spec:
//   1) keyword match (if any)
//   2) product rating
//   3) seller rating
export function listProductsInCategory(db, categoryId, keyword = null) {
  const sql = `
    SELECT p.product_id, p.name, p.brand, p.price, p.description,
           ROUND(AVG(r.rating), 2) AS product_rating,
           COUNT(r.review_id)       AS review_count,
           s.name                   AS seller_name,
           s.seller_rating,
           ${keyword
             ? `EXISTS(SELECT 1 FROM product_keywords k
                       WHERE k.product_id = p.product_id AND k.keyword LIKE :q) AS keyword_match`
             : `0 AS keyword_match`}
    FROM products p
    JOIN sellers s ON s.seller_id = p.seller_id
    LEFT JOIN reviews r ON r.product_id = p.product_id
    WHERE p.category_id = :cat
    GROUP BY p.product_id
    ORDER BY keyword_match DESC, product_rating DESC, seller_rating DESC;
  `;
  const params = { ":cat": categoryId };
  if (keyword) params[":q"] = `%${keyword.toLowerCase()}%`;
  return selectAll(db, sql, params);
}

export function getCategory(db, categoryId) {
  return selectOne(db, `
    SELECT category_id, name FROM categories WHERE category_id = :cat;
  `, { ":cat": categoryId });
}

// ---------- 5. Product detail page ----------
export function getProductDetail(db, productId) {
  return selectOne(db, `
    SELECT p.product_id, p.name, p.brand, p.price, p.dimensions, p.description,
           p.image_url,
           c.category_id, c.name AS category_name,
           s.seller_id, s.name AS seller_name, s.seller_rating,
           ROUND(AVG(r.rating), 2) AS product_rating,
           COUNT(r.review_id)        AS review_count
    FROM products p
    JOIN categories c ON c.category_id = p.category_id
    JOIN sellers    s ON s.seller_id   = p.seller_id
    LEFT JOIN reviews r ON r.product_id = p.product_id
    WHERE p.product_id = :pid
    GROUP BY p.product_id;
  `, { ":pid": productId });
}

export function getProductReviews(db, productId) {
  return selectAll(db, `
    SELECT review_id, reviewer_name, rating, comment
    FROM reviews
    WHERE product_id = :pid
    ORDER BY rating DESC, review_id ASC;
  `, { ":pid": productId });
}

// ---------- 6. Cart pricing ----------
export function getProductsByIds(db, ids) {
  if (!ids.length) return [];
  // sql.js prepare() does not support array binding, so build a placeholder list.
  const placeholders = ids.map((_, i) => `:p${i}`).join(",");
  const params = {};
  ids.forEach((id, i) => (params[`:p${i}`] = id));
  return selectAll(db, `
    SELECT product_id, name, brand, price
    FROM products
    WHERE product_id IN (${placeholders});
  `, params);
}

// ---------- 7. Place an order (transactional) ----------
export function placeOrder(db, customerId, cartLines) {
  // cartLines: [{product_id, quantity}, ...]
  db.run("BEGIN;");
  try {
    const today = new Date().toISOString().slice(0, 10);

    // next order_id
    const maxRow = selectOne(db, `SELECT COALESCE(MAX(order_id), 0) AS m FROM orders;`);
    const newOrderId = (maxRow?.m || 0) + 1;

    exec(db, `
      INSERT INTO orders(order_id, customer_id, order_date, delivered_date, status)
      VALUES (:oid, :cid, :d, :d, 'Delivered');
    `, { ":oid": newOrderId, ":cid": customerId, ":d": today });

    const itemStmt = db.prepare(`
      INSERT INTO order_items(order_id, product_id, quantity, unit_price)
      VALUES (?, ?, ?, (SELECT price FROM products WHERE product_id = ?));
    `);
    for (const line of cartLines) {
      itemStmt.run([newOrderId, line.product_id, line.quantity, line.product_id]);
    }
    itemStmt.free();

    db.run("COMMIT;");
    saveDb();                  // persist so a refresh keeps the new order
    return newOrderId;
  } catch (e) {
    db.run("ROLLBACK;");
    throw e;
  }
}

// ---------- 8. Orders page ----------
export function listOrdersForCustomer(db, customerId) {
  return selectAll(db, `
    SELECT  o.order_id,
            o.order_date,
            o.delivered_date,
            o.status,
            COUNT(oi.order_item_id)              AS item_count,
            SUM(oi.quantity * oi.unit_price)     AS total,
            GROUP_CONCAT(DISTINCT c.name)        AS categories
    FROM orders o
    JOIN order_items oi ON oi.order_id     = o.order_id
    JOIN products    p  ON p.product_id    = oi.product_id
    JOIN categories  c  ON c.category_id   = p.category_id
    WHERE o.customer_id = :cid
    GROUP BY o.order_id
    ORDER BY o.order_date DESC, o.order_id DESC;
  `, { ":cid": customerId });
}

export function listOrderItems(db, orderId) {
  return selectAll(db, `
    SELECT oi.order_item_id, oi.quantity, oi.unit_price,
           p.product_id, p.name, p.brand,
           c.name AS category_name
    FROM order_items oi
    JOIN products   p ON p.product_id  = oi.product_id
    JOIN categories c ON c.category_id = p.category_id
    WHERE oi.order_id = :oid
    ORDER BY oi.order_item_id;
  `, { ":oid": orderId });
}
