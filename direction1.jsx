// Direction 1 — INDUSTRIAL GARAGE
// Raw, utilitarian. Heavy use of monospace, hairline grids, and the BMW-flag tri-stripe accent from the logo.

const D1 = (() => {
  const { useState, useEffect, useMemo, useRef } = React;
  const { useCart, useWishlist, useFilters, Stars, Placeholder, Icon } = window.LN_SHARED;
  const { INVENTORY, CATEGORIES, FITMENTS, SERVICES, REVIEWS, INSTAGRAM } = window.LN_DATA;

  // Brand tokens for D1
  const C = {
    bg: "#0b0b0d",
    panel: "#121317",
    line: "#23252b",
    fg: "#ececee",
    dim: "#8b8d94",
    red: "#e10600",
    blue: "#1f6feb",
    green: "#2ea043",
  };

  const TriStripe = ({ height = 3, style = {} }) => (
    <div style={{ display: "flex", height, ...style }}>
      <div style={{ flex: 1, background: C.red }} />
      <div style={{ flex: 1, background: C.blue }} />
      <div style={{ flex: 1, background: C.green }} />
    </div>
  );

  const Logo = ({ size = 28 }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: size, color: C.red, letterSpacing: "-0.02em", lineHeight: 1 }}>LN</span>
        <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: size * 0.75, color: C.fg, letterSpacing: "0.02em", lineHeight: 1, textTransform: "uppercase" }}>Motorsports</span>
      </div>
    </div>
  );

  // ---- Header ----
  function Header({ cart, onOpenCart, onOpenSearch, search, setSearch, onJump }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: C.bg, borderBottom: `1px solid ${C.line}` }}>
        {/* Announcement bar */}
        <div style={{ background: "#000", borderBottom: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "8px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'JetBrains Mono', ui-monospace, monospace", fontSize: 11, color: C.dim, letterSpacing: "0.06em", textTransform: "uppercase" }}>
            <div>FREE SHIPPING ON ORDERS OVER $99 · IN-SHOP TIRE INSTALL FROM $40</div>
            <div style={{ display: "flex", gap: 18 }}>
              <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="phone" size={12} /> (555) 217-0840</span>
              <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Icon name="pin" size={12} /> 412 Industrial Pkwy</span>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 24px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 32, alignItems: "center" }}>
          <Logo />

          {/* Search */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.dim, pointerEvents: "none" }}>
              <Icon name="search" size={16} />
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search part number, brand, or fitment…"
              style={{
                width: "100%", height: 44, background: C.panel, border: `1px solid ${C.line}`, color: C.fg,
                paddingLeft: 42, paddingRight: 14, fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                fontSize: 13, letterSpacing: "0.02em", outline: "none",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <IconBtn><Icon name="user" /></IconBtn>
            <IconBtn><Icon name="heart" /></IconBtn>
            <button
              onClick={onOpenCart}
              style={{ position: "relative", width: 44, height: 44, background: C.red, border: 0, color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
            >
              <Icon name="cart" />
              {cart.count > 0 && (
                <span style={{ position: "absolute", top: -6, right: -6, background: "#fff", color: "#000", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 999 }}>{cart.count}</span>
              )}
            </button>
          </div>
        </div>

        {/* Nav */}
        <div style={{ borderTop: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", gap: 0, alignItems: "stretch" }}>
            {["Shop All", "Tires", "Engine", "Exhaust", "Brakes", "Fluids", "Services", "Book Service", "Custom Builds"].map((n, i) => (
              <a
                key={n}
                href="#"
                onClick={(e) => { e.preventDefault(); if (n === "Services" || n === "Book Service") onJump?.(n); }}
                style={{
                  padding: "14px 18px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600,
                  fontSize: 13, letterSpacing: "0.12em", color: i === 0 ? C.fg : C.dim, textTransform: "uppercase",
                  textDecoration: "none", borderRight: i === 0 ? `1px solid ${C.line}` : "none",
                  borderLeft: i === 0 ? `1px solid ${C.line}` : "none",
                  background: i === 0 ? C.panel : "transparent",
                }}
              >
                {n}
              </a>
            ))}
          </div>
        </div>
        <TriStripe />
      </header>
    );
  }

  function IconBtn({ children }) {
    return (
      <button style={{ width: 44, height: 44, background: "transparent", border: `1px solid ${C.line}`, color: C.fg, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        {children}
      </button>
    );
  }

  // ---- Hero ----
  function Hero() {
    return (
      <section style={{ background: C.bg, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 0, minHeight: 540 }}>
          {/* Left: Type-driven */}
          <div style={{ padding: "72px 48px 72px 0", borderRight: `1px solid ${C.line}`, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 24, display: "flex", gap: 16, alignItems: "center" }}>
                <span style={{ width: 24, height: 1, background: C.red }} />
                EST. 2009 · INDEPENDENT MOTO SHOP
              </div>
              <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 96, lineHeight: 0.92, letterSpacing: "-0.025em", margin: 0, color: C.fg, textTransform: "uppercase" }}>
                Built<br />
                <span style={{ color: C.red }}>For The</span><br />
                Long Haul.
              </h1>
              <p style={{ marginTop: 28, color: C.dim, fontSize: 15, lineHeight: 1.7, maxWidth: 460 }}>
                Parts, tires, and full-service repair for sport bikes, ATVs, dirt bikes, and Harleys. Real mechanics. Honest quotes. Same-day tire mounts.
              </p>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 40 }}>
              <button style={btnPrimary}>SHOP INVENTORY <Icon name="arrow-right" size={14} /></button>
              <button style={btnGhost}>BOOK SERVICE</button>
            </div>
          </div>

          {/* Right: Featured "spec sheet" */}
          <div style={{ position: "relative", minHeight: 540 }}>
            <Placeholder label="FEATURED PRODUCT — AKRAPOVIČ EXHAUST · 2400×1600" tone="dark" accent={C.red} style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }} />
            {/* Spec block */}
            <div style={{ position: "absolute", left: 24, bottom: 24, background: "rgba(11,11,13,0.85)", backdropFilter: "blur(8px)", border: `1px solid ${C.line}`, padding: "20px 24px", maxWidth: 360, fontFamily: "'JetBrains Mono', monospace" }}>
              <div style={{ fontSize: 10, color: C.red, letterSpacing: "0.16em", marginBottom: 8 }}>FEATURED · IN STOCK</div>
              <div style={{ fontSize: 16, color: C.fg, fontWeight: 600, marginBottom: 12 }}>Akrapovič Slip-On Titanium</div>
              <div style={{ display: "flex", gap: 24, fontSize: 11, color: C.dim, marginBottom: 14 }}>
                <span>FITS: SPORT</span>
                <span>QTY: 03</span>
                <span>SKU: AK-7491</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 22, color: C.fg, fontWeight: 700 }}>$749.00</span>
                <span style={{ fontSize: 11, color: C.dim, textDecoration: "line-through" }}>$829.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ borderTop: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
            {[
              ["17 YRS", "in business"],
              ["1,200+", "5-star reviews"],
              ["48 HR", "tire turnaround"],
              ["30 MI", "pickup radius"],
            ].map(([k, v], i) => (
              <div key={i} style={{ padding: "22px 0", borderRight: i < 3 ? `1px solid ${C.line}` : "none", display: "flex", gap: 16, alignItems: "baseline" }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 28, color: C.fg, lineHeight: 1 }}>{k}</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim, letterSpacing: "0.1em", textTransform: "uppercase" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const btnPrimary = {
    background: C.red, color: "white", border: 0, padding: "16px 24px",
    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.16em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
  };
  const btnGhost = {
    background: "transparent", color: C.fg, border: `1px solid ${C.line}`, padding: "16px 24px",
    fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.16em",
    textTransform: "uppercase", cursor: "pointer",
  };

  // ---- Inventory Section ----
  function InventoryGrid({ filters, onOpenProduct, cart, wishlist }) {
    const list = useMemo(() => filters.filter(INVENTORY), [filters.search, filters.category, filters.fit, filters.sort, filters.priceMax]);

    return (
      <section id="inventory" style={{ background: C.bg, padding: "72px 0", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <SectionHeader kicker="01 / INVENTORY" title="Parts & Tires" subtitle="Filter by fitment and category. Real-time stock from the shop floor." />

          {/* Filter bar */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "end", marginTop: 32, marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${C.line}` }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CATEGORIES.map((c) => (
                <Chip key={c} active={filters.category === c} onClick={() => filters.setCategory(c)}>{c}</Chip>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <FitSelect value={filters.fit} onChange={filters.setFit} />
              <SortSelect value={filters.sort} onChange={filters.setSort} />
            </div>
          </div>

          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
            Showing {list.length} of {INVENTORY.length} items
          </div>

          {list.length === 0 ? (
            <div style={{ padding: 80, textAlign: "center", color: C.dim, border: `1px dashed ${C.line}` }}>No matches. Adjust filters.</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, border: `1px solid ${C.line}`, background: C.line }}>
              {list.map((p) => (
                <ProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  function Chip({ children, active, onClick }) {
    return (
      <button
        onClick={onClick}
        style={{
          padding: "8px 14px", background: active ? C.red : C.panel, border: `1px solid ${active ? C.red : C.line}`,
          color: active ? "white" : C.fg, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600,
          fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer",
        }}
      >
        {children}
      </button>
    );
  }

  function FitSelect({ value, onChange }) {
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} style={selectStyle}>
        {FITMENTS.map((f) => <option key={f} value={f}>FIT: {f.toUpperCase()}</option>)}
      </select>
    );
  }
  function SortSelect({ value, onChange }) {
    const opts = [["featured", "Featured"], ["price-asc", "Price ↑"], ["price-desc", "Price ↓"], ["rating", "Rating"], ["newest", "Newest"]];
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} style={selectStyle}>
        {opts.map(([v, l]) => <option key={v} value={v}>SORT: {l.toUpperCase()}</option>)}
      </select>
    );
  }
  const selectStyle = {
    padding: "10px 14px", background: C.panel, border: `1px solid ${C.line}`, color: C.fg,
    fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.08em", outline: "none",
  };

  function ProductCard({ p, onClick, cart, wishlist }) {
    const [hover, setHover] = useState(false);
    return (
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={onClick}
        style={{ background: C.bg, padding: 20, cursor: "pointer", position: "relative", transition: "background 0.2s" }}
      >
        {/* Image */}
        <div style={{ position: "relative", marginBottom: 14 }}>
          <Placeholder label={`${p.category.toUpperCase()} · ${p.name.split(" ").slice(0, 2).join(" ").toUpperCase()}`} ratio="1 / 1" tone="dark" accent={C.red} />
          {p.badge && (
            <div style={{ position: "absolute", top: 8, left: 8, background: p.badge === "Best Seller" ? C.red : p.badge === "New" ? C.green : C.blue, color: "white", padding: "3px 8px", fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
              {p.badge}
            </div>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); wishlist.toggle(p.id); }}
            style={{ position: "absolute", top: 8, right: 8, width: 30, height: 30, background: "rgba(11,11,13,0.7)", border: 0, color: wishlist.has(p.id) ? C.red : "white", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
          >
            <Icon name="heart" size={14} />
          </button>
        </div>

        {/* Meta */}
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
          {p.category} · {p.subcategory}
        </div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 17, color: C.fg, lineHeight: 1.2, minHeight: 40, marginBottom: 8 }}>{p.name}</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 10 }}>
          <Stars rating={p.rating} size={11} color={C.fg} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim }}>({p.reviews})</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, color: C.fg }}>${p.price.toFixed(2)}</span>
            {p.oldPrice && <span style={{ marginLeft: 8, fontSize: 12, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); cart.add(p); }}
            style={{ background: hover ? C.red : "transparent", color: hover ? "white" : C.fg, border: `1px solid ${hover ? C.red : C.line}`, padding: "6px 10px", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.15s" }}
          >
            + Add
          </button>
        </div>
      </div>
    );
  }

  function SectionHeader({ kicker, title, subtitle }) {
    return (
      <div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.red, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ width: 24, height: 1, background: C.red }} />
          {kicker}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 32 }}>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 56, lineHeight: 1, margin: 0, color: C.fg, textTransform: "uppercase", letterSpacing: "-0.01em" }}>{title}</h2>
          {subtitle && <p style={{ color: C.dim, fontSize: 14, lineHeight: 1.6, maxWidth: 420, margin: 0 }}>{subtitle}</p>}
        </div>
      </div>
    );
  }

  // ---- Services ----
  function ServicesSection({ onBook }) {
    return (
      <section id="services" style={{ background: C.panel, padding: "80px 0", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <SectionHeader kicker="02 / WORKSHOP" title="Services We Offer" subtitle="ASE-certified mechanics. Lifts for sport bikes, dirt, ATV, and Harleys. We work on what we sell." />

          <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, border: `1px solid ${C.line}`, background: C.line }}>
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.id} s={s} index={i} onBook={() => onBook(s)} />
            ))}
          </div>

          <div style={{ marginTop: 40, padding: "32px 40px", border: `1px solid ${C.red}`, background: C.bg, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32 }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.red, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 8 }}>BOOK ONLINE · 24/7</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 32, color: C.fg, textTransform: "uppercase" }}>Skip the wait. Reserve a lift in 60 seconds.</div>
            </div>
            <button onClick={() => onBook()} style={btnPrimary}>BOOK SERVICE <Icon name="arrow-right" size={14} /></button>
          </div>
        </div>
      </section>
    );
  }

  function ServiceCard({ s, index, onBook }) {
    const [hover, setHover] = useState(false);
    return (
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ background: hover ? C.bg : C.panel, padding: 28, position: "relative", transition: "all 0.2s", cursor: "pointer" }}
        onClick={onBook}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{ width: 48, height: 48, border: `1px solid ${hover ? C.red : C.line}`, color: hover ? C.red : C.fg, display: "inline-flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}>
            <Icon name={s.icon} size={22} stroke={1.5} />
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.12em" }}>0{index + 1}</div>
        </div>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: C.fg, textTransform: "uppercase", marginBottom: 8, lineHeight: 1.1 }}>{s.title}</div>
        <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.6, marginBottom: 18 }}>{s.desc}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: `1px solid ${C.line}`, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim, letterSpacing: "0.06em" }}>
          <span>{s.price}</span>
          <span>{s.duration}</span>
        </div>
      </div>
    );
  }

  // ---- Instagram ----
  function InstagramSection() {
    return (
      <section style={{ background: C.bg, padding: "80px 0", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
            <SectionHeader kicker="03 / FROM THE GARAGE" title="@LNMotorsports" />
            <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: C.fg, textDecoration: "none", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              <Icon name="instagram" size={16} /> Follow on Instagram
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 2 }}>
            {INSTAGRAM.map((post, i) => (
              <InstagramTile key={post.id} post={post} idx={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  function InstagramTile({ post, idx }) {
    const [hover, setHover] = useState(false);
    return (
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", cursor: "pointer" }}
      >
        <Placeholder label={`IG POST ${String(idx + 1).padStart(2, "0")}`} ratio="1 / 1" tone="dark" accent={C.red} style={{ height: "100%" }} />
        {hover && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(225,6,0,0.92)", color: "white", padding: 14, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.06em" }}>
            <Icon name="instagram" size={14} />
            <div>
              <div style={{ fontSize: 11, lineHeight: 1.5, marginBottom: 8, textTransform: "none", letterSpacing: 0 }}>{post.caption}</div>
              <div style={{ display: "flex", gap: 10, opacity: 0.9 }}>
                <span>♥ {post.likes}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---- Reviews ----
  function ReviewsSection() {
    const [idx, setIdx] = useState(0);
    const visible = [REVIEWS[idx % REVIEWS.length], REVIEWS[(idx + 1) % REVIEWS.length], REVIEWS[(idx + 2) % REVIEWS.length]];
    return (
      <section style={{ background: C.panel, padding: "80px 0", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "flex-end", marginBottom: 40 }}>
            <SectionHeader
              kicker="04 / WHAT RIDERS SAY"
              title="Google Reviews"
              subtitle={null}
            />
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                  <Stars rating={4.9} size={16} color={C.fg} />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 24, fontWeight: 700, color: C.fg }}>4.9</span>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.1em", textTransform: "uppercase" }}>Based on 1,247 Google reviews</div>
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                <button onClick={() => setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)} style={{ width: 40, height: 40, background: C.bg, border: `1px solid ${C.line}`, color: C.fg, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="arrow-left" size={14} /></button>
                <button onClick={() => setIdx((i) => (i + 1) % REVIEWS.length)} style={{ width: 40, height: 40, background: C.bg, border: `1px solid ${C.line}`, color: C.fg, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="arrow-right" size={14} /></button>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, border: `1px solid ${C.line}`, background: C.line }}>
            {visible.map((r, i) => (
              <div key={i} style={{ background: C.bg, padding: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <Stars rating={r.rating} size={14} color={C.red} />
                  <span style={{ display: "inline-flex", gap: 6, alignItems: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                    <Icon name="google" size={12} /> {r.source}
                  </span>
                </div>
                <p style={{ color: C.fg, fontSize: 14, lineHeight: 1.7, marginBottom: 18 }}>"{r.text}"</p>
                <div style={{ paddingTop: 16, borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim, letterSpacing: "0.06em" }}>
                  <span>{r.name}</span>
                  <span>{r.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, textAlign: "center" }}>
            <button style={btnGhost}>LEAVE A REVIEW ON GOOGLE</button>
          </div>
        </div>
      </section>
    );
  }

  // ---- Contact / Booking section + form ----
  function ContactBookSection({ onBook }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
    const [sent, setSent] = useState(false);
    const submit = (e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); setForm({ name: "", email: "", phone: "", message: "" }); };

    return (
      <section id="contact" style={{ background: C.bg, padding: "80px 0", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          {/* Left */}
          <div>
            <SectionHeader kicker="05 / VISIT THE SHOP" title="Find Us." />
            <div style={{ marginTop: 32, display: "grid", gap: 18 }}>
              {[
                { icon: "pin", label: "ADDRESS", value: "412 Industrial Pkwy, Building 3\nDenver, CO 80216" },
                { icon: "phone", label: "PHONE", value: "(555) 217-0840" },
                { icon: "clock", label: "HOURS", value: "Mon–Fri  9:00–18:00\nSat  10:00–16:00\nSun  Closed" },
              ].map((row) => (
                <div key={row.label} style={{ display: "grid", gridTemplateColumns: "44px 100px 1fr", gap: 16, padding: "16px 0", borderBottom: `1px solid ${C.line}` }}>
                  <div style={{ width: 36, height: 36, border: `1px solid ${C.line}`, color: C.red, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={row.icon} size={16} />
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.12em", paddingTop: 10 }}>{row.label}</div>
                  <div style={{ color: C.fg, fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-line", paddingTop: 8 }}>{row.value}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, height: 200, position: "relative", border: `1px solid ${C.line}` }}>
              <Placeholder label="MAP · 412 INDUSTRIAL PKWY" ratio="auto" tone="dark" accent={C.red} style={{ height: "100%" }} />
            </div>
          </div>

          {/* Right form */}
          <div>
            <SectionHeader kicker="06 / GET IN TOUCH" title="Send a Message" />
            <form onSubmit={submit} style={{ marginTop: 32, display: "grid", gap: 14 }}>
              <Input label="NAME" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <Input label="EMAIL" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                <Input label="PHONE" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              </div>
              <Input label="MESSAGE" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button type="submit" style={btnPrimary}>{sent ? "MESSAGE SENT ✓" : "SEND MESSAGE"} <Icon name="arrow-right" size={14} /></button>
                <button type="button" onClick={() => onBook()} style={btnGhost}>OR BOOK SERVICE</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  function Input({ label, value, onChange, type = "text", textarea }) {
    return (
      <label style={{ display: "block" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.16em", marginBottom: 6 }}>{label}</div>
        {textarea ? (
          <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} style={inputStyle} />
        ) : (
          <input type={type} value={value} onChange={(e) => onChange(e.target.value)} style={inputStyle} />
        )}
      </label>
    );
  }
  const inputStyle = {
    width: "100%", background: C.panel, border: `1px solid ${C.line}`, color: C.fg,
    padding: "12px 14px", fontFamily: "'Barlow Condensed', sans-serif", fontSize: 15, outline: "none", resize: "vertical",
  };

  // ---- Footer ----
  function Footer() {
    return (
      <footer style={{ background: "#000", color: C.fg }}>
        <TriStripe />
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "60px 24px 32px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1.2fr", gap: 48 }}>
          <div>
            <Logo size={26} />
            <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.7, marginTop: 18, maxWidth: 320 }}>
              Independent moto shop serving sport bike, ATV, dirt bike, and Harley riders since 2009.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
              <SocialBtn name="instagram" />
              <SocialBtn name="google" />
            </div>
          </div>
          {[
            ["Shop", ["Tires", "Engine", "Exhaust", "Brakes", "Fluids", "All Parts"]],
            ["Services", ["Tune-Ups", "Rebuilds", "Tire Install", "Custom Builds", "Pickup"]],
            ["Company", ["About", "Careers", "Reviews", "Contact"]],
          ].map(([title, items]) => (
            <div key={title}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.red, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 16 }}>{title}</div>
              <div style={{ display: "grid", gap: 10 }}>
                {items.map((i) => (
                  <a key={i} href="#" style={{ color: C.dim, fontSize: 13, textDecoration: "none" }}>{i}</a>
                ))}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.red, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 16 }}>Newsletter</div>
            <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.6, marginBottom: 14 }}>Get the drop list and shop specials.</p>
            <div style={{ display: "flex", border: `1px solid ${C.line}` }}>
              <input placeholder="email@example.com" style={{ flex: 1, background: "transparent", border: 0, color: C.fg, padding: "10px 12px", fontSize: 13, outline: "none" }} />
              <button style={{ background: C.red, border: 0, color: "white", padding: "0 14px", cursor: "pointer" }}><Icon name="arrow-right" size={14} /></button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "20px 24px", display: "flex", justifyContent: "space-between", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            <span>© 2026 LN Motorsports · Sport Bike / ATV / Dirt Bike & Harley</span>
            <span>Privacy · Terms · Sitemap</span>
          </div>
        </div>
      </footer>
    );
  }

  function SocialBtn({ name }) {
    return (
      <a href="#" style={{ width: 36, height: 36, border: `1px solid ${C.line}`, color: C.fg, display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
        <Icon name={name} size={14} />
      </a>
    );
  }

  // ---- Modals: Cart, Product, Booking ----
  function CartDrawer({ open, onClose, cart }) {
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)" }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 440, background: C.bg, borderLeft: `1px solid ${C.line}`, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 22, color: C.fg, textTransform: "uppercase" }}>Cart · {cart.count}</div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, color: C.fg, cursor: "pointer" }}><Icon name="close" /></button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px" }}>
            {cart.items.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center", color: C.dim }}>
                <div style={{ marginBottom: 12 }}><Icon name="cart" size={32} /></div>
                Cart is empty.
              </div>
            ) : (
              cart.items.map((i) => (
                <div key={i.id} style={{ padding: "16px 0", borderBottom: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "70px 1fr auto", gap: 14, alignItems: "center" }}>
                  <Placeholder label={i.category.toUpperCase()} ratio="1 / 1" tone="dark" accent={C.red} />
                  <div>
                    <div style={{ color: C.fg, fontSize: 13, fontWeight: 600, marginBottom: 6 }}>{i.name}</div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button onClick={() => cart.setQty(i.id, i.qty - 1)} style={qtyBtn}><Icon name="minus" size={10} /></button>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.fg, minWidth: 20, textAlign: "center" }}>{i.qty}</span>
                      <button onClick={() => cart.setQty(i.id, i.qty + 1)} style={qtyBtn}><Icon name="plus" size={10} /></button>
                      <button onClick={() => cart.remove(i.id)} style={{ marginLeft: 8, background: "transparent", border: 0, color: C.dim, fontSize: 11, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'JetBrains Mono', monospace" }}>Remove</button>
                    </div>
                  </div>
                  <div style={{ color: C.fg, fontWeight: 700, fontFamily: "'Barlow Condensed', sans-serif", fontSize: 18 }}>${(i.price * i.qty).toFixed(2)}</div>
                </div>
              ))
            )}
          </div>
          {cart.items.length > 0 && (
            <div style={{ padding: 24, borderTop: `1px solid ${C.line}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.dim, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                <span>Subtotal</span><span>${cart.subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: C.dim, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                <span>Shipping</span><span>{cart.subtotal > 99 ? "FREE" : "$9.95"}</span>
              </div>
              <button style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}>CHECKOUT — ${(cart.subtotal + (cart.subtotal > 99 ? 0 : 9.95)).toFixed(2)} <Icon name="arrow-right" size={14} /></button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const qtyBtn = { width: 24, height: 24, background: C.panel, border: `1px solid ${C.line}`, color: C.fg, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" };

  function ProductModal({ p, onClose, cart }) {
    const [qty, setQty] = useState(1);
    if (!p) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 1000, maxHeight: "90vh", background: C.bg, border: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
          <div style={{ position: "relative", borderRight: `1px solid ${C.line}`, minHeight: 500 }}>
            <Placeholder label={`${p.category.toUpperCase()} · ${p.name.toUpperCase()}`} ratio="auto" tone="dark" accent={C.red} style={{ height: "100%" }} />
            <div style={{ position: "absolute", left: 16, bottom: 16, display: "flex", gap: 8 }}>
              {[1,2,3,4].map(i => <div key={i} style={{ width: 56, height: 56, border: `1px solid ${C.line}`, background: C.panel, opacity: i === 1 ? 1 : 0.5 }}><Placeholder label="" ratio="1 / 1" tone="dark" accent={C.red} /></div>)}
            </div>
          </div>
          <div style={{ padding: 32, overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase" }}>{p.category} · {p.subcategory}</div>
              <button onClick={onClose} style={{ background: "transparent", border: 0, color: C.fg, cursor: "pointer" }}><Icon name="close" /></button>
            </div>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 36, color: C.fg, lineHeight: 1.05, margin: 0, textTransform: "uppercase" }}>{p.name}</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 12 }}>
              <Stars rating={p.rating} size={14} color={C.fg} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.dim }}>{p.rating} · {p.reviews} reviews</span>
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 16, alignItems: "baseline" }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 40, fontWeight: 800, color: C.fg }}>${p.price.toFixed(2)}</span>
              {p.oldPrice && <span style={{ fontSize: 16, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
            </div>

            {/* Spec table */}
            <div style={{ marginTop: 28, border: `1px solid ${C.line}`, fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>
              {[
                ["FITS", p.fits.join(" · ")],
                ["IN STOCK", `${p.stock} units`],
                ["SKU", `LN-${p.id.toString().padStart(5, "0")}`],
                ["SHIPS", "Same-day if ordered before 2pm"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "120px 1fr", borderBottom: `1px solid ${C.line}` }}>
                  <div style={{ padding: "10px 14px", color: C.dim, letterSpacing: "0.12em", borderRight: `1px solid ${C.line}` }}>{k}</div>
                  <div style={{ padding: "10px 14px", color: C.fg }}>{v}</div>
                </div>
              ))}
            </div>

            <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.7, marginTop: 20 }}>
              Real-world performance build with proven materials. We stock and install in-shop. Free curbside fitment check on tires.
            </p>

            <div style={{ marginTop: "auto", paddingTop: 24, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ display: "flex", border: `1px solid ${C.line}` }}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ ...qtyBtn, width: 38, height: 44, border: 0, borderRight: `1px solid ${C.line}` }}><Icon name="minus" size={12} /></button>
                <span style={{ width: 44, textAlign: "center", lineHeight: "44px", fontFamily: "'JetBrains Mono', monospace", color: C.fg }}>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} style={{ ...qtyBtn, width: 38, height: 44, border: 0, borderLeft: `1px solid ${C.line}` }}><Icon name="plus" size={12} /></button>
              </div>
              <button onClick={() => { cart.add(p, qty); onClose(); }} style={{ ...btnPrimary, flex: 1, justifyContent: "center" }}>ADD TO CART <Icon name="arrow-right" size={14} /></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function BookingModal({ open, service, onClose }) {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({ service: service?.id || "", date: "", time: "", bike: "", name: "", phone: "", email: "", notes: "" });
    useEffect(() => { if (open) { setStep(1); setData((d) => ({ ...d, service: service?.id || "" })); } }, [open, service]);
    if (!open) return null;
    const next = () => setStep((s) => s + 1);
    const back = () => setStep((s) => s - 1);

    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 720, background: C.bg, border: `1px solid ${C.line}` }}>
          <div style={{ padding: "20px 28px", borderBottom: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase" }}>STEP {step} OF 3</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 24, color: C.fg, textTransform: "uppercase", marginTop: 2 }}>Book Service</div>
            </div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, color: C.fg, cursor: "pointer" }}><Icon name="close" /></button>
          </div>
          <div style={{ padding: 28 }}>
            {step === 1 && (
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.14em", marginBottom: 12 }}>SELECT SERVICE</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                  {SERVICES.map((s) => (
                    <button key={s.id} onClick={() => setData({ ...data, service: s.id })} style={{ textAlign: "left", padding: 14, background: data.service === s.id ? C.red : C.panel, color: data.service === s.id ? "white" : C.fg, border: `1px solid ${data.service === s.id ? C.red : C.line}`, cursor: "pointer", display: "flex", gap: 12, alignItems: "center" }}>
                      <Icon name={s.icon} size={20} />
                      <div>
                        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, textTransform: "uppercase" }}>{s.title}</div>
                        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, opacity: 0.8, marginTop: 2 }}>{s.price} · {s.duration}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {step === 2 && (
              <div style={{ display: "grid", gap: 14 }}>
                <Input label="DATE" type="date" value={data.date} onChange={(v) => setData({ ...data, date: v })} />
                <div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: C.dim, letterSpacing: "0.16em", marginBottom: 6 }}>TIME</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
                    {["9:00", "10:30", "12:00", "13:30", "15:00", "16:30"].map((t) => (
                      <button key={t} onClick={() => setData({ ...data, time: t })} style={{ padding: 10, background: data.time === t ? C.red : C.panel, color: data.time === t ? "white" : C.fg, border: `1px solid ${data.time === t ? C.red : C.line}`, cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>{t}</button>
                    ))}
                  </div>
                </div>
                <Input label="BIKE / VEHICLE (Year Make Model)" value={data.bike} onChange={(v) => setData({ ...data, bike: v })} />
              </div>
            )}
            {step === 3 && (
              <div style={{ display: "grid", gap: 14 }}>
                <Input label="NAME" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <Input label="EMAIL" type="email" value={data.email} onChange={(v) => setData({ ...data, email: v })} />
                  <Input label="PHONE" type="tel" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} />
                </div>
                <Input label="NOTES (optional)" textarea value={data.notes} onChange={(v) => setData({ ...data, notes: v })} />
              </div>
            )}
          </div>
          <div style={{ padding: "16px 28px", borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between" }}>
            {step > 1 ? <button onClick={back} style={btnGhost}><Icon name="arrow-left" size={14} /> BACK</button> : <span />}
            {step < 3 ? (
              <button onClick={next} style={btnPrimary} disabled={step === 1 && !data.service}>NEXT <Icon name="arrow-right" size={14} /></button>
            ) : (
              <button onClick={onClose} style={btnPrimary}>CONFIRM BOOKING <Icon name="arrow-right" size={14} /></button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ---- Site Root ----
  function Site() {
    const cart = useCart();
    const wishlist = useWishlist();
    const filters = useFilters();
    const [cartOpen, setCartOpen] = useState(false);
    const [product, setProduct] = useState(null);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [bookingService, setBookingService] = useState(null);

    const openBooking = (s) => { setBookingService(s); setBookingOpen(true); };

    return (
      <div style={{ background: C.bg, color: C.fg, fontFamily: "'Inter', sans-serif", minHeight: "100%" }}>
        <Header cart={cart} onOpenCart={() => setCartOpen(true)} search={filters.search} setSearch={filters.setSearch} onJump={openBooking} />
        <Hero />
        <InventoryGrid filters={filters} onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <ServicesSection onBook={openBooking} />
        <InstagramSection />
        <ReviewsSection />
        <ContactBookSection onBook={openBooking} />
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
        <ProductModal p={product} onClose={() => setProduct(null)} cart={cart} />
        <BookingModal open={bookingOpen} service={bookingService} onClose={() => setBookingOpen(false)} />
      </div>
    );
  }

  return { Site };
})();

window.LN_D1 = D1;
