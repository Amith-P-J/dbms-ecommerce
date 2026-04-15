# VIVA / REVIEW CHEAT SHEET
## AI-Based E-Commerce Product Recommendation System  ·  21CSC205P
**For: Kishore B (RA2411026011333) and Amith P J (RA2411026011341)**

Read this top-to-bottom the night before review. It covers (1) how the project
actually works under the hood, (2) where every important file lives, and
(3) every viva question we can think of with the answer already written.

---

## 1. The 30-second pitch (memorise this)

> "It's an Amazon-style e-commerce site where 5 demo users can browse 160 products
> across 8 categories, search, add to cart, and place orders. The DBMS angle is
> that the recommendations on each user's home page are produced by a single SQL
> query that joins orders, products, sellers, and reviews, then uses a window
> function to pull a balanced mix from every category that user has previously
> ordered from. The whole database is real SQLite — we run it inside the browser
> using sql.js (SQLite compiled to WebAssembly), so the site is fully static, free
> to host on Vercel, and every query the evaluator sees is genuine SQL that also
> runs unchanged in MySQL."

---

## 2. The tech stack in one paragraph

- **Framework:** Next.js (App Router), built as a static site (`output: 'export'`).
- **Database:** SQLite, compiled to WebAssembly via **sql.js**, loaded from a CDN
  `<script>` tag in `app/layout.jsx`. There is no backend, no server, no env
  vars. The DB lives inside the browser tab.
- **Persistence:** After every write the DB is exported as bytes,
  base64-encoded, and stored in `localStorage`. On the next page load we read
  that blob back and re-open it, so orders survive refresh.
- **State:** React Context (`app/providers.jsx`) holds the DB handle, the
  active customer id, and the cart.

---

## 3. File map — "where is everything"

```
public/db/schema.sql       The 8 CREATE TABLE statements
lib/seedData.js            5 customers, 8 categories, 15 sellers, 160 products,
                           reviews generator, keywords generator, seeded orders
lib/db.js                  Loads sql.js from CDN, runs schema.sql + seed data,
                           saves/restores DB to localStorage
lib/queries.js             EVERY SQL query the website runs. Named functions.
                           THIS IS THE FILE TO POINT AT IN VIVA.
app/layout.jsx             <script> tag that loads sql.js from CDN
app/providers.jsx          DbContext, UserContext, CartContext
app/page.jsx               Entry page — 5 user cards + doc buttons
app/home/page.jsx          Search bar, 8 category tiles, 20 recommendations
app/category/page.jsx      Listing for one category (used by tiles + search)
app/product/page.jsx       Product detail with reviews
app/cart/page.jsx          Cart, place order
app/orders/page.jsx        Past orders for the active user
app/docs/er/page.jsx           Chen-notation ER diagram (SVG)
app/docs/schema/page.jsx       Relational schema with PK/FK arrows (SVG)
app/docs/tables/page.jsx       Table design — columns / types / constraints
app/docs/architecture/page.jsx Three-layer DBMS architecture diagram
```

> **If a faculty asks "where are your queries"** open `lib/queries.js`.
> **If they ask "where is your schema"** open `public/db/schema.sql`.
> **If they ask "where is your seed data"** open `lib/seedData.js`.

---

## 4. What happens when the website is opened (step by step)

1. Browser hits the page → Next.js serves static HTML.
2. `app/layout.jsx` includes `<script src="https://sql.js.org/dist/sql-wasm.js">`,
   which exposes `window.initSqlJs`.
3. The React tree mounts. `app/providers.jsx` calls `getDb()` from `lib/db.js`.
4. `getDb()` does this **first time** the tab opens:
   - Waits for `window.initSqlJs` to be ready.
   - Calls `initSqlJs({ locateFile: …wasm })` → returns the SQL engine.
   - Checks `localStorage` for a saved snapshot.
     - **If present:** opens `new SQL.Database(savedBytes)` → existing DB
       (orders are preserved).
     - **If absent:** opens an empty `new SQL.Database()` and runs
       `public/db/schema.sql` to create the 8 tables, then runs the seed code
       in `lib/seedData.js` (`INSERT` statements built from the JS arrays plus
       the procedurally generated reviews/keywords plus the seeded orders).
   - Stores the DB handle in React context so every page can use it.
5. The home page mounts and immediately fires three SQL queries through
   `lib/queries.js`:
   - `listCategories(db)` → 8 tiles
   - `getRecommendations(db, customerId)` → 20 products
   - The active customer's name (from `getCustomer`)
6. React renders the rows.

