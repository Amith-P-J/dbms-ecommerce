"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/app/providers";
import { getCustomer } from "@/lib/queries";

export default function Header({ showSearch = true }) {
  const router = useRouter();
  const { db, customerId, cart } = useApp();
  const [q, setQ] = useState("");

  const customer = db && customerId ? getCustomer(db, customerId) : null;

  const onSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    router.push(`/category?q=${encodeURIComponent(term)}`);
    setQ("");
  };

  return (
    <>
      <header className="header">
        <div className="logo" onClick={() => router.push("/home")} style={{ cursor: "pointer" }}>
          Recommend<span>Shop</span>
        </div>

        {showSearch && (
          <form className="search" onSubmit={onSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        )}

        {/* Desktop actions */}
        <div className="actions desktop-actions">
          {customer && <span className="user-pill">{customer.name.split(" ")[0]}</span>}
          <button className="action-btn" onClick={() => router.push("/home")}>
            Home
          </button>
          <button className="action-btn" onClick={() => router.push("/orders")}>
            Orders
          </button>
          <button className="action-btn" onClick={() => router.push("/")}>
            Switch User
          </button>
          <button className="action-btn" onClick={() => router.push("/cart")}>
            Cart ({cart.length})
          </button>
        </div>
      </header>

      {/* Mobile bottom navigation bar */}
      <nav className="mobile-bottom-nav">
        <button onClick={() => router.push("/home")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>Home</span>
        </button>
        <button onClick={() => router.push("/orders")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span>Orders</span>
        </button>
        <button onClick={() => router.push("/cart")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>Cart{cart.length > 0 ? ` (${cart.length})` : ""}</span>
        </button>
        <button onClick={() => router.push("/")}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>Switch</span>
        </button>
      </nav>
    </>
  );
}
