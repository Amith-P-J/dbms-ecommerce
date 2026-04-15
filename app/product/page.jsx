"use client";

// Product detail page (query #6 + reviews query).
// URL: /product?id=<productId>

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Header from "@/components/Header";
import { useApp } from "@/app/providers";
import { getProductDetail, getProductReviews } from "@/lib/queries";
import { formatINR } from "@/lib/format";
import { productImageUrl, productImageFallback } from "@/lib/productImage";

export const dynamic = "force-static";

function ProductView() {
  const router = useRouter();
  const sp = useSearchParams();
  const { db, dbError, customerId, addToCart } = useApp();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (db && customerId == null) router.replace("/");
  }, [db, customerId, router]);

  if (dbError) return <div className="loading">Failed: {dbError}</div>;
  if (!db || customerId == null) return <div className="loading">Loading…</div>;

  const productId = Number(sp.get("id"));
  if (!productId) return <div className="loading">Invalid product</div>;

  const p = getProductDetail(db, productId);
  if (!p) return <div className="loading">Product not found</div>;
  const reviews = getProductReviews(db, productId);

  const onAdd = () => {
    addToCart({ product_id: p.product_id, name: p.name, price: p.price, brand: p.brand });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <Header />
      <div className="container">
        <span className="breadcrumb" onClick={() => router.back()}>← Back</span>
        <div className="product-detail">
          <div>
            <div className="big-image">
              <img
                src={productImageUrl(p)}
                alt={p.name}
                onError={(e) => {
                  if (e.currentTarget.dataset.fb) return;
                  e.currentTarget.dataset.fb = "1";
                  e.currentTarget.src = productImageFallback(p);
                }}
              />
            </div>
          </div>
          <div>
            <h1>{p.name}</h1>
            <div className="brand">by {p.brand}</div>
            <div className="price-big">{formatINR(p.price)}</div>

            <div className="info-row"><div className="k">Category</div><div className="v">{p.category_name}</div></div>
            <div className="info-row"><div className="k">Brand</div><div className="v">{p.brand}</div></div>
            <div className="info-row"><div className="k">Dimensions</div><div className="v">{p.dimensions || "—"}</div></div>
            <div className="info-row"><div className="k">Description</div><div className="v">{p.description || "—"}</div></div>
            <div className="info-row">
              <div className="k">Rating</div>
              <div className="v">
                {p.product_rating != null
                  ? <>{p.product_rating} ★ <span style={{ color: "#888" }}>({p.review_count} reviews)</span></>
                  : "No reviews"}
              </div>
            </div>
            <div className="info-row">
              <div className="k">Seller</div>
              <div className="v">{p.seller_name} ({p.seller_rating} ★)</div>
            </div>

            <button className="btn-primary" onClick={onAdd} disabled={added}>
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
          </div>
        </div>

        <h2 className="section-title">Customer Reviews</h2>
        <div className="reviews-list">
          {reviews.length === 0 && <div className="empty-state">No reviews yet.</div>}
          {reviews.map((r) => (
            <div key={r.review_id} className="review-item">
              <div className="top">
                <span className="rname">{r.reviewer_name}</span>
                <span className="rrating">{r.rating} ★</span>
              </div>
              <div className="rcomment">{r.comment}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="loading">Loading…</div>}>
      <ProductView />
    </Suspense>
  );
}
