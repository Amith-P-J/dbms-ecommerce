"use client";

// Orders page (queries #8 and the line-items query).
// Lists all orders for the active customer with totals, dates,
// item counts, categories, and the items themselves.

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Header from "@/components/Header";
import { useApp } from "@/app/providers";
import { listOrdersForCustomer, listOrderItems } from "@/lib/queries";
import { formatINR, formatDate } from "@/lib/format";

export default function OrdersPage() {
  const router = useRouter();
  const { db, dbError, customerId } = useApp();

  useEffect(() => {
    if (db && customerId == null) router.replace("/");
  }, [db, customerId, router]);

  if (dbError) return <div className="loading">Failed: {dbError}</div>;
  if (!db || customerId == null) return <div className="loading">Loading…</div>;

  const orders = listOrdersForCustomer(db, customerId);

  return (
    <>
      <Header />
      <div className="container">
        <span className="breadcrumb" onClick={() => router.push("/home")}>← Back to Home</span>
        <h1 className="page-title">Your Orders</h1>

        {orders.length === 0 ? (
          <div className="empty-state">No orders yet.</div>
        ) : (
          orders.map((o) => {
            const items = listOrderItems(db, o.order_id);
            return (
              <div key={o.order_id} className="order-card">
                <div className="order-head">
                  <div>
                    <div className="order-id">Order #{o.order_id}</div>
                    <div className="order-date">
                      Ordered on {formatDate(o.order_date)} · Delivered on {formatDate(o.delivered_date)}
                    </div>
                    <div className="order-date">Categories: {o.categories}</div>
                  </div>
                  <span className="order-status">{o.status}</span>
                </div>

                <div className="order-items">
                  {items.map((it) => (
                    <div className="item-line" key={it.order_item_id} style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4 }}>
                      <span><strong>{it.name}</strong> · {it.brand} · Qty {it.quantity}</span>
                      <span style={{ fontWeight: 600, color: "#0f3a4a" }}>{formatINR(it.unit_price * it.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-total">Total: {formatINR(o.total)}</div>
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
