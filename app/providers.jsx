"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getDb } from "@/lib/db";

// =============================================================
// AppContext: holds the SQLite DB handle, the active customer,
// and the in-memory cart. Wraps the entire app from layout.jsx.
// =============================================================

const AppContext = createContext(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <Providers>");
  return ctx;
}

export default function Providers({ children }) {
  const [db, setDb] = useState(null);
  const [dbError, setDbError] = useState(null);
  const [customerId, setCustomerId] = useState(null);
  const [cart, setCart] = useState([]); // [{product_id, name, price, quantity}]

  // Restore active user from localStorage so a refresh keeps the session
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("active_customer");
      if (saved) setCustomerId(Number(saved));
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && customerId != null) {
      window.localStorage.setItem("active_customer", String(customerId));
    }
  }, [customerId]);

  // Initialize the DB once
  useEffect(() => {
    let mounted = true;
    getDb()
      .then((d) => mounted && setDb(d))
      .catch((e) => {
        console.error(e);
        mounted && setDbError(e.message || String(e));
      });
    return () => { mounted = false; };
  }, []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const found = prev.find((l) => l.product_id === product.product_id);
      if (found) {
        return prev.map((l) =>
          l.product_id === product.product_id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((l) => l.product_id !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const switchUser = useCallback((cid) => {
    setCustomerId(cid);
    setCart([]);
  }, []);

  const value = {
    db, dbError,
    customerId, setCustomerId, switchUser,
    cart, addToCart, removeFromCart, clearCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
