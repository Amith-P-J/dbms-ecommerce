"use client";

// Home page: title bar, search, 8 category tiles, and 20 personalized
// "Recommended for you" products drawn from multiple categories.
// Powered by queries #2 and #3.

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Header from "@/components/Header";
import { useApp } from "@/app/providers";
import { listCategories, getRecommendations } from "@/lib/queries";
import { formatINR, ratingStars } from "@/lib/format";
import { productImageUrl, productImageFallback } from "@/lib/productImage";

export default function HomePage() {
  const router = useRouter();
  const { db, dbError, customerId } = useApp();

  useEffect(() => {
    if (db && customerId == null) router.replace("/");
  }, [db, customerId, router]);

  if (dbError) return <div className="loading">Failed to load database: {dbError}</div>;
  if (!db || customerId == null) return <div className="loading">Loading…</div>;

  const cats = listCategories(db);
  const recs = getRecommendations(db, customerId, 20);

  return (
    <>
      <Header />
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {cats.map((c) => (
            <div
              key={c.category_id}
              className="category-tile"
              onClick={() => router.push(`/category?id=${c.category_id}`)}
            >
              {c.name}
            </div>
          ))}
        </div>

        <h2 className="section-title">Recommended for you</h2>
        {recs.length === 0 ? (
          <div className="empty-state">
            No recommendations yet — buy something first and we'll learn your taste!
          </div>
        ) : (
          <div className="product-grid">
            {recs.map((p) => (
              <div
                key={p.product_id}
                className="product-card"
                onClick={() => router.push(`/product?id=${p.product_id}`)}
              >
                <div className="card-img-wrap">
                  <img
                    src={productImageUrl(p)}
                    alt={p.name}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fb) return;
                      e.currentTarget.dataset.fb = "1";
                      e.currentTarget.src = productImageFallback(p);
                    }}
                  />
                </div>
                <div className="pname">{p.name}</div>
                <div className="pbrand">{p.brand}</div>
                <span className="pcat">{p.category_name}</span>
                <div className="pprice">{formatINR(p.price)}</div>
                <div className="prating">{ratingStars(p.product_rating)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