> Every navigation after that is just React routing — the DB handle stays alive
> in context, so no reload of sql.js happens.

---

## 5. What happens when you type in the search bar

User types `android phone` → presses Enter.

1. The home page calls `resolveCategoryFromKeyword(db, "android phone")`
   (`lib/queries.js`).
2. That query is:
   ```sql
   SELECT p.category_id, COUNT(*) AS hits
   FROM product_keywords k
   JOIN products p ON p.product_id = k.product_id
   WHERE k.keyword LIKE '%android phone%'
   GROUP BY p.category_id
   ORDER BY hits DESC LIMIT 1;
   ```
   It finds **which category contains the most matching keywords**. For
   "android" the answer is category 1 (Mobiles) because every Android phone has
   `android` in its keyword list (we added these explicitly in
   `lib/seedData.js → extraKeywords.per_product`).
3. We then push the user to `/category?id=1&q=android%20phone`.
4. The category page calls `listProductsInCategory(db, 1, "android phone")`,
   which is the **three-criteria ranking query** from the spec:
   ```sql
   SELECT  p.*, AVG(r.rating) AS product_rating, s.seller_rating,
           EXISTS(SELECT 1 FROM product_keywords k
                  WHERE k.product_id = p.product_id
                    AND k.keyword LIKE '%android phone%') AS keyword_match
   FROM products p
   JOIN sellers   s ON s.seller_id = p.seller_id
   LEFT JOIN reviews r ON r.product_id = p.product_id
   WHERE p.category_id = 1
   GROUP BY p.product_id
   ORDER BY keyword_match DESC,
            product_rating DESC,
            seller_rating  DESC;
   ```
   So products that **match the keyword first**, then products with the
   **highest average review rating**, then by **highest seller rating** —
   exactly the three criteria the brief asked for.

> The keyword pool is rich: we tokenise the product name and brand, then add
> per-product keywords (`android`, `5g`, `camera`, color words, etc.) and
> per-category keywords (`phone`, `smartphone`, `cellphone`, …). That's why
> "android phone" returns mobiles and "shoes", "ac", "lipstick" all work too.

---

## 6. How recommendations work (the headline query)

This is `getRecommendations(db, customerId)` in `lib/queries.js`. It uses:
- **3 CTEs** (`user_cats`, `already_bought`, `scored`)
- **A window function** (`ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY score DESC)`)
- **Aggregation + JOINs** across 5 tables (`orders`, `order_items`, `products`,
  `sellers`, `reviews`)

The logic in plain English:

1. **`user_cats`** — find every category this user has ever bought from. (Joins
   orders → order_items → products → take distinct category_ids.)
2. **`already_bought`** — find every product this user already owns, so we don't
   recommend it again.
3. **`scored`** — for every product in those user-categories that the user
   doesn't already own, compute a score:
   ```
   score = 0.6 * AVG(review.rating) + 0.4 * seller.seller_rating
   ```
   This balances **how good the product is** (60%) against **how reputable the
   seller is** (40%). The two weights add up to 1, so the result is comparable
   across categories.
4. **`ranked`** — within each category, rank products from best to worst using
   `ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY score DESC)`.
5. Final select keeps **the top 5 from every category** the user has bought
   from, then orders the whole pool by score and returns the **top 20**.

> This is why the result is **diverse**: a user who has bought a phone, a tee,
> some groceries, and an appliance will see a mix of phone / clothing / grocery
> / appliance recommendations on their home page, instead of 20 phones.

> Each user in `lib/seedData.js → seededOrders` has 5 orders that span 4–5
> distinct categories specifically to make this diversity visible at first
> load.

---

## 7. What happens when you place an order (database internals)

`placeOrder(db, customerId, cartLines)` in `lib/queries.js`:

```js
db.run("BEGIN;");                   // 1. start transaction
const newOrderId = MAX(order_id)+1; // 2. compute next id (we don't use AUTOINCREMENT
                                    //    so we can show the value for the report)
INSERT INTO orders(order_id, customer_id, order_date, delivered_date, status)
VALUES (?, ?, today, today, 'Delivered');     // 3. parent row

for each line in cart:                          // 4. child rows
  INSERT INTO order_items(order_id, product_id, quantity, unit_price)
  VALUES (?, ?, ?, (SELECT price FROM products WHERE product_id = ?));

db.run("COMMIT;");                  // 5. commit (or ROLLBACK on any exception)
saveDb();                           // 6. persist new DB bytes to localStorage
```

