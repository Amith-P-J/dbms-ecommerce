"use client";

// Category listing page. Two modes:
//   1) /category?id=<categoryId>             - query #5
//   2) /category?q=<keyword>                 - queries #4a + #4b
//      (resolves keyword to a category, then ranked listing inside it)

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import Header from "@/components/Header";
import { useApp } from "@/app/providers";
import {
  getCategory,
  listProductsInCategory,
  resolveCategoryFromKeyword,
} from "@/lib/queries";
import { formatINR, ratingStars } from "@/lib/format";
import { productImageUrl, productImageFallback } from "@/lib/productImage";

export const dynamic = "force-static";

function CategoryView() {
  const router = useRouter();
  const sp = useSearchParams();
  const { db, dbError, customerId } = useApp();

  useEffect(() => {
    if (db && customerId == null) router.replace("/");
  }, [db, customerId, router]);

  if (dbError) return <div className="loading">Failed: {dbError}</div>;
  if (!db || customerId == null) return <div className="loading">Loading...</div>;

  const idParam = sp.get("id");
  const qParam  = sp.get("q");

  let categoryId = idParam ? Number(idParam) : null;
  let resolvedFromKeyword = false;

  if (!categoryId && qParam) {
    const row = resolveCategoryFromKeyword(db, qParam);
    if (row) { categoryId = row.category_id; resolvedFromKeyword = true; }
  }

  if (!categoryId) {
    return (
      <>
        <Header />
        <div className="container">
          <div className="empty-state">
            No products matched &quot;{qParam}&quot;. Try a different keyword.
          </div>
        </div>
      </>
    );
  }

  const category = getCategory(db, categoryId);
  const products = listProductsInCategory(db, categoryId, qParam || null);

  return (
    <>
      <Header />
      <div className="container">
        <span className="breadcrumb" onClick={() => router.push("/home")}>
          &larr; Back to Home
        </span>
        <h1 className="page-title">
          {category?.name || "Category"}
          {qParam && (
            <span style={{ fontSize: 14, color: "#666", marginLeft: 12, fontWeight: 400 }}>
              {resolvedFromKeyword
                ? "matched from \"" + qParam + "\""
                : "filtered by \"" + qParam + "\""}
            </span>
          )}
        </h1>

        {products.length === 0 ? (
          <div className="empty-state">No products in this category.</div>
        ) : (
          <div className="product-grid">
            {products.map((p) => (
              <div
                key={p.product_id}
                className="product-card"
                onClick={() => router.push("/product?id=" + p.product_id)}
              >
                <div className="card-img-wrap">
                  <img
                    src={productImageUrl({ ...p, category_id: categoryId })}
                    alt={p.name}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fb) return;
                      e.currentTarget.dataset.fb = "1";
                      e.currentTarget.src = productImageFallback({ ...p, category_id: categoryId });
                    }}
                  />
                </div>
                <div className="pname">{p.name}</div>
                <div className="pbrand">{p.brand}</div>
                <div className="pprice">{formatINR(p.price)}</div>
                <div className="prating">
                  {ratingStars(p.product_rating)}{" "}
                  <span style={{ color: "#888", fontWeight: 400 }}>
                    ({p.review_count})
                  </span>
                </div>
                <div className="pbrand" style={{ marginTop: 4 }}>
                  Seller: {p.seller_name} ({p.seller_rating} &#9733;)
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function CategoryPage() {
  return (
    <Suspense fallback={<div className="loading">Loading...</div>}>
      <CategoryView />
    </Suspense>
  );
}
