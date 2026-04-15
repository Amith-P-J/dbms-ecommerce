# DBMS Project — E-Commerce Product Recommendation System

A college DBMS major project. SQL is the star: every screen of the website is powered
by named, commented SQL queries you can point to during evaluation.

The database runs **entirely in the browser** using **SQLite via sql.js (WASM)** —
this means:
- ✅ Zero backend, zero signups, zero paid services
- ✅ Deploys to Vercel free tier as pure static files
- ✅ Schema and queries are written in standard SQL that also works in MySQL CLI for the lab/report
- ✅ The recommendation engine is real SQL (CTEs, JOINs, window functions), not faked

## Quick start

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. Click **Deploy**. No env vars. No DB to provision.
4. Share the public URL with your evaluators.

The site is built with `output: 'export'`, so Vercel serves only static files —
the SQLite database is created in each visitor's browser tab on first load.

## Project structure

```
public/db/schema.sql        ← SQL schema (8 tables, valid in SQLite & MySQL)
lib/seedData.js             ← Customers, sellers, 160 products, generated reviews + keywords
lib/db.js                   ← Loads sql.js, runs schema.sql, seeds the DB
lib/queries.js              ← ★ ALL SQL QUERIES that power the website ★
lib/format.js               ← ₹ price + date formatting helpers

app/page.jsx                ← Entry: 5 user boxes (query #1)
app/home/page.jsx           ← 8 categories + 20 personalized recs (queries #2, #3)
app/category/page.jsx       ← Category listing / search results (queries #4, #5)
app/product/page.jsx        ← Product detail + reviews (query #6)
app/cart/page.jsx           ← Cart + place order (queries #7, #8)
app/orders/page.jsx         ← Past orders (query #9)

components/Header.jsx       ← Top bar with search, switch user, cart, orders
app/providers.jsx           ← React context: DB handle, active user, cart state
app/globals.css             ← Light Amazon-inspired UI (navy/teal, NOT a copy)
```

## The 9 SQL queries (open `lib/queries.js`)

1. **listCustomers** — entry page
2. **listCategories** — home page tiles
3. **getRecommendations** — ★ headline query ★
   uses CTEs (`user_cats`, `already_bought`, `scored`, `ranked`)
   plus a window function `ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY score DESC)`
   to draw a balanced spread from each category the user has bought from.
   Score = `0.6 * AVG(rating) + 0.4 * seller_rating`.
4. **resolveCategoryFromKeyword + listProductsInCategory** — search bar
5. **listProductsInCategory** (no keyword) — category page
6. **getProductDetail + getProductReviews** — product page
7. **getProductsByIds** — cart pricing
8. **placeOrder** — transactional INSERT into `orders` + `order_items`
9. **listOrdersForCustomer + listOrderItems** — orders page

## Verifying it works (for the report)

- Click each of the 5 users → home page recommendations differ per user
  (proves query #3 is parameterized by `customer_id`).
- Search "phone", "shoes", "ac", "lipstick" → correct category opens with
  the highest-rated products at the top (query #4 ranking criteria:
  keyword match → product rating → seller rating).
- Place a fresh order → it appears in **Orders** with today's date as both
  ordered and delivered (per spec).
- Switch user → cart is isolated per `customer_id`.
- For the lab demo: load `public/db/schema.sql` into the MySQL CLI and run
  any query from `lib/queries.js` to prove the SQL is portable.

## Recommendation algorithm in plain English

1. Look at the active user's order history and find every category they've
   ever ordered from.
2. Take all products in those categories, **except ones the user already bought**.
3. Score each remaining product by `0.6 × AVG(reviews.rating) + 0.4 × sellers.seller_rating`.
4. Within each category, rank by score (window function).
5. Return the top 5 from each category, then sort the combined pool by score
   and cap at 20. This guarantees the recommendations are spread across
   multiple categories — not all from one.
