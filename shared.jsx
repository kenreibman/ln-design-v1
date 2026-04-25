// Shared interactive components used across all three directions.
// Each direction's <Site> uses its own CSS but reuses these state hooks.

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ----- Hooks -----
function useCart() {
  const [items, setItems] = useState([]);
  const add = useCallback((p, qty = 1) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...p, qty }];
    });
  }, []);
  const remove = useCallback((id) => setItems((p) => p.filter((i) => i.id !== id)), []);
  const setQty = useCallback((id, qty) => {
    setItems((p) => p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)));
  }, []);
  const clear = useCallback(() => setItems([]), []);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  return { items, add, remove, setQty, clear, count, subtotal };
}

function useWishlist() {
  const [ids, setIds] = useState(new Set());
  const toggle = useCallback((id) => {
    setIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);
  return { ids, toggle, has: (id) => ids.has(id) };
}

function useFilters(initial = {}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initial.category || "All");
  const [fit, setFit] = useState(initial.fit || "All");
  const [sort, setSort] = useState("featured");
  const [priceMax, setPriceMax] = useState(1000);

  const filter = useCallback(
    (list) => {
      let r = [...list];
      if (search) {
        const q = search.toLowerCase();
        r = r.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      }
      if (category !== "All") r = r.filter((p) => p.category === category);
      if (fit !== "All") r = r.filter((p) => p.fits.includes(fit));
      r = r.filter((p) => p.price <= priceMax);
      switch (sort) {
        case "price-asc": r.sort((a, b) => a.price - b.price); break;
        case "price-desc": r.sort((a, b) => b.price - a.price); break;
        case "rating": r.sort((a, b) => b.rating - a.rating); break;
        case "newest": r.sort((a, b) => b.id - a.id); break;
        default: break;
      }
      return r;
    },
    [search, category, fit, sort, priceMax]
  );

  return { search, setSearch, category, setCategory, fit, setFit, sort, setSort, priceMax, setPriceMax, filter };
}

// ----- Stars -----
function Stars({ rating, size = 12, color = "currentColor" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span style={{ display: "inline-flex", gap: 1, color }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" style={{ flex: "none" }}>
          <defs>
            <linearGradient id={`star-${i}-${rating}`}>
              <stop offset={i < full ? "100%" : i === full && half ? "50%" : "0%"} stopColor={color} />
              <stop offset={i < full ? "100%" : i === full && half ? "50%" : "0%"} stopColor="rgba(0,0,0,0.15)" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#star-${i}-${rating})`}
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          />
        </svg>
      ))}
    </span>
  );
}

// ----- Placeholder image generator (striped block w/ label) -----
function Placeholder({ label, ratio = "1 / 1", tone = "dark", accent = "#e10600", style = {} }) {
  const isDark = tone === "dark";
  const bg = isDark ? "#15171a" : "#ececec";
  const stripe = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
  const fg = isDark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.5)";
  return (
    <div
      style={{
        aspectRatio: ratio,
        background: `repeating-linear-gradient(45deg, ${bg}, ${bg} 12px, ${stripe} 12px, ${stripe} 24px)`,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "ui-monospace, SF Mono, Menlo, monospace",
          fontSize: 10,
          letterSpacing: "0.08em",
          color: fg,
          textTransform: "uppercase",
          textAlign: "center",
          padding: 8,
        }}
      >
        {label}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 4, height: "100%", background: accent }} />
    </div>
  );
}

// ----- Icons (minimal set, line-based) -----
function Icon({ name, size = 18, stroke = 1.6 }) {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "search": return <svg {...props}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>;
    case "cart": return <svg {...props}><path d="M3 4h2l2.5 12h11l2-8H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>;
    case "heart": return <svg {...props}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>;
    case "user": return <svg {...props}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7" /></svg>;
    case "menu": return <svg {...props}><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
    case "close": return <svg {...props}><path d="M6 6l12 12M18 6 6 18" /></svg>;
    case "wrench": return <svg {...props}><path d="M14 7a4 4 0 0 1 5 5l-9 9-4-4 9-9a4 4 0 0 1-1-1z" /></svg>;
    case "engine": return <svg {...props}><rect x="4" y="8" width="14" height="9" rx="1"/><path d="M8 8V5h6v3M18 11h3v3h-3M4 12H2M14 17v3"/></svg>;
    case "tire": return <svg {...props}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>;
    case "diag": return <svg {...props}><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>;
    case "check": return <svg {...props}><path d="M5 13l4 4L19 7"/></svg>;
    case "spark": return <svg {...props}><path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/></svg>;
    case "shine": return <svg {...props}><path d="M12 3v3M12 18v3M5 12H2M22 12h-3"/><circle cx="12" cy="12" r="4"/></svg>;
    case "truck": return <svg {...props}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></svg>;
    case "instagram": return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg>;
    case "google": return <svg {...props}><path d="M21 12c0 5-4 9-9 9s-9-4-9-9 4-9 9-9c2.4 0 4.5.9 6 2.4l-2.5 2.5C14.6 6.9 13.4 6.4 12 6.4c-3 0-5.5 2.5-5.5 5.6s2.5 5.6 5.5 5.6c2.7 0 4.6-1.7 5-4.1H12V11h9z"/></svg>;
    case "arrow-right": return <svg {...props}><path d="M5 12h14M13 5l7 7-7 7"/></svg>;
    case "arrow-left": return <svg {...props}><path d="M19 12H5M11 5l-7 7 7 7"/></svg>;
    case "phone": return <svg {...props}><path d="M22 16.9V20a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3 19 19 0 0 1-6-6 19 19 0 0 1-3-8.3A2 2 0 0 1 4.5 2H8l2 5-2.5 1.5a14 14 0 0 0 6 6L15 12l5 2z"/></svg>;
    case "pin": return <svg {...props}><path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>;
    case "clock": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case "plus": return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "minus": return <svg {...props}><path d="M5 12h14"/></svg>;
    case "filter": return <svg {...props}><path d="M3 5h18M6 12h12M10 19h4"/></svg>;
    default: return null;
  }
}

window.LN_SHARED = { useCart, useWishlist, useFilters, Stars, Placeholder, Icon };
