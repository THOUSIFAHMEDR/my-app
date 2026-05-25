import { useState, useEffect } from "react";

const BASE = "https://jsonplaceholder.typicode.com";

const ENDPOINTS = ["posts", "users", "todos", "comments", "albums", "photos"];

const COLORS = {
  accent: "#7c6af7",
  accent2: "#f7a26a",
  accent3: "#4dd9ac",
  muted: "#6b7080",
  surface: "#13141a",
  surface2: "#1c1e27",
  border: "#2a2d3a",
  tagBg: "#1f2130",
  text: "#e8e9f0",
  bg: "#0b0c0f",
};

function getTitle(item) {
  return item.title || item.name || item.username || item.email ||
    (item.body ? item.body.split("\n")[0].slice(0, 60) + "…" : `Record #${item.id}`);
}

function FieldValue({ fieldKey, val }) {
  if (val === null || val === undefined)
    return <span style={{ color: COLORS.muted, opacity: 0.4 }}>null</span>;

  if (typeof val === "boolean")
    return <span style={{ color: val ? "#6df77a" : "#f76d6d" }}>{String(val)}</span>;

  if (typeof val === "number")
    return <span style={{ color: COLORS.accent3 }}>{val}</span>;

  if (Array.isArray(val))
    return <span style={{ color: COLORS.accent }}>[{val.length} items]</span>;

  if (typeof val === "object") {
    return (
      <div style={{
        background: COLORS.tagBg, border: `1px solid ${COLORS.border}`,
        borderRadius: 4, padding: "10px 12px", width: "100%",
        display: "flex", flexDirection: "column", gap: 6, marginTop: 4,
      }}>
        {Object.entries(val).map(([k, v]) => (
          <div key={k} style={{ display: "flex", gap: 8, fontSize: "0.7rem" }}>
            <span style={{
              minWidth: 60, color: COLORS.accent2, fontSize: "0.65rem",
              letterSpacing: "0.06em", textTransform: "uppercase", flexShrink: 0,
            }}>{k}</span>
            <span style={{ color: COLORS.muted, wordBreak: "break-word" }}>
              {typeof v === "object" ? JSON.stringify(v) : String(v)}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const strVal = String(val);
  const isLink = fieldKey.toLowerCase().includes("email") || fieldKey.toLowerCase().includes("url") || fieldKey.toLowerCase().includes("website");
  return <span style={{ color: isLink ? COLORS.accent2 : COLORS.muted, wordBreak: "break-word" }}>{strVal}</span>;
}

function Card({ item, index }) {
  const [hovered, setHovered] = useState(false);
  const title = getTitle(item);
  const skipKeys = ["title", "name", "username"];
  const bodyOnly = item.body && !["title", "name", "username"].some((k) => item[k]);

  const fields = Object.entries(item).filter(([k]) =>
    !skipKeys.includes(k) && !(k === "body" && !bodyOnly)
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: COLORS.surface,
        border: `1px solid ${hovered ? "#3a3d52" : COLORS.border}`,
        borderRadius: 8,
        padding: 24,
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.25s ease, border-color 0.25s, box-shadow 0.25s",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 16px 48px #00000060, 0 0 0 1px #7c6af720` : "none",
        animationDelay: `${index * 30}ms`,
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accent2})`,
        opacity: hovered ? 1 : 0, transition: "opacity 0.25s",
      }} />

      {/* ID Badge */}
      <div style={{
        position: "absolute", top: 16, right: 16,
        fontFamily: "'DM Mono', monospace", fontSize: "0.65rem",
        color: COLORS.muted, background: COLORS.tagBg,
        border: `1px solid ${COLORS.border}`, padding: "3px 8px",
        borderRadius: 2, letterSpacing: "0.05em",
      }}>
        #{String(item.id || index + 1).padStart(3, "0")}
      </div>

      {/* Title */}
      <div style={{
        fontFamily: "'Syne', sans-serif", fontSize: "1rem",
        fontWeight: 700, color: COLORS.text, lineHeight: 1.35,
        paddingRight: 48, marginBottom: 14, letterSpacing: "-0.01em",
      }}>
        {title}
      </div>

      {/* Fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {fields.map(([k, v]) => (
          <div key={k} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.75rem", lineHeight: 1.5 }}>
            <span style={{
              minWidth: 80, color: COLORS.accent, fontSize: "0.68rem",
              letterSpacing: "0.07em", textTransform: "uppercase",
              paddingTop: 1, flexShrink: 0,
            }}>{k}</span>
            <FieldValue fieldKey={k} val={v} />
          </div>
        ))}

        {/* Body block if title exists */}
        {item.body && item.title && (
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.75rem", marginTop: 4 }}>
            <span style={{
              minWidth: 80, color: COLORS.accent, fontSize: "0.68rem",
              letterSpacing: "0.07em", textTransform: "uppercase", paddingTop: 1, flexShrink: 0,
            }}>body</span>
            <span style={{ color: COLORS.muted, lineHeight: 1.6, opacity: 0.8, wordBreak: "break-word" }}>
              {item.body}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "linear-gradient(135deg, #3d2fcf44, #7c6af722)" : COLORS.surface2,
        border: `1px solid ${active ? COLORS.accent : COLORS.border}`,
        color: active ? "#fff" : COLORS.muted,
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.72rem", letterSpacing: "0.06em",
        textTransform: "uppercase", padding: "8px 18px",
        borderRadius: 4, cursor: "pointer",
        boxShadow: active ? "0 0 20px #7c6af722" : "none",
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );
}

export default function App() {
  const [endpoint, setEndpoint] = useState("posts");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("fetching...");
  const [statusColor, setStatusColor] = useState(COLORS.accent2);

  const switchEndpoint = (ep) => {
    setEndpoint(ep);
    setLoading(true);
    setData([]);
    setStatus("fetching...");
    setStatusColor(COLORS.accent2);
  };

  useEffect(() => {
    fetch(`${BASE}/${endpoint}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setData(json);
        setStatus("200 OK");
        setStatusColor(COLORS.accent3);
        setLoading(false);
      })
      .catch(() => {
        setStatus("ERROR");
        setStatusColor("#f76d6d");
        setLoading(false);
      });
  }, [endpoint]);

  return (
    <div style={{
      fontFamily: "'DM Mono', monospace",
      background: COLORS.bg, color: COLORS.text,
      minHeight: "100vh", overflowX: "hidden",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={{
        padding: "52px 48px 0",
        display: "flex", alignItems: "flex-end",
        justifyContent: "space-between", flexWrap: "wrap", gap: 16,
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.6rem)", fontWeight: 800,
            letterSpacing: "-0.03em", lineHeight: 1,
            background: `linear-gradient(135deg, #fff 30%, ${COLORS.accent} 100%)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Data Explorer</h1>
          <p style={{
            marginTop: 10, color: COLORS.muted,
            fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase",
          }}>JSONPlaceholder API — Live Feed</p>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {ENDPOINTS.map((ep) => (
            <TabButton key={ep} label={ep} active={endpoint === ep} onClick={() => switchEndpoint(ep)} />
          ))}
        </div>
      </header>

      {/* Divider */}
      <div style={{
        margin: "32px 48px 0", height: 1,
        background: `linear-gradient(90deg, ${COLORS.accent} 0%, ${COLORS.border} 60%, transparent 100%)`,
      }} />

      {/* Stats Bar */}
      <div style={{
        margin: "20px 48px 0", display: "flex",
        alignItems: "center", gap: 16, flexWrap: "wrap",
        fontSize: "0.72rem", color: COLORS.muted, letterSpacing: "0.05em",
      }}>
        {[
          { label: "LIVE", val: null, dot: true },
          { label: "ENDPOINT", val: endpoint.toUpperCase() },
          { label: "RECORDS", val: loading ? "—" : String(data.length) },
          { label: "STATUS", val: status, color: statusColor },
        ].map(({ label, val, dot, color }) => (
          <div key={label} style={{
            background: COLORS.tagBg, border: `1px solid ${COLORS.border}`,
            padding: "4px 12px", borderRadius: 2,
            display: "flex", alignItems: "center", gap: 6,
          }}>
            {dot && (
              <div style={{
                width: 6, height: 6, borderRadius: "50%",
                background: COLORS.accent3,
                animation: "pulse 1.2s ease-in-out infinite",
              }} />
            )}
            {label}{val ? ": " : ""}
            {val && <span style={{ color: color || COLORS.accent3 }}>{val}</span>}
          </div>
        ))}
      </div>

      {/* Main */}
      <main style={{ padding: "32px 48px 64px" }}>
        {loading ? (
          <div style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            padding: "80px 0", gap: 16,
            color: COLORS.muted, fontSize: "0.78rem", letterSpacing: "0.1em",
          }}>
            <div style={{
              width: 32, height: 32,
              border: `2px solid ${COLORS.border}`,
              borderTopColor: COLORS.accent, borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }} />
            FETCHING DATA...
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 16,
          }}>
            {data.map((item, i) => (
              <Card key={item.id ?? i} item={item} index={i} />
            ))}
          </div>
        )}
      </main>

      <footer style={{
        textAlign: "center", padding: 24,
        fontSize: "0.68rem", color: COLORS.border, letterSpacing: "0.08em",
      }}>
        POWERED BY JSONPLACEHOLDER.TYPICODE.COM
      </footer>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(0.7); }
        }
      `}</style>
    </div>
  );
}