Key DBMS concepts demonstrated:
- **Transaction:** `BEGIN ... COMMIT` (with `ROLLBACK` in `catch`). If any
  insert fails, the order is undone — that's **atomicity**.
- **Foreign keys:** `order_items.order_id` references `orders.order_id`, and
  `order_items.product_id` references `products.product_id`. SQLite enforces
  these because schema declares them.
- **Derived value via subquery:** `unit_price = (SELECT price FROM products
  WHERE product_id = ?)` — we pull the live price at the moment of purchase.
- **Persistence:** `saveDb()` exports the in-memory DB as a `Uint8Array`,
  base64-encodes it, and writes it to `localStorage`. On reload we read it
  back so the new order is still there — **durability**.

---

## 8. The 9 queries the report should show

All in `lib/queries.js`:

| # | Function                       | Powers                       |
|---|--------------------------------|------------------------------|
| 1 | `listCustomers`                | Entry page — 5 user cards    |
| 2 | `listCategories`               | Home page — 8 tiles          |
| 3 | `getRecommendations`           | Home page — 20 recs (CTE + window) |
| 4 | `resolveCategoryFromKeyword`   | Search → finds best category |
| 5 | `listProductsInCategory`       | Category page (3-criteria rank) |
| 6 | `getProductDetail` + `getProductReviews` | Product detail + reviews |
| 7 | `getProductsByIds`             | Cart pricing                 |
| 8 | `placeOrder`                   | Transactional checkout       |
| 9 | `listOrdersForCustomer` + `listOrderItems` | Orders page         |

---

## 9. Possible viva questions (with answers)

### About the system

**Q. Why SQLite in the browser?**
A. Project must run on Vercel free tier with no backend. sql.js compiles SQLite
to WebAssembly so we get a real SQL engine inside the browser tab. Every query
is genuine SQL — same statements run unchanged in MySQL CLI for the lab demo.

**Q. So is this a real database?**
A. Yes. SQLite is a real RDBMS — the same engine ships in Android, iOS, Chrome,
Firefox, every Mac, etc. We're just running it client-side.

**Q. What's the difference between SQLite and MySQL for your project?**
A. The DDL/DML we wrote is the standard subset both support — `CREATE TABLE`,
`PRIMARY KEY`, `FOREIGN KEY`, `JOIN`, `GROUP BY`, CTEs, window functions. We
chose SQLite only because of the deployment constraint. The schema and queries
work in MySQL with zero changes.

**Q. Where is the data stored?**
A. In two places: the live DB sits in browser memory (sql.js Uint8Array). After
every write we export it and put it in `localStorage` so the data survives
page refresh.

**Q. What happens if I clear the cache?**
A. The localStorage snapshot is gone, so on next load `lib/db.js` rebuilds a
fresh DB from `schema.sql` and `seedData.js`. That's also what the "Reset
Database" button on the entry page does — it deletes the snapshot and
re-seeds.

### About the schema

**Q. How many tables and what are they?**
A. 8 tables: `customers`, `categories`, `sellers`, `products`,
`product_keywords`, `reviews`, `orders`, `order_items`. See
`public/db/schema.sql`.

**Q. Show me a primary key / foreign key.**
A. `products.product_id` is a PK. `products.category_id` is a FK referencing
`categories.category_id`. `order_items.order_id` is a FK referencing
`orders.order_id`. All declared in `schema.sql`.

**Q. Why a separate `order_items` table — couldn't you just store items inside
orders?**
A. Because an order has many items (1:N), and storing a list in a single column
would violate **First Normal Form**. Splitting into `orders` and `order_items`
keeps the schema in 1NF and lets us do `SUM(quantity * unit_price)` to compute
the total with a single SQL aggregate.

**Q. What normal form is your schema in?**
A. Third Normal Form (3NF). Every non-key attribute depends only on the primary
key, there are no repeating groups, and there are no transitive dependencies
(e.g. seller name lives in `sellers`, not duplicated inside `products`).

**Q. Why store `unit_price` in `order_items` when products already has price?**
A. So historical orders are immutable — if a product's price changes tomorrow,
yesterday's order total must not change. This is a standard design pattern.

**Q. Why is `image_url` nullable?**
A. We didn't ship images for the demo. The product page renders the placeholder
text "product_image" when `image_url IS NULL`. Adding real images later is a
data update with no schema change.

### About the recommendation query

