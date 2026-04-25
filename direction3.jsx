// Direction 3 — PREMIUM HERITAGE
// Refined, editorial. Serif display + clean sans body. Warmer dark palette (espresso black + cream)
// with the LN red as the singular accent. Quieter, more luxurious — for a shop that takes builds seriously.

const D3 = (() => {
  const { useState, useEffect, useMemo } = React;
  const { useCart, useWishlist, useFilters, Stars, Placeholder, Icon } = window.LN_SHARED;
  const { INVENTORY, CATEGORIES, FITMENTS, SERVICES, REVIEWS, INSTAGRAM } = window.LN_DATA;

  const C = {
    bg: "#f6f2ec",      // warm cream
    panel: "#ffffff",
    soft: "#ece6dc",
    line: "#d8cfc1",
    fg: "#1a1714",      // espresso
    fg2: "#3a342d",
    dim: "#7a7167",
    red: "#b8191c",     // refined red, slightly muted from logo
    redDark: "#8a1216",
    gold: "#a88a3e",
  };

  const Logo = ({ light = false, size = 28 }) => (
    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
      <span style={{ fontFamily: "'Bodoni Moda', 'Playfair Display', serif", fontWeight: 900, fontSize: size, color: C.red, letterSpacing: "-0.04em", lineHeight: 1 }}>LN</span>
      <span style={{ fontFamily: "'Bodoni Moda', 'Playfair Display', serif", fontWeight: 500, fontSize: size * 0.62, color: light ? "#fff" : C.fg, letterSpacing: "0.18em", lineHeight: 1, textTransform: "uppercase" }}>Motorsports</span>
    </div>
  );

  const btnPrimary = {
    background: C.fg, color: C.bg, border: 0, padding: "14px 26px",
    fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 12, letterSpacing: "0.16em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
  };
  const btnRed = { ...btnPrimary, background: C.red, color: "white" };
  const btnGhost = { ...btnPrimary, background: "transparent", color: C.fg, border: `1px solid ${C.fg}` };

  function Header({ cart, onOpenCart, search, setSearch, onJump }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: C.bg, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ background: C.fg, color: C.bg, fontSize: 11, padding: "8px 0", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", fontFamily: "Inter, sans-serif" }}>
            <span>Complimentary shipping over $99 · Same-day tire mount</span>
            <span style={{ display: "flex", gap: 18, opacity: 0.85 }}>
              <span><Icon name="phone" size={11} /> (555) 217-0840</span>
              <span><Icon name="pin" size={11} /> 412 Industrial Pkwy, Denver</span>
            </span>
          </div>
        </div>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 36, alignItems: "center" }}>
          <div style={{ position: "relative", maxWidth: 360 }}>
            <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.dim }}><Icon name="search" size={16} /></div>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the inventory…"
              style={{ width: "100%", height: 42, background: "transparent", border: `1px solid ${C.line}`, color: C.fg, paddingLeft: 40, paddingRight: 14, fontFamily: "Inter, sans-serif", fontSize: 13, outline: "none", borderRadius: 0 }} />
          </div>
          <Logo size={32} />
          <div style={{ display: "flex", gap: 18, justifyContent: "flex-end", alignItems: "center" }}>
            <a href="#" style={{ color: C.fg, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", fontFamily: "Inter, sans-serif" }}>Account</a>
            <a href="#" style={{ color: C.fg }}><Icon name="heart" size={18} /></a>
            <button onClick={onOpenCart} style={{ position: "relative", background: "transparent", border: 0, cursor: "pointer", color: C.fg, display: "flex", alignItems: "center", gap: 6 }}>
              <Icon name="cart" size={20} />
              <span style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase" }}>Cart ({cart.count})</span>
            </button>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", gap: 36, justifyContent: "center" }}>
            {["Shop", "Tires", "Engine", "Exhaust", "Brakes", "Drivetrain", "Services", "Custom Builds", "Journal", "Visit"].map((n, i) => (
              <a key={n} href="#" onClick={(e) => { e.preventDefault(); if (n === "Services") onJump?.(); }}
                style={{ padding: "16px 0", fontFamily: "Inter, sans-serif", fontWeight: 500, fontSize: 12, letterSpacing: "0.18em", color: C.fg, textTransform: "uppercase", textDecoration: "none" }}>{n}</a>
            ))}
          </div>
        </div>
      </header>
    );
  }

  // ---- Hero — Editorial ----
  function Hero() {
    return (
      <section style={{ background: C.bg, padding: "64px 0 80px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: C.red, marginBottom: 20 }}>— Established 2009 —</div>
            <h1 style={{ fontFamily: "'Bodoni Moda', 'Playfair Display', serif", fontWeight: 500, fontSize: 110, lineHeight: 0.95, margin: 0, letterSpacing: "-0.02em", color: C.fg }}>
              The riders' <em style={{ color: C.red, fontStyle: "italic" }}>workshop.</em>
            </h1>
            <p style={{ marginTop: 24, fontSize: 17, lineHeight: 1.7, color: C.dim, maxWidth: 620, margin: "24px auto 0" }}>
              An independent moto shop in Denver — parts, tires, and full-service repair for sport bikes, ATVs, dirt and Harleys. Built by riders, for riders.
            </p>
            <div style={{ marginTop: 36, display: "flex", justifyContent: "center", gap: 14 }}>
              <button style={btnPrimary}>Browse Inventory <Icon name="arrow-right" size={12} /></button>
              <button style={btnGhost}>Book the Shop</button>
            </div>
          </div>

          {/* Editorial 3-image composition */}
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 16, marginTop: 16, height: 480 }}>
            <div style={{ position: "relative" }}>
              <Placeholder label="HERO — RESTORED VINTAGE BIKE · 1600×1800" tone="dark" accent={C.red} style={{ height: "100%" }} />
              <div style={{ position: "absolute", left: 24, bottom: 24, color: "white" }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 6, opacity: 0.85 }}>Custom Build · 01</div>
                <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 28, lineHeight: 1.1 }}>1978 CB750 Café</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 16 }}>
              <div style={{ position: "relative" }}>
                <Placeholder label="WORKSHOP DETAIL · 800×440" tone="dark" accent={C.red} style={{ height: "100%" }} />
              </div>
              <div style={{ position: "relative", background: C.fg, padding: 28, color: C.bg, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 28, lineHeight: 1.15 }}>"They treat every bike like it's their own."</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.7 }}>— Marcus T. · Google Review</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 16 }}>
              <div style={{ background: C.red, padding: 28, color: "white", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.85 }}>This week</div>
                <div>
                  <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 32, lineHeight: 1, marginBottom: 8 }}>10% off all Pirelli</div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>Through Sunday — in-shop install included.</div>
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <Placeholder label="TIRE DETAIL · 800×440" tone="dark" accent={C.red} style={{ height: "100%" }} />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ marginTop: 56, paddingTop: 36, paddingBottom: 8, borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", textAlign: "center" }}>
            {[["17 yrs", "in business"], ["1,247", "5★ reviews"], ["48 hrs", "tire turnaround"], ["30 mi", "pickup radius"]].map(([k, v], i) => (
              <div key={i} style={{ borderRight: i < 3 ? `1px solid ${C.line}` : "none", padding: "16px 0" }}>
                <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 36, color: C.fg, lineHeight: 1 }}>{k}</div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: C.dim, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: 8 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ---- Inventory ----
  function InventoryGrid({ filters, onOpenProduct, cart, wishlist }) {
    const list = useMemo(() => filters.filter(INVENTORY), [filters.search, filters.category, filters.fit, filters.sort, filters.priceMax]);
    return (
      <section id="inventory" style={{ background: C.panel, padding: "100px 0", borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <SectionHead num="I" title="The Inventory" subtitle="Curated selection of the parts and tires we'd run on our own bikes." />

          <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "240px 1fr", gap: 48 }}>
            <aside>
              <FilterGroup label="Category">
                {CATEGORIES.map((c) => (
                  <FilterRow key={c} active={filters.category === c} onClick={() => filters.setCategory(c)}>{c}</FilterRow>
                ))}
              </FilterGroup>
              <FilterGroup label="Fitment">
                {FITMENTS.map((f) => (
                  <FilterRow key={f} active={filters.fit === f} onClick={() => filters.setFit(f)}>{f}</FilterRow>
                ))}
              </FilterGroup>
              <FilterGroup label="Sort by">
                <select value={filters.sort} onChange={(e) => filters.setSort(e.target.value)} style={{ width: "100%", padding: "10px 12px", background: "white", border: `1px solid ${C.line}`, color: C.fg, fontFamily: "Inter, sans-serif", fontSize: 13, outline: "none" }}>
                  <option value="featured">Featured</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Rating</option><option value="newest">Newest</option>
                </select>
              </FilterGroup>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: C.dim, marginTop: 24 }}>
                Showing <strong style={{ color: C.fg }}>{list.length}</strong> of {INVENTORY.length}
              </div>
            </aside>

            <div>
              {list.length === 0 ? (
                <div style={{ padding: 80, textAlign: "center", color: C.dim, border: `1px dashed ${C.line}` }}>No matches.</div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
                  {list.map((p) => <ProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  function FilterGroup({ label, children }) {
    return (
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: C.fg, marginBottom: 12, paddingBottom: 10, borderBottom: `1px solid ${C.line}` }}>{label}</div>
        <div>{children}</div>
      </div>
    );
  }
  function FilterRow({ children, active, onClick }) {
    return (
      <button onClick={onClick} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 0", background: "transparent", border: 0, color: active ? C.red : C.fg2, cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: active ? 500 : 400, fontStyle: active ? "italic" : "normal" }}>
        {active ? "— " : ""}{children}
      </button>
    );
  }

  function ProductCard({ p, onClick, cart, wishlist }) {
    const [hover, setHover] = useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onClick} style={{ cursor: "pointer" }}>
        <div style={{ position: "relative", aspectRatio: "1/1", background: C.soft, marginBottom: 16, overflow: "hidden" }}>
          <Placeholder label={p.category.toUpperCase()} ratio="auto" tone="light" accent={C.red} style={{ height: "100%", transform: hover ? "scale(1.04)" : "scale(1)", transition: "transform 0.4s ease" }} />
          {p.badge && (
            <div style={{ position: "absolute", top: 14, left: 14, background: C.fg, color: C.bg, padding: "4px 10px", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", fontFamily: "Inter, sans-serif" }}>{p.badge}</div>
          )}
          <button onClick={(e) => { e.stopPropagation(); wishlist.toggle(p.id); }} style={{ position: "absolute", top: 12, right: 12, width: 34, height: 34, background: "rgba(255,255,255,0.92)", border: 0, color: wishlist.has(p.id) ? C.red : C.fg, cursor: "pointer", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="heart" size={14} /></button>
          {hover && (
            <button onClick={(e) => { e.stopPropagation(); cart.add(p); }} style={{ position: "absolute", left: 16, right: 16, bottom: 16, background: C.fg, color: C.bg, border: 0, padding: "12px 0", fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer" }}>+ Add to cart</button>
          )}
        </div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: C.dim, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 6 }}>{p.subcategory}</div>
        <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 19, color: C.fg, lineHeight: 1.25, marginBottom: 8 }}>{p.name}</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 8 }}>
          <Stars rating={p.rating} size={11} color={C.red} />
          <span style={{ fontSize: 11, color: C.dim, fontFamily: "Inter, sans-serif" }}>({p.reviews})</span>
        </div>
        <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 18, color: C.fg }}>
          ${p.price.toFixed(2)}
          {p.oldPrice && <span style={{ marginLeft: 10, fontSize: 13, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
        </div>
      </div>
    );
  }

  function SectionHead({ num, title, subtitle, light = false }) {
    return (
      <div style={{ textAlign: "center", color: light ? C.bg : C.fg }}>
        <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 14, fontStyle: "italic", color: C.red, marginBottom: 14, letterSpacing: "0.1em" }}>— {num} —</div>
        <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: 64, margin: 0, letterSpacing: "-0.015em", lineHeight: 1.05 }}>{title}</h2>
        {subtitle && <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.7, color: light ? "rgba(255,255,255,0.7)" : C.dim, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>{subtitle}</p>}
      </div>
    );
  }

  // ---- Services ----
  function ServicesSection({ onBook }) {
    return (
      <section id="services" style={{ background: C.bg, padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <SectionHead num="II" title="Services" subtitle="Everything from a quick chain & sprocket swap to a full ground-up custom build, performed in our Denver workshop." />
          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 0, border: `1px solid ${C.line}`, background: C.line }}>
            {SERVICES.map((s, i) => <SCard key={s.id} s={s} idx={i} onBook={() => onBook(s)} />)}
          </div>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <button onClick={() => onBook()} style={btnPrimary}>Reserve a Lift <Icon name="arrow-right" size={12} /></button>
          </div>
        </div>
      </section>
    );
  }

  function SCard({ s, idx, onBook }) {
    const [hover, setHover] = useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onBook}
        style={{ background: hover ? C.fg : C.bg, color: hover ? C.bg : C.fg, padding: "32px 36px", cursor: "pointer", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 24, alignItems: "center", transition: "all 0.2s" }}>
        <div style={{ fontFamily: "'Bodoni Moda', serif", fontStyle: "italic", fontSize: 24, color: hover ? C.red : C.red, opacity: hover ? 1 : 0.7 }}>0{idx + 1}</div>
        <div>
          <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 26, lineHeight: 1.15, marginBottom: 8 }}>{s.title}</div>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: hover ? 0.85 : 0.7, margin: 0 }}>{s.desc}</p>
          <div style={{ marginTop: 12, display: "flex", gap: 18, fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: hover ? 0.7 : 0.5 }}>
            <span>{s.price}</span><span>·</span><span>{s.duration}</span>
          </div>
        </div>
        <Icon name={hover ? "arrow-right" : s.icon} size={24} />
      </div>
    );
  }

  // ---- Reviews ----
  function ReviewsSection() {
    const [idx, setIdx] = useState(0);
    const r = REVIEWS[idx];
    return (
      <section style={{ background: C.fg, color: C.bg, padding: "100px 0" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <SectionHead num="III" title="What riders say" light />
          <div style={{ display: "flex", justifyContent: "center", gap: 12, alignItems: "center", marginTop: 24 }}>
            <Stars rating={4.9} size={18} color={C.red} />
            <span style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 22 }}>4.9 / 5</span>
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.55 }}>1,247 verified Google reviews</span>
          </div>

          <div style={{ marginTop: 56, padding: "0 60px" }}>
            <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 32, lineHeight: 1.5, fontStyle: "italic" }}>
              "{r.text}"
            </div>
            <div style={{ marginTop: 32, fontFamily: "Inter, sans-serif", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase" }}>
              {r.name} <span style={{ opacity: 0.5 }}>· {r.date}</span>
            </div>
          </div>

          <div style={{ marginTop: 48, display: "flex", gap: 6, justifyContent: "center" }}>
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} style={{ width: i === idx ? 32 : 8, height: 2, background: i === idx ? C.red : "rgba(255,255,255,0.3)", border: 0, cursor: "pointer", transition: "all 0.2s" }} />
            ))}
          </div>
          <div style={{ marginTop: 40 }}>
            <a href="#" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: C.red, textDecoration: "none", borderBottom: `1px solid ${C.red}`, paddingBottom: 4 }}>Leave a review on Google →</a>
          </div>
        </div>
      </section>
    );
  }

  // ---- Instagram ----
  function InstagramSection() {
    return (
      <section style={{ background: C.bg, padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <SectionHead num="IV" title="From the garage" subtitle="Follow the daily build progress, custom work, and shop life on Instagram." />
          <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
            {INSTAGRAM.map((p, i) => <IGTile key={p.id} post={p} idx={i} />)}
          </div>
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <a href="#" style={{ display: "inline-flex", gap: 10, alignItems: "center", fontFamily: "Inter, sans-serif", fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: C.fg, textDecoration: "none" }}>
              <Icon name="instagram" size={16} /> @lnmotorsports
            </a>
          </div>
        </div>
      </section>
    );
  }

  function IGTile({ post, idx }) {
    const [hover, setHover] = useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", cursor: "pointer" }}>
        <Placeholder label={`IG ${String(idx + 1).padStart(2, "0")}`} ratio="auto" tone="dark" accent={C.red} style={{ height: "100%", transform: hover ? "scale(1.05)" : "scale(1)", transition: "transform 0.5s" }} />
        {hover && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(26,23,20,0.9)", color: C.bg, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Icon name="instagram" size={18} />
            <div>
              <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 15, lineHeight: 1.4, fontStyle: "italic" }}>"{post.caption}"</div>
              <div style={{ marginTop: 10, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", fontFamily: "Inter, sans-serif", opacity: 0.7 }}>♥ {post.likes}</div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---- Visit / Contact ----
  function VisitSection({ onBook }) {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    return (
      <section style={{ background: C.panel, padding: "100px 0", borderTop: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 80 }}>
          <div>
            <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 14, fontStyle: "italic", color: C.red, marginBottom: 14 }}>— V —</div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: 56, margin: 0, lineHeight: 1.05, letterSpacing: "-0.015em" }}>Pay us a visit.</h2>
            <p style={{ marginTop: 18, fontSize: 15, lineHeight: 1.7, color: C.dim, maxWidth: 480 }}>The shop is open six days a week. Walk in for tire mounts and quick fixes, or book ahead for a service or consultation on a custom build.</p>
            <Placeholder label="MAP — 412 INDUSTRIAL PKWY · DENVER" ratio="16/9" tone="light" accent={C.red} style={{ marginTop: 32 }} />
            <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <InfoBlock label="Address" value={"412 Industrial Pkwy\nBldg 3, Denver CO 80216"} />
              <InfoBlock label="Phone" value={"(555) 217-0840"} />
              <InfoBlock label="Hours" value={"Mon–Fri  9 – 6\nSaturday  10 – 4\nSunday  closed"} />
              <InfoBlock label="Email" value={"shop@lnmotorsports.co"} />
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 14, fontStyle: "italic", color: C.red, marginBottom: 14 }}>— VI —</div>
            <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: 56, margin: 0, lineHeight: 1.05, letterSpacing: "-0.015em" }}>Or write us.</h2>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); setForm({ name: "", email: "", message: "" }); }} style={{ marginTop: 32, display: "grid", gap: 16 }}>
              <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
              <Field label="Message" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button type="submit" style={btnPrimary}>{sent ? "Sent ✓" : "Send Message"} <Icon name="arrow-right" size={12} /></button>
                <button type="button" onClick={() => onBook()} style={btnGhost}>Book Service</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  function InfoBlock({ label, value }) {
    return (
      <div>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: C.dim, marginBottom: 8 }}>{label}</div>
        <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 16, color: C.fg, whiteSpace: "pre-line", lineHeight: 1.5 }}>{value}</div>
      </div>
    );
  }

  function Field({ label, value, onChange, type = "text", textarea }) {
    return (
      <label style={{ display: "block", borderBottom: `1px solid ${C.line}`, paddingBottom: 8 }}>
        <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: C.dim, marginBottom: 6 }}>{label}</div>
        {textarea ? (
          <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3} style={{ width: "100%", border: 0, background: "transparent", fontFamily: "Inter, sans-serif", fontSize: 15, color: C.fg, outline: "none", resize: "vertical" }} />
        ) : (
          <input type={type} value={value} onChange={(e) => onChange(e.target.value)} style={{ width: "100%", border: 0, background: "transparent", fontFamily: "Inter, sans-serif", fontSize: 15, color: C.fg, outline: "none" }} />
        )}
      </label>
    );
  }

  // ---- Footer ----
  function Footer() {
    return (
      <footer style={{ background: C.fg, color: C.bg, padding: "80px 0 28px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <Logo light size={36} />
            <div style={{ marginTop: 14, fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", opacity: 0.6 }}>Sport Bike · ATV · Dirt Bike & Harley</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48, paddingTop: 40, borderTop: `1px solid rgba(246,242,236,0.15)` }}>
            {[["Shop", ["Tires", "Engine", "Exhaust", "Brakes", "Drivetrain"]], ["Workshop", ["Services", "Booking", "Custom Builds", "Pickup"]], ["Company", ["About", "Journal", "Reviews", "Careers"]], ["Visit", ["412 Industrial Pkwy", "Denver, CO 80216", "(555) 217-0840"]]].map(([t, items]) => (
              <div key={t}>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: C.red, marginBottom: 16 }}>{t}</div>
                <div style={{ display: "grid", gap: 10 }}>{items.map((i) => <a key={i} href="#" style={{ color: "rgba(246,242,236,0.65)", fontSize: 13, textDecoration: "none" }}>{i}</a>)}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 60, paddingTop: 24, borderTop: `1px solid rgba(246,242,236,0.15)`, display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.5, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Inter, sans-serif" }}>
            <span>© 2026 LN Motorsports — All Rights Reserved</span>
            <span>Privacy · Terms</span>
          </div>
        </div>
      </footer>
    );
  }

  // ---- Modals ----
  function CartDrawer({ open, onClose, cart }) {
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)" }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 440, background: C.bg, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "22px 28px", borderBottom: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 26 }}>Your Cart <span style={{ color: C.dim, fontSize: 16 }}>· {cart.count}</span></div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, cursor: "pointer", color: C.fg }}><Icon name="close" /></button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "0 28px" }}>
            {cart.items.length === 0 ? <div style={{ padding: 60, textAlign: "center", color: C.dim, fontFamily: "'Bodoni Moda', serif", fontStyle: "italic" }}>Your cart is empty.</div> : cart.items.map((i) => (
              <div key={i.id} style={{ padding: "20px 0", borderBottom: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "70px 1fr auto", gap: 16, alignItems: "center" }}>
                <Placeholder label="" ratio="1/1" tone="light" accent={C.red} />
                <div>
                  <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 15, lineHeight: 1.3 }}>{i.name}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                    <button onClick={() => cart.setQty(i.id, i.qty - 1)} style={qb(C)}><Icon name="minus" size={10} /></button>
                    <span style={{ fontSize: 13, minWidth: 18, textAlign: "center", fontFamily: "Inter, sans-serif" }}>{i.qty}</span>
                    <button onClick={() => cart.setQty(i.id, i.qty + 1)} style={qb(C)}><Icon name="plus" size={10} /></button>
                    <button onClick={() => cart.remove(i.id)} style={{ marginLeft: 6, background: "transparent", border: 0, color: C.dim, fontSize: 11, cursor: "pointer", textDecoration: "underline", fontFamily: "Inter, sans-serif" }}>remove</button>
                  </div>
                </div>
                <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 17 }}>${(i.price * i.qty).toFixed(2)}</div>
              </div>
            ))}
          </div>
          {cart.items.length > 0 && (
            <div style={{ padding: 28, borderTop: `1px solid ${C.line}`, background: C.panel }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: "Inter, sans-serif", fontSize: 13, color: C.dim }}><span>Subtotal</span><span>${cart.subtotal.toFixed(2)}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontFamily: "Inter, sans-serif", fontSize: 13, color: C.dim }}><span>Shipping</span><span>{cart.subtotal > 99 ? "Free" : "$9.95"}</span></div>
              <button style={{ ...btnPrimary, width: "100%", justifyContent: "center" }}>Checkout — ${(cart.subtotal + (cart.subtotal > 99 ? 0 : 9.95)).toFixed(2)} <Icon name="arrow-right" size={12} /></button>
            </div>
          )}
        </div>
      </div>
    );
  }
  const qb = (C) => ({ width: 22, height: 22, background: C.soft, border: `1px solid ${C.line}`, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" });

  function ProductModal({ p, onClose, cart }) {
    const [qty, setQty] = useState(1);
    if (!p) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 1000, maxHeight: "90vh", background: C.bg, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
          <Placeholder label={p.name.toUpperCase()} ratio="auto" tone="light" accent={C.red} style={{ height: "100%", minHeight: 540 }} />
          <div style={{ padding: 40, overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.2em", textTransform: "uppercase" }}>{p.category} · {p.subcategory}</div>
              <button onClick={onClose} style={{ background: "transparent", border: 0, cursor: "pointer", color: C.fg }}><Icon name="close" /></button>
            </div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 500, fontSize: 38, margin: "16px 0 14px", lineHeight: 1.1, letterSpacing: "-0.01em" }}>{p.name}</h3>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 18 }}>
              <Stars rating={p.rating} size={13} color={C.red} />
              <span style={{ fontSize: 12, color: C.dim, fontFamily: "Inter, sans-serif" }}>{p.rating} · {p.reviews} reviews</span>
            </div>
            <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: `1px solid ${C.line}` }}>
              <span style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 36 }}>${p.price.toFixed(2)}</span>
              {p.oldPrice && <span style={{ marginLeft: 14, fontSize: 16, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
            </div>
            <p style={{ color: C.fg2, fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>Real-world tested kit we install in-shop. {p.stock} units in stock — ships same-day if ordered before 2pm. Fits {p.fits.join(", ")}.</p>
            <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
              {[["Fits", p.fits.join(" · ")], ["Stock", `${p.stock} units`], ["SKU", `LN-${p.id.toString().padStart(5, "0")}`]].map(([k, v]) => (
                <div key={k} style={{ display: "grid", gridTemplateColumns: "100px 1fr", fontFamily: "Inter, sans-serif", fontSize: 13 }}>
                  <span style={{ color: C.dim, letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 11 }}>{k}</span>
                  <span style={{ color: C.fg }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "auto", display: "flex", gap: 12 }}>
              <div style={{ display: "flex", border: `1px solid ${C.line}` }}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 36, height: 44, background: C.soft, border: 0, cursor: "pointer" }}><Icon name="minus" size={12} /></button>
                <span style={{ width: 44, lineHeight: "44px", textAlign: "center", fontFamily: "'Bodoni Moda', serif", fontSize: 16 }}>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} style={{ width: 36, height: 44, background: C.soft, border: 0, cursor: "pointer" }}><Icon name="plus" size={12} /></button>
              </div>
              <button onClick={() => { cart.add(p, qty); onClose(); }} style={{ ...btnPrimary, flex: 1, justifyContent: "center" }}>Add to Cart <Icon name="arrow-right" size={12} /></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function BookingModal({ open, service, onClose }) {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({ service: service?.id || "", date: "", time: "", bike: "", name: "", phone: "", email: "" });
    useEffect(() => { if (open) { setStep(1); setData((d) => ({ ...d, service: service?.id || "" })); } }, [open, service]);
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 720, background: C.bg, overflow: "hidden" }}>
          <div style={{ padding: "24px 32px", borderBottom: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.18em", textTransform: "uppercase" }}>Step {step} of 3</div>
              <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 28, marginTop: 4 }}>Reserve a Service</div>
            </div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, cursor: "pointer", color: C.fg }}><Icon name="close" /></button>
          </div>
          <div style={{ padding: 32 }}>
            {step === 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                {SERVICES.map((s) => (
                  <button key={s.id} onClick={() => setData({ ...data, service: s.id })} style={{ textAlign: "left", padding: 16, background: data.service === s.id ? C.fg : C.panel, color: data.service === s.id ? C.bg : C.fg, border: `1px solid ${C.line}`, cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }}>
                    <Icon name={s.icon} size={22} />
                    <div>
                      <div style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 17 }}>{s.title}</div>
                      <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, opacity: 0.7, marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>{s.price} · {s.duration}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            {step === 2 && (
              <div style={{ display: "grid", gap: 18 }}>
                <Field label="Preferred Date" type="date" value={data.date} onChange={(v) => setData({ ...data, date: v })} />
                <div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: C.dim, marginBottom: 10 }}>Time</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
                    {["9:00", "10:30", "12:00", "13:30", "15:00", "16:30"].map((t) => (
                      <button key={t} onClick={() => setData({ ...data, time: t })} style={{ padding: 10, background: data.time === t ? C.fg : C.panel, color: data.time === t ? C.bg : C.fg, border: `1px solid ${C.line}`, cursor: "pointer", fontFamily: "'Bodoni Moda', serif", fontSize: 14 }}>{t}</button>
                    ))}
                  </div>
                </div>
                <Field label="Year, Make, Model" value={data.bike} onChange={(v) => setData({ ...data, bike: v })} />
              </div>
            )}
            {step === 3 && (
              <div style={{ display: "grid", gap: 18 }}>
                <Field label="Name" value={data.name} onChange={(v) => setData({ ...data, name: v })} />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                  <Field label="Email" type="email" value={data.email} onChange={(v) => setData({ ...data, email: v })} />
                  <Field label="Phone" type="tel" value={data.phone} onChange={(v) => setData({ ...data, phone: v })} />
                </div>
              </div>
            )}
          </div>
          <div style={{ padding: "20px 32px", borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between" }}>
            {step > 1 ? <button onClick={() => setStep(step - 1)} style={btnGhost}><Icon name="arrow-left" size={12} /> Back</button> : <span />}
            {step < 3 ? <button onClick={() => setStep(step + 1)} style={btnPrimary}>Continue <Icon name="arrow-right" size={12} /></button> : <button onClick={onClose} style={btnRed}>Confirm Booking <Icon name="arrow-right" size={12} /></button>}
          </div>
        </div>
      </div>
    );
  }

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
      <div style={{ background: C.bg, color: C.fg, fontFamily: "Inter, sans-serif", minHeight: "100%" }}>
        <Header cart={cart} onOpenCart={() => setCartOpen(true)} search={filters.search} setSearch={filters.setSearch} onJump={openBooking} />
        <Hero />
        <InventoryGrid filters={filters} onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <ServicesSection onBook={openBooking} />
        <ReviewsSection />
        <InstagramSection />
        <VisitSection onBook={openBooking} />
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
        <ProductModal p={product} onClose={() => setProduct(null)} cart={cart} />
        <BookingModal open={bookingOpen} service={bookingService} onClose={() => setBookingOpen(false)} />
      </div>
    );
  }

  return { Site };
})();

window.LN_D3 = D3;
