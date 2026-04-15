"use client";

// Cart page. Lists items, computes total, and places the order
// (queries #6 and #7). On confirm, the cart empties and the user
// is taken to the orders page.

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { useApp } from "@/app/providers";
import { getCustomer, placeOrder } from "@/lib/queries";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const router = useRouter();
  const { db, dbError, customerId, cart, removeFromCart, clearCart } = useApp();
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (db && customerId == null) router.replace("/");
  }, [db, customerId, router]);

  if (dbError) return <div className="loading">Failed: {dbError}</div>;
  if (!db || customerId == null) return <div className="loading">Loading…</div>;

  const customer = getCustomer(db, customerId);
  const total = cart.reduce((s, l) => s + l.price * l.quantity, 0);

  const placeIt = () => {
    placeOrder(db, customerId, cart.map(l => ({ product_id: l.product_id, quantity: l.quantity })));
    clearCart();
    setConfirming(false);
    router.push("/orders");
  };

  return (
    <>
      <Header />
      <div className="container">
        <span className="breadcrumb" onClick={() => router.push("/home")}>← Back to Home</span>
        <h1 className="page-title">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-state">
            Your cart is empty.{" "}
            <button className="btn-secondary" style={{ marginLeft: 12 }} onClick={() => router.push("/home")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((l) => (
                <div className="cart-row" key={l.product_id}>
                  <div>
                    <div className="cname">{l.name}</div>
                    <div className="cmeta">{l.brand} · Qty {l.quantity}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="cname">{formatINR(l.price * l.quantity)}</div>
                    <button
                      className="btn-secondary"
                      style={{ marginTop: 6, padding: "4px 10px", fontSize: 12 }}
                      onClick={() => removeFromCart(l.product_id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div style={{ fontSize: 14, color: "#666" }}>Order Total</div>
              <div className="total">{formatINR(total)}</div>
              <button className="btn-primary" onClick={() => setConfirming(true)}>
                Place Order
              </button>
            </div>
          </>
        )}
      </div>

      {confirming && (
        <div className="modal-bg" onClick={() => setConfirming(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Confirm Order</h2>
            <div style={{ fontSize: 14, color: "#666" }}>Delivering to:</div>
            <div className="address-box">
              <strong>{customer.name}</strong><br />
              {customer.address}<br />
              {customer.contact}
            </div>
            <div>Items: <strong>{cart.length}</strong></div>
            <div>Total: <strong>{formatINR(total)}</strong></div>
            <div className="actions">
              <button className="btn-secondary" onClick={() => setConfirming(false)}>Cancel</button>
              <button className="btn-primary" onClick={placeIt}>Confirm & Place Order</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