**Q. Walk me through the recommendation query.**
A. (Open `lib/queries.js → getRecommendations`. Then explain in this order):
> "First CTE `user_cats` finds every category this user has ordered from.
> Second CTE `already_bought` finds products they already own. Third CTE
> `scored` joins products with sellers and reviews, filters down to candidate
> products in the user's categories that they don't already own, and computes
> a score = 0.6 × average review rating + 0.4 × seller rating. The fourth
> step uses a window function `ROW_NUMBER() OVER (PARTITION BY category_id
> ORDER BY score DESC)` to rank products inside each category. We keep
> `rn <= 5` so we get at most 5 per category — that's how the result stays
> diverse — then sort the whole pool by score and `LIMIT 20`."

**Q. Why a window function instead of just `ORDER BY score LIMIT 20`?**
A. Plain `ORDER BY` would let one category dominate the top 20 if it had the
highest-rated products. The window function gives us a balanced mix from
every category the user buys from — which is what real recommendation systems
do.

**Q. Why the 0.6 / 0.4 weights?**
A. Heuristic. Product rating is the dominant signal but seller reputation
matters for trust. The weights are configurable in one place — change the
constant in the query and rerun.

**Q. What is a CTE?**
A. Common Table Expression — `WITH name AS (...)`. A named, throwaway sub-query
that can be referenced later in the same statement. Makes complex queries
readable and avoids repeating sub-queries.

**Q. What is a window function?**
A. A function that computes a value over a "window" of rows related to the
current row, without collapsing them into a group. Unlike `GROUP BY`, the
original rows are preserved. We use `ROW_NUMBER() OVER (PARTITION BY
category_id ORDER BY score DESC)` to assign a rank within each category.

### About search

**Q. How does keyword search work?**
A. Two-step. First query (`resolveCategoryFromKeyword`) counts which category
has the most products matching that keyword in `product_keywords`. We open
that category. Second query (`listProductsInCategory`) ranks the products by
keyword match, then product rating, then seller rating — the three criteria
from the brief.

**Q. Where do the keywords come from?**
A. `lib/seedData.js → generateKeywords()`. For every product we tokenize the
name and brand, then add per-category keywords (`phone`, `smartphone`,
`shoes`, `grocery` …) and per-product keywords (`android`, `5g`, `red`,
`leather`, …). All inserted into `product_keywords` at seed time.

**Q. Why a separate keywords table instead of `LIKE '%phone%'` on the name?**
A. Decoupled and faster. Synonyms ("cellphone", "mobile", "handset") would
never match a name-only LIKE. Keywords let us teach the search what each
product is about without renaming products.

### About transactions

**Q. Show me a transaction in your code.**
A. `placeOrder` in `lib/queries.js`. It does `BEGIN`, inserts the parent
`orders` row, inserts every cart line into `order_items`, then `COMMIT`. On
any exception we `ROLLBACK`. That gives us atomicity.

**Q. What are ACID properties?**
A. **Atomicity** — all-or-nothing (our BEGIN/COMMIT/ROLLBACK).
**Consistency** — FKs and constraints are not violated (`product_id` must
exist in `products`). **Isolation** — concurrent transactions don't see each
other's partial state (single-user browser DB so trivially satisfied).
**Durability** — committed data survives crashes (we `saveDb()` to
localStorage after commit).

### About joins / SQL concepts

**Q. Difference between INNER JOIN and LEFT JOIN — give an example from your code.**
A. In `getProductDetail` we use `LEFT JOIN reviews r ON r.product_id = p.product_id`.
That's a LEFT JOIN because a product with no reviews must still appear (with
`product_rating = NULL`). If we'd used INNER JOIN, products with zero reviews
would vanish from the result.

**Q. What's the difference between `WHERE` and `HAVING`?**
A. `WHERE` filters rows before aggregation. `HAVING` filters groups after
aggregation. We could use `HAVING product_rating > 4` if we wanted to show
only highly-rated products.

**Q. What does GROUP BY do in your queries?**
A. In `getProductDetail` we group by `product_id` because there's one row per
review after the LEFT JOIN — we collapse them into one product row and
compute `AVG(rating)` and `COUNT(reviews)`.

**Q. What is referential integrity?**
A. The rule that an FK value must exist in the referenced PK column. We
declare it with `REFERENCES`, and SQLite enforces it. So you can't insert an
`order_items` row pointing to a non-existent `product_id`.

**Q. Indexes — do you use any?**
A. SQLite automatically creates an index on every PRIMARY KEY and UNIQUE
column. So lookups by `product_id`, `customer_id`, etc. are O(log n). For a
production system we'd add an index on `product_keywords(keyword)` to speed
up search.

