"use client";

// Entry page: project header, 5 user boxes (query #1),
// submission info, and links to the 4 DBMS documentation pages
// (ER Diagram, Relational Schema, Table Design, System Architecture).

import { useRouter } from "next/navigation";
import { useApp } from "./providers";
import { listCustomers } from "@/lib/queries";
import { resetDb } from "@/lib/db";

export default function EntryPage() {
  const router = useRouter();
  const { db, dbError, switchUser } = useApp();

  if (dbError) return <div className="loading">Failed to load database: {dbError}</div>;
  if (!db) return <div className="loading">Loading database…</div>;

  const customers = listCustomers(db);

  const choose = (cid) => {
    switchUser(cid);
    router.push("/home");
  };

  return (
    <div>
      <div className="entry-hero">
        <h1>AI-Based E-Commerce Product Recommendation System</h1>
        <p>
          A DBMS project demonstrating SQL-driven product recommendations.
          Pick a user below to begin shopping — each user already has order
          history, so the home page recommendations are personalized.
        </p>
      </div>

      <div className="user-grid">
        {customers.map((c) => (
          <div key={c.customer_id} className="user-card" onClick={() => choose(c.customer_id)}>
            <div className="avatar">{c.name.split(" ").map(w => w[0]).join("").slice(0,2)}</div>
            <div className="name">{c.name}</div>
            <div className="meta">{c.email}</div>
            <div className="meta">{c.contact}</div>
            <div className="meta" style={{ marginTop: 6 }}>{c.address}</div>
            <div className="cid">Customer ID: {c.customer_id}</div>
          </div>
        ))}
      </div>

      {/* ---------- Submission info ---------- */}
      <div className="submission-card">
        <div className="sub-title">AI-BASED E-COMMERCE PRODUCT RECOMMENDATION SYSTEM</div>
        <div className="sub-course">21CSC205P &nbsp;·&nbsp; Database Management Systems</div>
        <div className="sub-label">Submitted by</div>
        <div className="sub-member">Kishore B &nbsp;&nbsp;[ RA2411026011333 ]</div>
        <div className="sub-member">Amith P J &nbsp;&nbsp;[ RA2411026011341 ]</div>
      </div>

      {/* ---------- DBMS documentation buttons ---------- */}
      <div className="docs-section">
        <h2 className="section-title" style={{ textAlign: "center", borderLeft: "none", marginBottom: 20 }}>
          DBMS Documentation
        </h2>
        <div className="docs-grid">
          <div className="doc-btn" onClick={() => router.push("/docs/er")}>
            <div className="doc-icon">◇</div>
            <div className="doc-title">ER Diagram</div>
            <div className="doc-sub">Entities · Relationships · Attributes</div>
          </div>
          <div className="doc-btn" onClick={() => router.push("/docs/schema")}>
            <div className="doc-icon">▤</div>
            <div className="doc-title">Relational Schema</div>
            <div className="doc-sub">Tables with PK and FK references</div>
          </div>
          <div className="doc-btn" onClick={() => router.push("/docs/tables")}>
            <div className="doc-icon">▦</div>
            <div className="doc-title">Table Design</div>
            <div className="doc-sub">Columns, data types, constraints</div>
          </div>
          <div className="doc-btn" onClick={() => router.push("/docs/architecture")}>
            <div className="doc-icon">⚙</div>
            <div className="doc-title">System Architecture</div>
            <div className="doc-sub">Users · Query Processor · Storage</div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 30 }}>
          <button className="btn-secondary" onClick={() => { if (confirm("Reset the database to its seeded state? This removes any orders you've placed.")) resetDb(); }}>
            Reset Database
          </button>
        </div>
      </div>
    </div>
  );
}
