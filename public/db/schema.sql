-- ===========================================================
-- DBMS PROJECT  |  E-Commerce Product Recommendation System
-- Schema (valid in both SQLite and MySQL)
-- ===========================================================

CREATE TABLE customers (
  customer_id   INTEGER PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  contact       TEXT NOT NULL,
  address       TEXT NOT NULL
);

CREATE TABLE categories (
  category_id   INTEGER PRIMARY KEY,
  name          TEXT NOT NULL UNIQUE
);

CREATE TABLE sellers (
  seller_id     INTEGER PRIMARY KEY,
  name          TEXT NOT NULL,
  seller_rating REAL NOT NULL          -- 1.0 to 5.0
);

CREATE TABLE products (
  product_id    INTEGER PRIMARY KEY,
  name          TEXT NOT NULL,
  brand         TEXT NOT NULL,
  category_id   INTEGER NOT NULL REFERENCES categories(category_id),
  seller_id     INTEGER NOT NULL REFERENCES sellers(seller_id),
  price         REAL NOT NULL,         -- INR
  dimensions    TEXT,
  description   TEXT,
  image_url     TEXT
);

CREATE TABLE product_keywords (
  product_id    INTEGER NOT NULL REFERENCES products(product_id),
  keyword       TEXT NOT NULL
);
CREATE INDEX idx_keywords ON product_keywords(keyword);

CREATE TABLE reviews (
  review_id     INTEGER PRIMARY KEY,
  product_id    INTEGER NOT NULL REFERENCES products(product_id),
  reviewer_name TEXT NOT NULL,
  rating        REAL NOT NULL,
  comment       TEXT
);

CREATE TABLE orders (
  order_id        INTEGER PRIMARY KEY,
  customer_id     INTEGER NOT NULL REFERENCES customers(customer_id),
  order_date      TEXT NOT NULL,
  delivered_date  TEXT NOT NULL,
  status          TEXT NOT NULL
);

CREATE TABLE order_items (
  order_item_id INTEGER PRIMARY KEY,
  order_id      INTEGER NOT NULL REFERENCES orders(order_id),
  product_id    INTEGER NOT NULL REFERENCES products(product_id),
  quantity      INTEGER NOT NULL,
  unit_price    REAL NOT NULL
);