**Q. What's a subquery?**
A. A query inside another query. We use one in the unit_price computation:
`(SELECT price FROM products WHERE product_id = ?)` looks up the current
price at insert time.

### About architecture

**Q. Walk me through the system architecture.**
A. Show `app/docs/architecture/page.jsx`. Three layers:
1. **Users** — naive users (the 5 customers using the website),
   application programmers (us — we wrote the queries),
   and the DBA (us — we wrote the schema).
2. **Query Processor** — DDL interpreter parses CREATE TABLE on first load,
   DML compiler parses runtime SELECT/INSERT, optimiser picks a plan,
   evaluation engine runs it. SQLite does all four.
3. **Storage Manager** — authorization, transaction manager, buffer manager,
   file manager. Again, all inside SQLite.
4. **Disk Storage** — in this project, the SQLite file lives in WASM memory
   and is mirrored to localStorage.

**Q. Why is this called "AI-based"?**
A. The recommendation engine is rule-based AI — content-based filtering. It
mines the user's purchase history, computes similarity by category, and
weights results by an empirical scoring formula. We deliberately chose pure
SQL rather than a black-box ML model so the logic is auditable and the
project demonstrates **DBMS** skills, which is what the course is about.

### About the data

**Q. How many rows in each table?**
A. customers 5, categories 8, sellers 15, products 160, product_keywords ~3000,
reviews ~1000 (5–8 per product, generated procedurally), orders 25 seeded,
order_items ~50 seeded.

**Q. Why 5 demo users instead of a signup flow?**
A. Because the project must be fully demoable from a public URL with no
account creation. The active user is just an integer in React state — every
query is parameterized by `:customer_id`.

**Q. Are reviews real?**
A. They are procedurally generated by a deterministic seeded RNG (`generateReviews`
in `lib/seedData.js`). Same seed → same reviews → reproducible demo.
Average rating per product ends up around 4.2–4.7, which looks legit.

### Curveballs

**Q. What if two users place an order simultaneously?**
A. In our single-tab demo this can't happen. In a real multi-user system the
`MAX(order_id) + 1` pattern is racy — we'd switch to `AUTOINCREMENT` /
`SERIAL` and let the DB allocate ids. We did it manually so we could show
the value for the report.

**Q. How would you scale this to real Amazon traffic?**
A. (a) Replace SQLite with a server DB like PostgreSQL/MySQL.
(b) Add indexes on `product_keywords(keyword)`, `orders(customer_id)`,
`order_items(order_id)`.
(c) Cache the recommendation query result per user in Redis (it doesn't need
to be recomputed on every page load — only when the user places a new order).
(d) Move recommendations to a background job.

**Q. Could you add a new category without changing code?**
A. Yes — `INSERT INTO categories(category_id, name) VALUES (...)`, then insert
products with that `category_id`. The home page reads categories from the
table on every load, so the new tile shows up automatically.

**Q. Show me a query that uses 4+ tables.**
A. `listOrdersForCustomer` joins `orders`, `order_items`, `products`,
`categories` to compute item count, total, and the comma-separated category
list per order.

**Q. What is `GROUP_CONCAT`?**
A. SQLite/MySQL aggregate that joins string values from a group with a
delimiter. We use `GROUP_CONCAT(DISTINCT c.name)` in the orders page to show
"Mobiles, Electronics" for an order spanning two categories.

**Q. What does `COALESCE` do?**
A. Returns the first non-null argument. We use `COALESCE(AVG(r.rating), 0)`
in the recommendation query so a product with zero reviews scores 0 instead
of NULL (which would break arithmetic).

**Q. Why use `EXISTS` instead of `IN` in the search query?**
A. `EXISTS` short-circuits — it stops scanning the inner query as soon as it
finds one matching row, which is faster when the inner query could return
many rows. `IN` builds the full result set first.

---

## 10. Last-minute checks before walking in

- [ ] The Vercel link opens.
- [ ] All 5 users show different recommendations.
- [ ] Search "android phone" returns mobiles.
- [ ] Search "shoes" returns Fashion. "ac" → Appliances. "lipstick" → Beauty.
- [ ] Place an order, refresh the page → order is still there.
- [ ] Reset Database button works (re-seeds clean state).
- [ ] All 4 doc pages (ER, Schema, Tables, Architecture) load.
- [ ] You both know which file each query is in.
- [ ] You can name the score formula: `0.6 * AVG(rating) + 0.4 * seller_rating`.
- [ ] You can name the window function: `ROW_NUMBER() OVER (PARTITION BY category_id ORDER BY score DESC)`.

Good luck Kishore & Amith — you've got this.
