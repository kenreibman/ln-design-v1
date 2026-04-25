// LN Motorsports — Mobile homepage (D2v2 aesthetic, mobile layout)
// Wrapped in iOS device frame on the canvas.

const D2v2Mobile = (() => {
  const { useState, useMemo } = React;
  const { useCart, useWishlist, Stars, Placeholder, Icon } = window.LN_SHARED;
  const { INVENTORY, SERVICES, REVIEWS, INSTAGRAM } = window.LN_DATA;

  // Same palette as desktop d2v2
  const C = {
    bg: "#f5f3f0",
    fg: "#1a1a1c",
    dim: "#6b6b70",
    line: "#e2e0dc",
    soft: "#ece9e3",
    red: "#b32028",
    blue: "#1c4a73",
    green: "#2d5e3f",
    dark: "#0a0a0c",
  };

  const navLink = { fontFamily: "'Archivo Black', sans-serif", fontSize: 14, letterSpacing: "0.04em", textTransform: "uppercase", textDecoration: "none", color: C.fg };

  // ---------- Header ----------
  function MobileHeader({ cart, onMenu, onCart, onSearch }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 30 }}>
        {/* Thin info strip */}
        <div style={{ background: "#000", color: "white", fontSize: 10, padding: "6px 12px", display: "flex", justifyContent: "space-between", fontFamily: "'Archivo Black', sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          <span>⚡ FREE SHIP $99+</span>
          <span style={{ opacity: 0.7 }}>QUEENS, NY</span>
        </div>
        {/* Logo bar */}
        <div style={{ background: "#000", color: "white", padding: "10px 16px", display: "grid", gridTemplateColumns: "auto 1fr auto auto", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <button onClick={onMenu} style={{ background: "none", border: 0, color: "white", padding: 6, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M0 1h22M0 8h22M0 15h22" stroke="currentColor" strokeWidth="2"/></svg>
          </button>
          <img src="assets/ln-logo-original.png" alt="LN Motorsports" style={{ width: 168, height: "auto", display: "block", marginLeft: 4 }} />
          <button onClick={onSearch} style={{ background: "none", border: 0, color: "white", padding: 6, cursor: "pointer" }}><Icon name="search" size={20} /></button>
          <button onClick={onCart} style={{ background: C.red, border: 0, color: "white", padding: "8px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
            <Icon name="cart" size={16} />
            {cart.count > 0 && <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11 }}>{cart.count}</span>}
          </button>
        </div>
      </header>
    );
  }

  // ---------- Hero ----------
  function MobileHero({ onBook }) {
    return (
      <section style={{ background: C.dark, color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.4 }}>
          <Placeholder label="HERO · 1200×900" tone="dark" accent={C.red} style={{ height: "100%" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,12,0.6) 0%, rgba(10,10,12,0.4) 60%, rgba(10,10,12,0.95) 100%)" }} />
        <div style={{ position: "relative", padding: "32px 20px 28px" }}>
          <h1 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 40, lineHeight: 0.95, margin: 0, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
            PARTS,<br/>
            SERVICE,<br/>
            <span style={{ color: C.red }}>STREET-READY.</span>
          </h1>
          <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.55, color: "rgba(255,255,255,0.75)" }}>
            Queens' go-to indie shop for sport bike, ATV, dirt and Harley parts — plus a full-service workshop.
          </p>
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
            <button style={{ background: C.red, border: 0, color: "white", padding: "14px 18px", fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              SHOP TIRES & PARTS <Icon name="arrow-right" size={14} />
            </button>
            <button onClick={onBook} style={{ background: "transparent", border: "2px solid white", color: "white", padding: "12px 18px", fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>
              BOOK SERVICE
            </button>
          </div>
          <div style={{ marginTop: 26, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.15)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[["1,247", "★ Reviews"], ["1,247", "Tires/yr"], ["17 yrs", "Wrenching"]].map(([k, v]) => (
              <div key={v}>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 18, lineHeight: 1 }}>{k}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.55)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ---------- Category strip ----------
  function MobileCategoryStrip() {
    const cats = [
      { name: "Sport Bike", color: C.red, n: "01" },
      { name: "ATV", color: C.blue, n: "02" },
      { name: "Dirt Bike", color: C.green, n: "03" },
      { name: "Harley", color: C.dark, n: "04" },
    ];
    return (
      <section style={{ background: C.bg, padding: "28px 0 24px" }}>
        <div style={{ padding: "0 20px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>SHOP BY RIDE</h2>
          <a href="#" style={{ ...navLink, fontSize: 11, color: C.red }}>ALL →</a>
        </div>
        <div style={{ display: "flex", gap: 10, padding: "0 20px", overflowX: "auto" }}>
          {cats.map((c) => (
            <a key={c.name} href="#" style={{ flex: "0 0 130px", textDecoration: "none", color: "inherit" }}>
              <div style={{ position: "relative", aspectRatio: "1 / 1.2", overflow: "hidden", background: c.color }}>
                <Placeholder label={c.name.toUpperCase()} ratio="auto" tone="dark" accent={c.color} style={{ height: "100%", opacity: 0.7 }} />
                <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${c.color} 100%)` }} />
                <div style={{ position: "absolute", left: 12, bottom: 12, color: "white" }}>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 9, opacity: 0.7, letterSpacing: "0.14em" }}>{c.n} / 04</div>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, textTransform: "uppercase", letterSpacing: "-0.01em", marginTop: 2 }}>{c.name}</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    );
  }

  // ---------- Product card (mobile) ----------
  function MobileProductCard({ p, onClick, cart, wishlist }) {
    return (
      <div onClick={onClick} style={{ flex: "0 0 178px", background: "white", border: `1px solid ${C.line}`, cursor: "pointer", overflow: "hidden" }}>
        <div style={{ position: "relative", background: C.soft }}>
          <Placeholder label={p.category.toUpperCase()} ratio="1 / 1" tone="light" accent={C.red} />
          {p.badge && (
            <div style={{ position: "absolute", top: 8, left: 0, background: p.badge === "Best Seller" ? C.red : p.badge === "New" ? C.green : C.blue, color: "white", padding: "3px 10px", fontFamily: "'Archivo Black', sans-serif", fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {p.badge}
            </div>
          )}
          <button onClick={(e) => { e.stopPropagation(); wishlist.toggle(p.id); }} style={{ position: "absolute", top: 8, right: 8, width: 28, height: 28, background: "white", border: 0, color: wishlist.has(p.id) ? C.red : C.dim, cursor: "pointer", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="heart" size={12} />
          </button>
        </div>
        <div style={{ padding: 12 }}>
          <div style={{ fontSize: 9, color: C.dim, letterSpacing: "0.1em", textTransform: "uppercase" }}>{p.category}</div>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12, marginTop: 4, lineHeight: 1.25, minHeight: 30 }}>{p.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
            <Stars rating={p.rating} size={9} color={C.red} />
            <span style={{ fontSize: 9, color: C.dim }}>{p.reviews}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
            <div>
              <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14 }}>${p.price.toFixed(0)}</span>
              {p.oldPrice && <span style={{ fontSize: 10, color: C.dim, textDecoration: "line-through", marginLeft: 4 }}>${p.oldPrice.toFixed(0)}</span>}
            </div>
            <button onClick={(e) => { e.stopPropagation(); cart.add(p); }} style={{ background: C.fg, color: "white", border: 0, width: 28, height: 28, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 999 }}>
              <Icon name="plus" size={11} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Tires section ----------
  function MobileTires({ onOpenProduct, cart, wishlist }) {
    const tires = INVENTORY.filter((p) => p.category === "Tires").slice(0, 5);
    return (
      <section style={{ background: "white", padding: "32px 0 28px", borderTop: `1px solid ${C.line}` }}>
        <div style={{ padding: "0 20px", marginBottom: 14 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.red, letterSpacing: "0.14em" }}>◆ TIRE SHOP</div>
          <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, margin: "6px 0 4px", textTransform: "uppercase", letterSpacing: "-0.02em" }}>RUBBER FOR EVERY RIDE</h2>
          <p style={{ fontSize: 12, color: C.dim, margin: 0 }}>Sport, touring, off-road. Same-day install.</p>
        </div>
        <div style={{ display: "flex", gap: 10, padding: "0 20px", overflowX: "auto" }}>
          {tires.map((p) => <MobileProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
        </div>
      </section>
    );
  }

  // ---------- Parts section ----------
  function MobileParts({ onOpenProduct, cart, wishlist }) {
    const [tab, setTab] = useState("Best Sellers");
    const tabs = ["Best Sellers", "Engine", "Exhaust", "Brakes"];
    const list = useMemo(() => {
      if (tab === "Best Sellers") return INVENTORY.filter((p) => p.badge === "Best Seller" || p.rating >= 4.8).slice(0, 5);
      return INVENTORY.filter((p) => p.category === tab).slice(0, 5);
    }, [tab]);
    return (
      <section style={{ background: C.bg, padding: "32px 0 28px" }}>
        <div style={{ padding: "0 20px", marginBottom: 12 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.red, letterSpacing: "0.14em" }}>◆ PARTS DEPT</div>
          <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, margin: "6px 0 4px", textTransform: "uppercase", letterSpacing: "-0.02em" }}>BUILT TO RUN HARDER</h2>
        </div>
        <div style={{ display: "flex", gap: 6, padding: "0 20px", overflowX: "auto", marginBottom: 14 }}>
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: "0 0 auto", padding: "8px 14px", border: 0, background: tab === t ? C.fg : "white", color: tab === t ? "white" : C.fg, fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer" }}>{t}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, padding: "0 20px", overflowX: "auto" }}>
          {list.map((p) => <MobileProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
        </div>
      </section>
    );
  }

  // ---------- Promo ----------
  function MobilePromo({ onBook }) {
    return (
      <section style={{ background: C.dark, color: "white", padding: "32px 20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: "60%", height: "100%", background: `linear-gradient(135deg, ${C.red} 0%, ${C.red} 60%, transparent 100%)`, opacity: 0.85, clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: "0.14em" }}>◆ FULL-SERVICE WORKSHOP</div>
          <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 30, margin: "8px 0 0", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 0.95 }}>
            ONE-DAY<br/>TIRE INSTALL.<br/>WALK IN.
          </h2>
          <p style={{ fontSize: 13, marginTop: 12, color: "rgba(255,255,255,0.85)", lineHeight: 1.55 }}>
            Drop your bike before noon, ride home by 5. Mount, balance, alignment.
          </p>
          <button onClick={onBook} style={{ marginTop: 18, background: "white", color: C.fg, border: 0, padding: "12px 18px", fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
            BOOK NOW <Icon name="arrow-right" size={12} />
          </button>
        </div>
      </section>
    );
  }

  // ---------- Services ----------
  function MobileServices({ onBook }) {
    return (
      <section style={{ background: C.bg, padding: "32px 20px" }}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.red, letterSpacing: "0.14em" }}>◆ SERVICE BAY</div>
          <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, margin: "6px 0 4px", textTransform: "uppercase", letterSpacing: "-0.02em" }}>WE FIX. WE BUILD.</h2>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {SERVICES.slice(0, 5).map((s, i) => {
            const accent = [C.red, C.blue, C.green, C.fg, C.red][i % 5];
            return (
              <div key={s.id} onClick={() => onBook(s)} style={{ background: "white", border: `1px solid ${C.line}`, padding: 16, cursor: "pointer", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -6, right: -4, fontFamily: "'Archivo Black', sans-serif", fontSize: 56, color: C.soft, lineHeight: 1, letterSpacing: "-0.04em" }}>0{i+1}</div>
                <div style={{ position: "relative" }}>
                  <div style={{ width: 36, height: 36, background: accent, color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={s.icon} size={18} />
                  </div>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 15, marginTop: 10, textTransform: "uppercase", letterSpacing: "-0.01em" }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: C.dim, marginTop: 4, lineHeight: 1.45 }}>{s.desc}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                    <span style={{ color: accent }}>{s.price}</span>
                    <span style={{ color: C.dim }}>{s.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // ---------- Instagram ----------
  function MobileInstagram() {
    return (
      <section style={{ background: "white", padding: "32px 0 28px" }}>
        <div style={{ padding: "0 20px", marginBottom: 14, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.red, letterSpacing: "0.14em" }}>◆ @LNMOTORSPORTS</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, margin: "4px 0 0", textTransform: "uppercase", letterSpacing: "-0.02em" }}>FROM THE SHOP</h2>
          </div>
          <a href="#" style={{ ...navLink, fontSize: 11, color: C.red }}>FOLLOW →</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, padding: "0 2px" }}>
          {INSTAGRAM.slice(0, 9).map((post, i) => (
            <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden" }}>
              <Placeholder label={`IG ${String(i + 1).padStart(2, "0")}`} ratio="auto" tone="dark" accent={C.red} style={{ height: "100%" }} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ---------- Reviews ----------
  function MobileReviews() {
    const [idx, setIdx] = useState(0);
    const r = REVIEWS[idx];
    return (
      <section style={{ background: C.dark, color: "white", padding: "32px 20px" }}>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.6)", letterSpacing: "0.14em" }}>◆ WORD ON THE STREET</div>
        <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 26, margin: "6px 0 18px", textTransform: "uppercase", letterSpacing: "-0.02em" }}>RIDERS TALK.</h2>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", padding: 18 }}>
          <Stars rating={r.rating} size={12} color={C.red} />
          <p style={{ fontSize: 13, lineHeight: 1.6, marginTop: 10, marginBottom: 12 }}>"{r.text}"</p>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase" }}>{r.name}</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{r.bike}</div>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14, justifyContent: "center" }}>
          {REVIEWS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} style={{ width: 24, height: 4, border: 0, background: i === idx ? C.red : "rgba(255,255,255,0.2)", cursor: "pointer", padding: 0 }} />
          ))}
        </div>
      </section>
    );
  }

  // ---------- Final CTA ----------
  function MobileCTA({ onBook }) {
    return (
      <section style={{ background: "white", padding: "32px 20px", borderTop: `1px solid ${C.line}` }}>
        <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.red, letterSpacing: "0.14em" }}>◆ COME SAY HI</div>
        <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 28, margin: "6px 0 14px", textTransform: "uppercase", letterSpacing: "-0.02em", lineHeight: 0.95 }}>
          THE SHOP'S<br/>OPEN. ROLL IN.
        </h2>
        <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
          {[
            ["pin", "VISIT", "38-22 Northern Blvd, Queens NY 11101"],
            ["phone", "CALL", "(555) 217-0840"],
            ["clock", "HOURS", "Mon–Fri 9–6 · Sat 10–4"],
          ].map(([icon, label, value]) => (
            <div key={label} style={{ display: "grid", gridTemplateColumns: "32px 1fr", gap: 12, alignItems: "center", paddingBottom: 10, borderBottom: `1px solid ${C.line}` }}>
              <div style={{ width: 32, height: 32, background: C.fg, color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={icon} size={14} />
              </div>
              <div>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 9, color: C.dim, letterSpacing: "0.14em" }}>{label}</div>
                <div style={{ fontSize: 13, color: C.fg, marginTop: 2 }}>{value}</div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={onBook} style={{ width: "100%", marginTop: 18, background: C.red, border: 0, color: "white", padding: "14px 18px", fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          BOOK A SERVICE <Icon name="arrow-right" size={14} />
        </button>
      </section>
    );
  }

  // ---------- Footer ----------
  function MobileFooter() {
    return (
      <footer style={{ background: C.dark, color: "white", padding: "28px 20px 100px" }}>
        <img src="assets/ln-logo-original.png" alt="LN Motorsports" style={{ width: 220, height: "auto", display: "block", marginBottom: 14 }} />
        <p style={{ fontSize: 12, opacity: 0.6, lineHeight: 1.6, margin: 0 }}>
          Independent moto shop. Sport bike, ATV, dirt bike & Harley specialists since 2009.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 22 }}>
          {[["SHOP", ["Tires", "Engine", "Exhaust", "Brakes"]], ["SERVICES", ["Tune-Ups", "Rebuilds", "Tire Install"]], ["COMPANY", ["About", "Reviews", "Contact"]], ["VISIT", ["Queens NY", "Hours", "Directions"]]].map(([h, items]) => (
            <div key={h}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.12em", marginBottom: 8 }}>{h}</div>
              <div style={{ display: "grid", gap: 6 }}>
                {items.map((it) => (
                  <a key={it} href="#" style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>{it}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", fontSize: 10, color: "rgba(255,255,255,0.4)" }}>
          <span>© 2026 LN MOTORSPORTS</span>
          <span>QUEENS, NY</span>
        </div>
      </footer>
    );
  }

  // ---------- Drawer / Side menu ----------
  function MobileDrawer({ open, onClose }) {
    if (!open) return null;
    const NAV = ["Shop All", "Tires", "Engine", "Exhaust", "Brakes", "Drivetrain", "Services", "Book Now", "About", "Visit"];
    return (
      <div style={{ position: "absolute", inset: 0, zIndex: 50 }}>
        <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: "82%", background: "#000", color: "white", padding: 20, overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <img src="assets/ln-logo-original.png" alt="LN" style={{ width: 168, height: "auto" }} />
            <button onClick={onClose} style={{ background: "none", border: 0, color: "white", fontSize: 22, cursor: "pointer", padding: 4 }}>×</button>
          </div>
          <nav style={{ display: "grid", gap: 2 }}>
            {NAV.map((n, i) => (
              <a key={n} href="#" onClick={(e) => { e.preventDefault(); onClose(); }} style={{ padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Archivo Black', sans-serif", fontSize: 16, color: i === 0 ? C.red : "white", textDecoration: "none", letterSpacing: "0.02em", textTransform: "uppercase" }}>{n}</a>
            ))}
          </nav>
          <div style={{ marginTop: 24, fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
            <div>(555) 217-0840</div>
            <div>38-22 Northern Blvd, Queens NY</div>
            <div>Mon–Fri 9–6 · Sat 10–4</div>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Site ----------
  function Site() {
    const cart = useCart();
    const wishlist = useWishlist();
    const [drawer, setDrawer] = useState(false);
    const [, setProduct] = useState(null);
    const [, setBookingService] = useState(null);
    const noopBook = (s) => setBookingService(s || null);
    const noopCart = () => {};

    return (
      <div style={{ background: C.bg, color: C.fg, fontFamily: "'Inter', sans-serif", height: "100%", overflowY: "auto", overflowX: "hidden", position: "relative" }}>
        <MobileHeader cart={cart} onMenu={() => setDrawer(true)} onCart={noopCart} onSearch={() => {}} />
        <MobileHero onBook={() => noopBook()} />
        <MobileCategoryStrip />
        <MobileTires onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <MobileParts onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <MobilePromo onBook={() => noopBook()} />
        <MobileServices onBook={noopBook} />
        <MobileInstagram />
        <MobileReviews />
        <MobileCTA onBook={() => noopBook()} />
        <MobileFooter />
        <MobileDrawer open={drawer} onClose={() => setDrawer(false)} />
      </div>
    );
  }

  return { Site };
})();

window.LN_D2v2_Mobile = D2v2Mobile;
