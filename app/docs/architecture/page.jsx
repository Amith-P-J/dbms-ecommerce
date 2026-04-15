"use client";

import { useRouter } from "next/navigation";

// Textbook-style three-layer DBMS architecture:
//   USERS  →  QUERY PROCESSOR  →  STORAGE MANAGER  →  DISK STORAGE
// with the standard sub-components inside each layer.

export default function ArchitecturePage() {
  const router = useRouter();
  return (
    <div className="doc-page">
      <span className="back-link" onClick={() => router.push("/")}>&larr; Back to home</span>
      <h1>System Architecture</h1>
      <div className="doc-desc">
        The system architecture diagram shows how users interact with the database through the
        query processor and the storage manager, which together translate high-level SQL into
        low-level reads and writes against the data on disk. It is the standard three-layer
        DBMS architecture (Users → Query Processor → Storage Manager → Disk Storage).
      </div>

      <div className="diagram-box">
        <svg viewBox="0 0 1000 780" width="100%" style={{ maxWidth: 1000 }}>
          <defs>
            <marker id="aarrow" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 Z" fill="#0f3a4a" />
            </marker>
          </defs>

          {/* ============================================================
              LAYER 1 — USERS
              ============================================================ */}
          <text x="500" y="34" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0f3a4a">USERS</text>

          <UserBox x={70}  title="Naive Users"             sub="Use the website UI" />
          <UserBox x={370} title="Application Programmers" sub="Wrote lib/queries.js" />
          <UserBox x={670} title="Database Administrator"  sub="Owns schema.sql" />

          {/* arrows down to query processor */}
          <line x1="180" y1="140" x2="320" y2="210" stroke="#0f3a4a" strokeWidth="2" markerEnd="url(#aarrow)" />
          <line x1="480" y1="140" x2="500" y2="210" stroke="#0f3a4a" strokeWidth="2" markerEnd="url(#aarrow)" />
          <line x1="780" y1="140" x2="680" y2="210" stroke="#0f3a4a" strokeWidth="2" markerEnd="url(#aarrow)" />

          {/* ============================================================
              LAYER 2 — QUERY PROCESSOR
              ============================================================ */}
          <rect x="120" y="220" width="760" height="160" rx="12"
                fill="#fff3cd" stroke="#0f3a4a" strokeWidth="2.5" />
          <text x="500" y="252" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f3a4a">
            QUERY PROCESSOR
          </text>

          <SubBox x={150} y={272} w={170} title="DDL Interpreter"   note="Parses CREATE / ALTER" />
          <SubBox x={335} y={272} w={170} title="DML Compiler"      note="Parses SELECT / INSERT" />
          <SubBox x={520} y={272} w={170} title="Query Optimiser"   note="Picks the best plan" />
          <SubBox x={705} y={272} w={170} title="Embedded SQL Pre."  note="Embedded SQL handler" />

          <SubBox x={250} y={328} w={500} h={40} title="Query Evaluation Engine"
                  note="Executes the chosen plan and produces result rows" wide />

          {/* arrow down to storage manager */}
          <line x1="500" y1="380" x2="500" y2="430" stroke="#0f3a4a" strokeWidth="2" markerEnd="url(#aarrow)" />

          {/* ============================================================
              LAYER 3 — STORAGE MANAGER
              ============================================================ */}
          <rect x="120" y="440" width="760" height="160" rx="12"
                fill="#d4edda" stroke="#0f3a4a" strokeWidth="2.5" />
          <text x="500" y="472" textAnchor="middle" fontSize="17" fontWeight="800" fill="#0f3a4a">
            STORAGE MANAGER
          </text>

          <SubBox x={150} y={492} w={170} title="Authorization"   note="Access control" />
          <SubBox x={335} y={492} w={170} title="Transaction Mgr" note="ACID, BEGIN/COMMIT" />
          <SubBox x={520} y={492} w={170} title="Buffer Manager"  note="Caches pages in RAM" />
          <SubBox x={705} y={492} w={170} title="File Manager"    note="Allocates blocks" />

          <SubBox x={250} y={548} w={500} h={40} title="Index & Data Access" wide
                  note="B-trees, hash indices, page reads/writes" />

          {/* arrow down to disk */}
          <line x1="500" y1="600" x2="500" y2="650" stroke="#0f3a4a" strokeWidth="2" markerEnd="url(#aarrow)" />

          {/* ============================================================
              LAYER 4 — DISK STORAGE
              ============================================================ */}
          <ellipse cx="500" cy="700" rx="320" ry="55"
                   fill="#e6e6e6" stroke="#0f3a4a" strokeWidth="2.5" />
          <text x="500" y="690" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f3a4a">
            DISK STORAGE
          </text>
          <text x="500" y="712" textAnchor="middle" fontSize="12" fill="#333">
            Data Files · Indices · Data Dictionary · Transaction Log
          </text>
          <text x="500" y="730" textAnchor="middle" fontSize="11" fill="#666">
            (in this project: SQLite database held in WASM memory + persisted to localStorage)
          </text>
        </svg>
      </div>

      <h2 className="section-title">How a query flows through this project</h2>
      <div className="diagram-box">
        <ol style={{ lineHeight: 1.85, fontSize: 14, paddingLeft: 22, margin: 0 }}>
          <li>
            A <strong>naive user</strong> clicks a product or types a search term in the
            website UI (any page under <code>app/</code>).
          </li>
          <li>
            The page calls a named SQL function from <code>lib/queries.js</code>, which was
            written by the <strong>application programmer</strong>.
          </li>
          <li>
            <code>lib/db.js</code> hands the SQL string to SQLite&apos;s <strong>query processor</strong>:
            the DML compiler parses it, the optimiser picks an execution plan, and the
            evaluation engine runs it.
          </li>
          <li>
            The <strong>storage manager</strong> inside SQLite handles transactions
            (<code>BEGIN&hellip;COMMIT</code> when an order is placed), the buffer cache,
            and access to the underlying data pages.
          </li>
          <li>
            The data lives as a SQLite file. In this browser build the file is held in
            WebAssembly memory and snapshotted to <code>localStorage</code> after every
            mutation, so orders survive page reloads.
          </li>
          <li>
            Result rows flow back up the same path and the React page renders them in the UI.
          </li>
        </ol>
      </div>

      <h2 className="section-title">Component summary</h2>
      <div className="diagram-box">
        <table className="td-table">
          <thead><tr><th>Layer</th><th>Component</th><th>Responsibility</th></tr></thead>
          <tbody>
            <tr><td rowSpan={3}>Users</td><td>Naive users</td><td>Click around the website (the 5 demo customers)</td></tr>
            <tr><td>Application programmers</td><td>Authored the queries in <code>lib/queries.js</code></td></tr>
            <tr><td>DBA</td><td>Owns the schema in <code>public/db/schema.sql</code></td></tr>

            <tr><td rowSpan={4}>Query Processor</td><td>DDL Interpreter</td><td>Parses <code>CREATE TABLE</code> on first load</td></tr>
            <tr><td>DML Compiler</td><td>Parses runtime <code>SELECT</code>/<code>INSERT</code> statements</td></tr>
            <tr><td>Query Optimiser</td><td>Picks an efficient execution plan</td></tr>
            <tr><td>Evaluation Engine</td><td>Runs the plan and returns rows</td></tr>

            <tr><td rowSpan={4}>Storage Manager</td><td>Authorization</td><td>Enforces access permissions</td></tr>
            <tr><td>Transaction Manager</td><td>Implements ACID for the order-placement transaction</td></tr>
            <tr><td>Buffer Manager</td><td>Caches database pages in memory</td></tr>
            <tr><td>File Manager</td><td>Reads and writes raw data blocks</td></tr>

            <tr><td>Disk Storage</td><td>Files</td><td>Data files, indices, data dictionary, log — in this project a SQLite file kept in WASM memory and mirrored to <code>localStorage</code></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
function UserBox({ x, title, sub }) {
  return (
    <g>
      <rect x={x} y="60" width="220" height="80" rx="10" fill="#e8f4fd" stroke="#0f3a4a" strokeWidth="2" />
      <text x={x + 110} y={92}  textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f3a4a">{title}</text>
      <text x={x + 110} y={114} textAnchor="middle" fontSize="12" fill="#333">{sub}</text>
    </g>
  );
}

function SubBox({ x, y, w, h = 46, title, note, wide }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" stroke="#0f3a4a" strokeWidth="1.5" />
      <text x={x + w / 2} y={y + (wide ? 18 : 19)} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f3a4a">{title}</text>
      {note && (
        <text x={x + w / 2} y={y + (wide ? 32 : 36)} textAnchor="middle" fontSize="10" fill="#555">{note}</text>
      )}
    </g>
  );
}
