import React, { useEffect, useRef, useState } from "react";
import "./Content.css";

/**
 * NewsBoxFake
 * - Simulates real-time news for CDAC Hyderabad using local fake data.
 * - Auto-prepends a new fake article every SIM_INTERVAL_MS.
 * - Highlights newly added items for NEW_HIGHLIGHT_MS.
 */

const SIM_INTERVAL_MS = 10_000; // 10s between simulated news arrivals
const NEW_HIGHLIGHT_MS = 6_000; // highlight newly added items for 6s

// seed list of possible fake headlines / bodies (customize as needed)
const FAKE_POOL = [
  {
    title: "CDAC Hyderabad launches AI workshop for alumni",
    description: "Hands-on two-day workshop on generative AI and deployment strategies.",
    source: "CDAC Campus",
  },
  {
    title: "Placement drive: 12 startups recruit CDAC grads",
    description: "Multiple roles in cloud, backend and AI opened up for freshers and alumni.",
    source: "Placement Cell",
  },
  {
    title: "Alumni meet scheduled — 25th Dec at Hyderabad Center",
    description: "Reconnect with your batchmates — RSVP on the alumni portal.",
    source: "Alumni Affairs",
  },
  {
    title: "New research lab inaugurated at CDAC Hyderabad",
    description: "The lab will focus on edge-computing and IoT security solutions.",
    source: "News Desk",
  },
  {
    title: "Scholarship announced for meritorious students",
    description: "Financial aid extended to top performers joining advanced programs.",
    source: "Administration",
  },
  {
    title: "Hackathon winners to present at international conference",
    description: "Winning team from CDAC Hyderabad to represent India in Singapore.",
    source: "Events",
  },
];

function makeArticleFromPool(pool, idSeed = 0) {
  // pick random pool item and add url/publishedAt
  const item = pool[Math.floor(Math.random() * pool.length)];
  const now = new Date();
  return {
    id: `${Date.now()}-${idSeed}-${Math.floor(Math.random() * 1000)}`,
    title: item.title,
    description: item.description,
    source: { name: item.source },
    publishedAt: now.toISOString(),
    url: `#fake-${now.getTime()}`, // local fake URL
    urlToImage: null,
  };
}

export default function NewsBox({ startPaused = false, intervalMs = SIM_INTERVAL_MS }) {
  const [articles, setArticles] = useState(() => {
    // initialize with 3 latest items
    const base = [];
    for (let i = 0; i < 3; i++) {
      base.push(makeArticleFromPool(FAKE_POOL, i));
    }
    return base;
  });

  const [isPaused, setIsPaused] = useState(Boolean(startPaused));
  const [lastAddedAt, setLastAddedAt] = useState(new Date());
  const newHighlightRef = useRef(new Set()); // ids currently highlighted
  const timersRef = useRef({}); // to clean up highlight timers
  const seedRef = useRef(0);

  // auto-simulate incoming news
  useEffect(() => {
    if (isPaused) return;

    const id = setInterval(() => {
      seedRef.current += 1;
      addFakeArticle();
    }, intervalMs);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, intervalMs]);

  // cleanup highlight timers on unmount
  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  function addFakeArticle() {
    const article = makeArticleFromPool(FAKE_POOL, seedRef.current);
    setArticles((prev) => {
      const next = [article, ...prev].slice(0, 12); // keep max 12 items
      return next;
    });
    // mark as new and schedule highlight removal
    newHighlightRef.current.add(article.id);
    setLastAddedAt(new Date());
    if (timersRef.current[article.id]) clearTimeout(timersRef.current[article.id]);
    timersRef.current[article.id] = setTimeout(() => {
      newHighlightRef.current.delete(article.id);
      // trigger rerender by replacing articles state with same content reference
      setArticles((prev) => [...prev]);
      delete timersRef.current[article.id];
    }, NEW_HIGHLIGHT_MS);
  }

  function manualAdd() {
    seedRef.current += 1;
    addFakeArticle();
  }

  function togglePause() {
    setIsPaused((p) => !p);
  }

  return (
    <section className="news-box card" aria-live="polite">
      <div className="box-header" style={{ display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1 }}>News and Updates (Simulated)</div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ fontSize: 12, color: "#666", fontWeight: 600 }}>
            {lastAddedAt ? `Last: ${new Date(lastAddedAt).toLocaleTimeString()}` : ""}
          </div>

          <button
            onClick={manualAdd}
            style={{
              background: "#f36b1a",
              color: "#fff",
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
            }}
            aria-label="Add simulated news"
            title="Add simulated news"
          >
            + Add
          </button>

          <button
            onClick={togglePause}
            style={{
              background: isPaused ? "#6b7280" : "#2b6cb0",
              color: "#fff",
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
            }}
            aria-pressed={isPaused}
            title={isPaused ? "Resume simulation" : "Pause simulation"}
          >
            {isPaused ? "Resume" : "Pause"}
          </button>
        </div>
      </div>

      <div className="box-body" style={{ padding: 8 }}>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {articles.map((a) => {
            const isNew = newHighlightRef.current.has(a.id);
            return (
              <li
                key={a.id}
                style={{
                  padding: "10px 8px",
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  background: isNew ? "linear-gradient(90deg, rgba(243,107,26,0.06), rgba(255,255,255,0))" : "transparent",
                  transition: "background .45s ease",
                }}
              >
                <div
                  style={{
                    width: 88,
                    height: 60,
                    borderRadius: 6,
                    flexShrink: 0,
                    background: "#f4f4f4",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#999",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                  aria-hidden
                >
                  CDAC
                </div>

                <div style={{ flex: 1 }}>
                  <a
                    href={a.url}
                    onClick={(e) => e.preventDefault()}
                    style={{ fontWeight: 700, color: "#1a2b6f", textDecoration: "none" }}
                    aria-label={a.title}
                  >
                    {a.title}
                  </a>

                  <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                    {a.source?.name} • {new Date(a.publishedAt).toLocaleString()}
                    {isNew && <span style={{ marginLeft: 8, color: "#d9534f", fontWeight: 800 }}> • NEW</span>}
                  </div>

                  {a.description && (
                    <div style={{ fontSize: 13, color: "#333", marginTop: 6 }}>{a.description}</div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
