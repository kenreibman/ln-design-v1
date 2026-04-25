// Direction 2 v2 — RevZilla-style restructure
// Same race-inspired bold aesthetic as D2, but homepage flow:
// Hero -> Quick category strip -> Featured Tires -> Featured Parts ->
// Promo banner -> Services -> Instagram -> Reviews -> CTA -> Footer

const D2v2 = (() => {
  const { useState, useEffect, useMemo } = React;
  const { useCart, useWishlist, useFilters, Stars, Placeholder, Icon } = window.LN_SHARED;
  const { INVENTORY, SERVICES, REVIEWS, INSTAGRAM } = window.LN_DATA;

  const C = {
    bg: "#f5f3f0", panel: "#fff", soft: "#ebe8e3", line: "#d8d4cc",
    fg: "#1a1a1e", dim: "#6b6e76",
    red: "#b32028", redDark: "#8a1820", blue: "#1e3a5f", green: "#2d5a3d", dark: "#1a1a1e"
  };

  const Chevrons = ({ height = 2 }) =>
  <div style={{ height, background: C.red }} />;


  const Logo = ({ size = 64, onDark = false, width, maxHeight }) => {
    const src = onDark ? "assets/ln-logo-original.png" : "assets/ln-logo-light.png";
    let style;
    if (width) {
      style = { width, height: "auto", display: "block" };
      if (maxHeight) {
        style = { maxWidth: width, maxHeight, width: "auto", height: "auto", display: "block", objectFit: "contain" };
      }
    } else {
      style = { height: size, width: "auto", display: "block" };
    }
    return <img src={src} alt="LN Motorsports" style={{ ...style, width: "200px", objectFit: "cover", padding: "0px 12px 12px" }} />;
  };


  const btnRed = {
    background: C.red, color: "white", border: 0, padding: "16px 26px",
    fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
    borderRadius: 2
  };
  const btnDark = { ...btnRed, background: C.dark };
  const btnOutline = {
    background: "transparent", color: C.fg, border: `2px solid ${C.fg}`, padding: "14px 22px",
    fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8
  };

  const iconBtn = { width: 40, height: 40, background: "transparent", border: "none", color: "inherit", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 4 };
  const navLink = { fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.04em", textTransform: "uppercase", textDecoration: "none" };
  const NAV = ["Shop All", "Tires", "Parts", "Services", "About", "Visit"];

  // Variant A — original Direction 2 nav: 3-row (info strip, logo+search+icons, category bar)
  function HeaderA({ cart, onOpenCart, onJumpServices, onJumpBook, onOpenSearch, search, setSearch }) {
    const iconBtnA = { width: 44, height: 44, background: "transparent", border: `1px solid ${C.line}`, color: C.fg, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 4 };
    const catLinks = ["Shop All", "Tires", "Engine", "Exhaust", "Brakes", "Fluids", "Drivetrain"];
    const rightLinks = ["Services", "Book Now", "Visit Shop"];
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50 }}>
        {/* Row 1: thin dark info strip */}
        <div style={{ background: "#000", color: "white", fontSize: 12, padding: "8px 0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", letterSpacing: "0.08em", textTransform: "uppercase" }}>⚡ FREE SHIP $99+ · SAME-DAY TIRE MOUNTS</span>
            <span style={{ display: "flex", gap: 18, opacity: 0.85 }}>
              <span><Icon name="phone" size={11} /> (555) 217-0840</span>
              <span><Icon name="pin" size={11} /> New York, NY</span>
            </span>
          </div>
        </div>
        {/* Row 2: logo + search + icons */}
        <div style={{ background: "#000", color: "white", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "8px 24px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 36, alignItems: "center" }}>
            <Logo width={250} onDark />
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.5)" }}><Icon name="search" size={18} /></div>
              <input value={search || ""} onChange={(e) => setSearch && setSearch(e.target.value)} placeholder="Search 50,000+ parts, tires, accessories…"
              style={{ width: "100%", height: 48, background: "rgba(255,255,255,0.08)", border: `2px solid transparent`, color: "white", paddingLeft: 48, paddingRight: 16, fontFamily: "Inter, sans-serif", fontSize: 14, outline: "none", borderRadius: 4 }} />
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <button style={{ ...iconBtnA, color: "white", borderColor: "rgba(255,255,255,0.2)" }}><Icon name="user" /></button>
              <button style={{ ...iconBtnA, color: "white", borderColor: "rgba(255,255,255,0.2)" }}><Icon name="heart" /></button>
              <button onClick={onOpenCart} style={{ ...iconBtnA, position: "relative", background: C.red, color: "white", borderColor: C.red }}>
                <Icon name="cart" />
                {cart.count > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "white", color: C.dark, fontFamily: "'Archivo Black', sans-serif", fontSize: 10, padding: "2px 6px", borderRadius: 999 }}>{cart.count}</span>}
              </button>
            </div>
          </div>
          {/* Row 3: category nav bar */}
          <div style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, background: "#000" }}>
            <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", gap: 28 }}>
              {catLinks.map((n, i) =>
              <a key={n} href="#" style={{ padding: "14px 0", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, letterSpacing: "0.04em", color: i === 0 ? C.red : "rgba(255,255,255,0.85)", textTransform: "uppercase", textDecoration: "none", borderBottom: i === 0 ? `3px solid ${C.red}` : "3px solid transparent" }}>{n}</a>
              )}
              <span style={{ flex: 1 }} />
              {rightLinks.map((n) =>
              <a key={n} href="#" onClick={(e) => {e.preventDefault();if (n === "Services") onJumpServices?.();if (n === "Book Now") onJumpBook?.();}} style={{ padding: "14px 0", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, letterSpacing: "0.04em", color: n === "Book Now" ? C.red : "rgba(255,255,255,0.85)", textTransform: "uppercase", textDecoration: "none" }}>{n}</a>
              )}
            </div>
          </div>
        </div>
      </header>);

  }

  // Variant B — centered logo, nav split below in two halves
  function HeaderB({ cart, onOpenCart, onJumpServices, onOpenSearch }) {
    const left = ["Shop All", "Tires", "Parts"];
    const right = ["Services", "About", "Visit"];
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: "white", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 24px", display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 24 }}>
          <nav style={{ display: "flex", justifyContent: "flex-end", gap: 28 }}>
            {left.map((n) => <a key={n} href="#" style={{ ...navLink, color: C.fg }}>{n}</a>)}
          </nav>
          <Logo size={34} />
          <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 28 }}>
            <nav style={{ display: "flex", gap: 28 }}>
              {right.map((n) => <a key={n} href="#" onClick={(e) => {e.preventDefault();if (n === "Services") onJumpServices();}} style={{ ...navLink, color: C.fg }}>{n}</a>)}
            </nav>
            <div style={{ display: "flex", gap: 4, marginLeft: "auto" }}>
              <button onClick={onOpenSearch} style={iconBtn}><Icon name="search" size={18} /></button>
              <button onClick={onOpenCart} style={{ ...iconBtn, position: "relative" }}>
                <Icon name="cart" size={18} />
                {cart.count > 0 && <span style={{ position: "absolute", top: 2, right: 0, background: C.red, color: "white", fontFamily: "'Archivo Black', sans-serif", fontSize: 9, padding: "1px 5px", borderRadius: 999 }}>{cart.count}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>);

  }

  // Variant C — dark bar, single line, logo + nav left, phone + cart right
  function HeaderC({ cart, onOpenCart, onJumpServices, onOpenSearch }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50, background: C.dark, color: "white", borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", gap: 40 }}>
          <Logo light />
          <nav style={{ display: "flex", gap: 28, marginLeft: 12 }}>
            {NAV.map((n, i) =>
            <a key={n} href="#" onClick={(e) => {e.preventDefault();if (n === "Services") onJumpServices();}}
            style={{ ...navLink, color: i === 0 ? "white" : "rgba(255,255,255,0.7)" }}>{n}</a>
            )}
          </nav>
          <span style={{ flex: 1 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 13, fontFamily: "'Archivo Black', sans-serif", letterSpacing: "0.04em", textTransform: "uppercase" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.85 }}><Icon name="phone" size={13} /> (555) 217-0840</span>
            <button onClick={onOpenSearch} style={{ ...iconBtn, color: "white" }}><Icon name="search" size={18} /></button>
            <button onClick={onOpenCart} style={{ background: C.red, color: "white", border: 0, padding: "10px 18px", display: "inline-flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", borderRadius: 2 }}>
              <Icon name="cart" size={14} /> Cart {cart.count > 0 && `(${cart.count})`}
            </button>
          </div>
        </div>
      </header>);

  }

  // Variant D — two-row, ultra-clean: top thin info strip, bottom logo + nav + cart
  function HeaderD({ cart, onOpenCart, onJumpServices, onJumpBook, onOpenSearch }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ background: C.dark, color: "rgba(255,255,255,0.7)", fontSize: 11, padding: "8px 0", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "'Archivo Black', sans-serif" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between" }}>
            <span>Free shipping over $99 · Same-day tire mounts</span>
            <span style={{ display: "flex", gap: 22 }}>
              <span><Icon name="phone" size={11} /> (555) 217-0840</span>
              <span><Icon name="pin" size={11} /> Queens, NY</span>
              <a href="#" onClick={(e) => {e.preventDefault();onJumpBook();}} style={{ color: "white", textDecoration: "none" }}>Book Service →</a>
            </span>
          </div>
        </div>
        <div style={{ background: "white", borderBottom: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "22px 24px", display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 40 }}>
            <Logo size={120} />
            <nav style={{ display: "flex", justifyContent: "center", gap: 36 }}>
              {NAV.map((n, i) =>
              <a key={n} href="#" onClick={(e) => {e.preventDefault();if (n === "Services") onJumpServices();}}
              style={{ ...navLink, color: i === 0 ? C.red : C.fg }}>{n}</a>
              )}
            </nav>
            <div style={{ display: "flex", gap: 4 }}>
              <button onClick={onOpenSearch} style={iconBtn}><Icon name="search" size={18} /></button>
              <button style={iconBtn}><Icon name="heart" size={18} /></button>
              <button onClick={onOpenCart} style={{ ...iconBtn, position: "relative" }}>
                <Icon name="cart" size={18} />
                {cart.count > 0 && <span style={{ position: "absolute", top: 2, right: 0, background: C.red, color: "white", fontFamily: "'Archivo Black', sans-serif", fontSize: 9, padding: "1px 5px", borderRadius: 999 }}>{cart.count}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>);

  }

  // Search overlay (replaces inline search bar)
  function SearchOverlay({ open, onClose, search, setSearch }) {
    if (!open) return null;
    return (
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(20,20,24,0.85)", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 120 }}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 720, background: "white", padding: 8, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ paddingLeft: 16, color: C.dim }}><Icon name="search" size={20} /></div>
          <input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search parts, tires, accessories…" style={{ flex: 1, height: 56, border: 0, outline: "none", fontSize: 18, fontFamily: "Inter, sans-serif" }} />
          <button onClick={onClose} style={{ ...iconBtn, color: C.dim }}><Icon name="close" size={18} /></button>
        </div>
      </div>);

  }

  // ---- HERO ----
  function Hero({ onShop, onBook }) {
    return (
      <section style={{ background: C.dark, color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Placeholder label="HERO ACTION SHOT — RIDER IN MOTION · 2400×900" tone="dark" accent={C.red} style={{ height: "100%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(10,10,12,0.95) 0%, rgba(10,10,12,0.78) 50%, rgba(10,10,12,0.3) 100%)" }} />
        </div>
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "30%", background: C.red, opacity: 0.6 }} />

        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "100px 24px 110px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <h1 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 84, lineHeight: 0.95, margin: 0, letterSpacing: "-0.04em", textTransform: "uppercase" }}>
              PARTS,<br />
              <span style={{ color: "white" }}>SERVICE,</span><br />
              <span style={{ color: C.red }}>STREET-READY.</span>
            </h1>
            <p style={{ marginTop: 24, fontSize: 17, lineHeight: 1.6, maxWidth: 520, color: "rgba(255,255,255,0.8)" }}>
              Queens' go-to indie shop for sport bike, ATV, dirt and Harley parts — plus a full-service workshop run by riders who actually ride.
            </p>
            <div style={{ marginTop: 36, display: "flex", gap: 16, alignItems: "center" }}>
              <button onClick={onShop} style={btnRed}>SHOP TIRES <Icon name="arrow-right" size={14} /></button>
              <button onClick={onBook} style={{ ...btnOutline, color: "white", borderColor: "white" }}>BOOK SERVICE</button>
            </div>
            <div style={{ marginTop: 56, display: "flex", gap: 40, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {[["1,247", "★ Google Reviews"], ["1,247", "Tire turnaround"], ["17 yrs", "Wrenching"]].map(([k, v]) =>
              <div key={v}>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 28, color: "white", lineHeight: 1 }}>{k}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{v}</div>
                </div>
              )}
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -30, right: -10, fontFamily: "'Archivo Black', sans-serif", fontSize: 200, color: "rgba(179,32,40,0.08)", lineHeight: 1, pointerEvents: "none", letterSpacing: "-0.06em" }}>01</div>
            <div style={{ position: "relative", background: "white", color: C.fg, padding: 0, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
              <div style={{ background: C.red, color: "white", padding: "8px 16px", display: "flex", justifyContent: "space-between", fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.1em" }}>
                <span>● DEAL OF THE WEEK</span><span>SAVE 10%</span>
              </div>
              <Placeholder label="AKRAPOVIČ EXHAUST · TITANIUM" ratio="4 / 3" tone="light" accent={C.red} />
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>EXHAUST · SLIP-ON</div>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, textTransform: "uppercase", marginBottom: 10 }}>Akrapovič Slip-On</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 28 }}>$749</span>
                    <span style={{ marginLeft: 10, color: C.dim, fontSize: 14, textDecoration: "line-through" }}>$829</span>
                  </div>
                  <button style={{ ...btnRed, padding: "10px 22px", paddingRight: 30, fontSize: 11 }}>SHOP</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Chevrons />
      </section>);

  }

  // ---- Quick Category Strip (Shop By Ride) ----
  function CategoryStrip() {
    const cats = [
    { name: "Sport Bike", color: C.red, num: "01" },
    { name: "ATV", color: C.blue, num: "02" },
    { name: "Dirt Bike", color: C.green, num: "03" },
    { name: "Harley", color: C.dark, num: "04" }];

    return (
      <section style={{ background: C.bg, padding: "60px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 32, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>SHOP BY <span style={{ color: C.red }}>RIDE</span></h2>
            <a href="#" style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.fg, textDecoration: "none" }}>ALL CATEGORIES <Icon name="arrow-right" size={12} /></a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {cats.map((c) =>
            <a key={c.name} href="#" style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ position: "relative", aspectRatio: "1 / 1.1", overflow: "hidden", background: c.color }}>
                  <Placeholder label={c.name.toUpperCase()} ratio="auto" tone="dark" accent={c.color} style={{ height: "100%", opacity: 0.7 }} />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${c.color} 100%)` }} />
                  <div style={{ position: "absolute", left: 20, bottom: 20, color: "white" }}>
                    <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, opacity: 0.7, letterSpacing: "0.14em" }}>{c.num} / 04</div>
                    <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 32, textTransform: "uppercase", lineHeight: 1, letterSpacing: "-0.02em", marginTop: 4 }}>{c.name}</div>
                  </div>
                </div>
              </a>
            )}
          </div>
        </div>
      </section>);

  }

  // ---- Tires Showcase Section ----
  function TiresSection({ onOpenProduct, cart, wishlist }) {
    const tires = INVENTORY.filter((p) => p.category === "Tires").slice(0, 4);
    return (
      <section style={{ background: "white", padding: "90px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center", marginBottom: 48 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 14 }}>◆ FRESH RUBBER</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 52, margin: 0, lineHeight: 1.05, textTransform: "uppercase", letterSpacing: "-0.03em" }}>TIRES THAT <span style={{ color: C.red }}>STICK.</span></h2>
              <p style={{ marginTop: 18, fontSize: 16, color: C.dim, lineHeight: 1.7, maxWidth: 480 }}>
                Sport, dirt, ATV, and Harley. We stock Pirelli, Michelin, Maxxis, Dunlop and more — and mount, balance, and dispose in-shop from $40.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
                <button style={btnDark}>BROWSE ALL TIRES <Icon name="arrow-right" size={14} /></button>
                <button style={btnOutline}>BOOK MOUNT</button>
              </div>
            </div>
            <div style={{ position: "relative", aspectRatio: "4/3" }}>
              <Placeholder label="HERO TIRE — TREAD CLOSE-UP · 1600×1200" tone="dark" accent={C.red} style={{ height: "100%", border: "4px solid black" }} />
              <div style={{ position: "absolute", top: -14, left: -14, background: C.red, color: "white", padding: "8px 14px", fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>● PIRELLI · 10% OFF</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {tires.map((p) => <ProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
          </div>
        </div>
      </section>);

  }

  // ---- Parts Showcase Section ----
  function PartsSection({ onOpenProduct, cart, wishlist }) {
    const [activeTab, setActiveTab] = useState("Best Sellers");
    const tabs = ["Best Sellers", "Engine", "Exhaust", "Brakes", "Drivetrain"];

    const list = useMemo(() => {
      let r;
      if (activeTab === "Best Sellers") r = INVENTORY.filter((p) => p.badge === "Best Seller" || p.rating >= 4.8);else
      r = INVENTORY.filter((p) => p.category === activeTab);
      return r.slice(0, 4);
    }, [activeTab]);

    return (
      <section style={{ background: C.bg, padding: "90px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 14 }}>◆ PARTS DEPT.</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 48, margin: 0, lineHeight: 1.05, textTransform: "uppercase", letterSpacing: "-0.03em" }}>BUILT TO <span style={{ color: C.red }}>BOLT ON.</span></h2>
            </div>
            <a href="#" style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.fg, textDecoration: "none", paddingBottom: 8, borderBottom: `2px solid ${C.fg}` }}>SHOP ALL PARTS <Icon name="arrow-right" size={12} /></a>
          </div>

          <div style={{ display: "flex", gap: 0, marginBottom: 28, borderBottom: `2px solid ${C.fg}` }}>
            {tabs.map((t) =>
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: "14px 22px", border: 0, cursor: "pointer",
              background: activeTab === t ? C.fg : "transparent",
              color: activeTab === t ? "white" : C.fg,
              fontFamily: "'Archivo Black', sans-serif", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase"
            }}>{t}</button>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {list.map((p) => <ProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
          </div>
        </div>
      </section>);

  }

  function ProductCard({ p, onClick, cart, wishlist }) {
    const [hover, setHover] = useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onClick}
      style={{ background: "white", border: `1px solid ${C.line}`, cursor: "pointer", overflow: "hidden", transition: "all 0.2s", transform: hover ? "translateY(-3px)" : "none", boxShadow: hover ? "0 14px 30px rgba(0,0,0,0.12)" : "0 0 0 rgba(0,0,0,0)" }}>
        <div style={{ position: "relative", background: C.soft }}>
          <Placeholder label={`${p.category.toUpperCase()}`} ratio="1 / 1" tone="light" accent={C.red} />
          {p.badge &&
          <div style={{ position: "absolute", top: 12, left: 0, background: p.badge === "Best Seller" ? C.red : p.badge === "New" ? C.green : C.blue, color: "white", padding: "5px 14px", paddingRight: 22, fontFamily: "'Archivo Black', sans-serif", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", borderRadius: 2 }}>{p.badge}</div>
          }
          <button onClick={(e) => {e.stopPropagation();wishlist.toggle(p.id);}}
          style={{ position: "absolute", top: 10, right: 10, width: 32, height: 32, background: "white", border: 0, color: wishlist.has(p.id) ? C.red : C.dim, cursor: "pointer", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <Icon name="heart" size={14} />
          </button>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 10, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>{p.category} / {p.subcategory}</div>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 16, lineHeight: 1.2, minHeight: 38, marginBottom: 8, textTransform: "uppercase" }}>{p.name}</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 12 }}>
            <Stars rating={p.rating} size={12} color={C.red} />
            <span style={{ fontSize: 11, color: C.dim }}>({p.reviews})</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22 }}>${p.price.toFixed(2)}</span>
              {p.oldPrice && <span style={{ marginLeft: 8, fontSize: 12, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
            </div>
            <button onClick={(e) => {e.stopPropagation();cart.add(p);}}
            style={{ background: C.fg, color: "white", border: 0, width: 36, height: 36, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: 999 }}>
              <Icon name="plus" size={14} />
            </button>
          </div>
        </div>
      </div>);

  }

  // ---- Promo Banner ----
  function PromoBanner({ onBook }) {
    return (
      <section style={{ background: C.dark, padding: "80px 0", color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "50%", background: `linear-gradient(135deg, ${C.red} 0%, ${C.redDark} 100%)`, opacity: 0.95 }} />
        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: "#d49494", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>◆ SAFETY HUB</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 56, lineHeight: 1.05, margin: 0, textTransform: "uppercase", letterSpacing: "-0.03em" }}>SPRING<br /><span style={{ color: C.red }}>TUNE-UP</span> SPECIAL</h2>
            <p style={{ marginTop: 24, fontSize: 16, lineHeight: 1.7, maxWidth: 480, color: "rgba(255,255,255,0.7)" }}>Full multi-point inspection, fluid top-off, chain & sprocket check, and tire-pressure adjustment — $89 through May.</p>
            <button onClick={onBook} style={{ ...btnRed, marginTop: 32 }}>BOOK YOUR BIKE <Icon name="arrow-right" size={14} /></button>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/3" }}>
            <Placeholder label="WORKSHOP — MECHANIC ON LIFT · 1600×1200" tone="dark" accent="white" style={{ height: "100%", border: "4px solid white" }} />
            <div style={{ position: "absolute", top: -16, left: -16, background: C.fg, color: "white", padding: "10px 16px", fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase" }}>● LIVE FROM THE SHOP</div>
          </div>
        </div>
      </section>);

  }

  // ---- Services ----
  function ServicesSection({ onBook }) {
    return (
      <section id="services" style={{ background: C.bg, padding: "90px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ THE WORKSHOP</div>
            <h2 style={{ fontSize: 44, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em", fontFamily: "\"Archivo Black\"" }}>WHAT WE <span style={{ color: C.red }}>OFFER</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {SERVICES.map((s, i) => <SCard key={s.id} s={s} idx={i} onBook={() => onBook(s)} />)}
          </div>
        </div>
      </section>);

  }

  function SCard({ s, idx, onBook }) {
    const [hover, setHover] = useState(false);
    const accent = [C.red, C.blue, C.green, C.fg][idx % 4];
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onBook}
      style={{ background: hover ? accent : "white", color: hover ? "white" : C.fg, padding: 24, cursor: "pointer", border: `1px solid ${C.line}`, position: "relative", overflow: "hidden", transition: "all 0.2s" }}>
        <div style={{ position: "absolute", top: -10, right: -10, fontFamily: "'Archivo Black', sans-serif", fontSize: 90, color: hover ? "rgba(255,255,255,0.15)" : C.soft, lineHeight: 1, letterSpacing: "-0.05em" }}>0{idx + 1}</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <Icon name={s.icon} size={28} />
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 18, textTransform: "uppercase", marginTop: 16, marginBottom: 8, lineHeight: 1.1 }}>{s.title}</div>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: hover ? 0.9 : 0.7, minHeight: 60 }}>{s.desc}</p>
          <div style={{ paddingTop: 12, marginTop: 12, borderTop: `1px solid ${hover ? "rgba(255,255,255,0.25)" : C.line}`, display: "flex", justifyContent: "space-between", fontSize: 12, fontFamily: "'Archivo Black', sans-serif", textTransform: "uppercase" }}>
            <span>{s.price}</span><span>{s.duration}</span>
          </div>
        </div>
      </div>);

  }

  // ---- Instagram ----
  function InstagramSection() {
    return (
      <section style={{ background: "white", padding: "90px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ FROM THE 'GRAM</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 32, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>@LNMOTORSPORTS</h2>
            </div>
            <a href="#" style={{ ...btnOutline, textDecoration: "none" }}><Icon name="instagram" size={14} /> FOLLOW</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: 8 }}>
            {INSTAGRAM.map((p, i) => <IGTile key={p.id} post={p} idx={i} big={i === 0} />)}
          </div>
        </div>
      </section>);

  }

  function IGTile({ post, idx, big }) {
    const [hover, setHover] = useState(false);
    const span = big ? { gridColumn: "span 2", gridRow: "span 2" } : {};
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ position: "relative", aspectRatio: big ? "1 / 1" : "1 / 1", overflow: "hidden", cursor: "pointer", ...span }}>
        <Placeholder label={`IG ${String(idx + 1).padStart(2, "0")}`} ratio="auto" tone="dark" accent={C.red} style={{ height: "100%" }} />
        <div style={{ position: "absolute", inset: 0, background: hover ? "rgba(179,32,40,0.85)" : "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.7))", color: "white", padding: 16, display: "flex", flexDirection: "column", justifyContent: "flex-end", transition: "background 0.2s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <Icon name="instagram" size={16} />
            <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 12 }}>♥ {post.likes}</span>
          </div>
          {hover && <div style={{ fontSize: 12, lineHeight: 1.4, marginTop: 8 }}>{post.caption}</div>}
        </div>
      </div>);

  }

  // ---- Reviews ----
  function ReviewsSection() {
    const [idx, setIdx] = useState(0);
    return (
      <section style={{ background: C.dark, color: "white", padding: "90px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "flex-end", marginBottom: 36 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: "#d49494", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ WHAT RIDERS SAY</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 32, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>4.9 / 5 <span style={{ color: C.red }}>★★★★★</span></h2>
              <div style={{ marginTop: 8, fontSize: 13, opacity: 0.6, display: "flex", gap: 8, alignItems: "center" }}><Icon name="google" size={14} /> 1,247 verified Google reviews</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)} style={{ width: 44, height: 44, background: "transparent", border: "1px solid rgba(255,255,255,0.3)", color: "white", cursor: "pointer" }}><Icon name="arrow-left" size={14} /></button>
              <button onClick={() => setIdx((i) => (i + 1) % REVIEWS.length)} style={{ width: 44, height: 44, background: C.red, border: 0, color: "white", cursor: "pointer" }}><Icon name="arrow-right" size={14} /></button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[0, 1, 2].map((o) => {
              const r = REVIEWS[(idx + o) % REVIEWS.length];
              return (
                <div key={o} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", padding: 24 }}>
                  <Stars rating={r.rating} size={14} color={C.red} />
                  <p style={{ fontSize: 14, lineHeight: 1.7, marginTop: 16, marginBottom: 18 }}>"{r.text}"</p>
                  <div style={{ paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, textTransform: "uppercase" }}>{r.name}</div>
                      <div style={{ fontSize: 11, opacity: 0.5, marginTop: 2 }}>{r.date}</div>
                    </div>
                    <Icon name="google" size={18} />
                  </div>
                </div>);

            })}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button style={{ ...btnOutline, color: "white", borderColor: "white" }}>LEAVE A GOOGLE REVIEW <Icon name="arrow-right" size={12} /></button>
          </div>
        </div>
      </section>);

  }

  // ---- Final CTA ----
  function FinalCTA({ onBook }) {
    return (
      <section style={{ background: C.red, color: "white", padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.1, background: "transparent" }} />
        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 14, opacity: 0.85 }}>◆ READY WHEN YOU ARE</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 56, lineHeight: 1.05, margin: 0, textTransform: "uppercase", letterSpacing: "-0.03em" }}>STOP BY,<br />CALL US,<br />OR BOOK ONLINE.</h2>
          </div>
          <div style={{ display: "grid", gap: 16 }}>
            <CTARow icon="pin" label="Visit" value="38-22 Northern Blvd, Queens NY 11101" />
            <CTARow icon="phone" label="Call" value="(555) 217-0840" />
            <CTARow icon="clock" label="Hours" value="Mon–Fri 9–6 · Sat 10–4" />
            <button onClick={onBook} style={{ ...btnDark, marginTop: 12, fontSize: 14, padding: "18px 28px", paddingRight: 40 }}>BOOK A SERVICE <Icon name="arrow-right" size={14} /></button>
          </div>
        </div>
      </section>);

  }

  function CTARow({ icon, label, value }) {
    return (
      <div style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.25)" }}>
        <div style={{ width: 44, height: 44, background: "rgba(0,0,0,0.2)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={18} /></div>
        <div>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.8 }}>{label}</div>
          <div style={{ fontSize: 16, marginTop: 2 }}>{value}</div>
        </div>
      </div>);

  }

  // ---- Footer ----
  function Footer() {
    return (
      <footer style={{ background: C.dark, color: "white" }}>
        <Chevrons />
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "60px 24px 30px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1.2fr", gap: 48 }}>
          <div>
            <Logo size={96} onDark />
            <p style={{ marginTop: 18, fontSize: 13, opacity: 0.6, lineHeight: 1.7, maxWidth: 320 }}>Independent moto shop. Sport bike, ATV, dirt bike & Harley specialists since 2009.</p>
          </div>
          {[["SHOP", ["Tires", "Engine", "Exhaust", "Brakes", "Drivetrain"]], ["SERVICES", ["Tune-Ups", "Rebuilds", "Tire Install", "Custom Builds"]], ["COMPANY", ["About", "Reviews", "Careers", "Contact"]]].map(([t, items]) =>
          <div key={t}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", marginBottom: 16 }}>{t}</div>
              <div style={{ display: "grid", gap: 10 }}>{items.map((i) => <a key={i} href="#" style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, textDecoration: "none" }}>{i}</a>)}</div>
            </div>
          )}
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", marginBottom: 16 }}>NEWSLETTER</div>
            <p style={{ fontSize: 13, opacity: 0.6, marginBottom: 14 }}>Drops, deals, garage updates.</p>
            <div style={{ display: "flex", border: "1px solid rgba(255,255,255,0.2)" }}>
              <input placeholder="Email" style={{ flex: 1, background: "transparent", border: 0, color: "white", padding: "10px 12px", fontSize: 13, outline: "none" }} />
              <button style={{ background: C.red, border: 0, color: "white", padding: "0 16px" }}><Icon name="arrow-right" size={14} /></button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "20px 24px", display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.5, fontFamily: "'Archivo Black', sans-serif", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <span>© 2026 LN MOTORSPORTS</span><span>SPORT BIKE / ATV / DIRT BIKE & HARLEY</span>
          </div>
        </div>
      </footer>);

  }

  // ---- Modals (reusing D2's) ----
  function CartDrawer({ open, onClose, cart }) {
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)" }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 440, background: "white", display: "flex", flexDirection: "column" }}>
          <div style={{ background: C.dark, color: "white", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 22, textTransform: "uppercase" }}>Cart · {cart.count}</div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, color: "white", cursor: "pointer" }}><Icon name="close" /></button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px" }}>
            {cart.items.length === 0 ? <div style={{ padding: 60, textAlign: "center", color: C.dim }}>Cart is empty.</div> : cart.items.map((i) =>
            <div key={i.id} style={{ padding: "16px 0", borderBottom: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 12, alignItems: "center" }}>
                <Placeholder label="" ratio="1/1" tone="light" accent={C.red} />
                <div>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 13, textTransform: "uppercase" }}>{i.name}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
                    <button onClick={() => cart.setQty(i.id, i.qty - 1)} style={qb}><Icon name="minus" size={10} /></button>
                    <span style={{ fontSize: 12, minWidth: 16, textAlign: "center" }}>{i.qty}</span>
                    <button onClick={() => cart.setQty(i.id, i.qty + 1)} style={qb}><Icon name="plus" size={10} /></button>
                    <button onClick={() => cart.remove(i.id)} style={{ marginLeft: 6, background: "transparent", border: 0, color: C.dim, fontSize: 11, cursor: "pointer", textDecoration: "underline" }}>remove</button>
                  </div>
                </div>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 16 }}>${(i.price * i.qty).toFixed(2)}</div>
              </div>
            )}
          </div>
          {cart.items.length > 0 &&
          <div style={{ padding: 24, borderTop: `1px solid ${C.line}`, background: C.bg }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}><span>Subtotal</span><strong>${cart.subtotal.toFixed(2)}</strong></div>
              <button style={{ ...btnRed, width: "100%", justifyContent: "center" }}>CHECKOUT <Icon name="arrow-right" size={12} /></button>
            </div>
          }
        </div>
      </div>);

  }
  const qb = { width: 22, height: 22, background: C.soft, border: `1px solid ${C.line}`, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" };

  function ProductModal({ p, onClose, cart }) {
    const [qty, setQty] = useState(1);
    if (!p) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 980, maxHeight: "90vh", background: "white", display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
          <Placeholder label={p.name.toUpperCase()} ratio="auto" tone="light" accent={C.red} style={{ height: "100%", minHeight: 500 }} />
          <div style={{ padding: 32, overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase" }}>{p.category} / {p.subcategory}</div>
              <button onClick={onClose} style={{ background: "transparent", border: 0, cursor: "pointer", color: C.fg }}><Icon name="close" /></button>
            </div>
            <h3 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 36, margin: "16px 0 12px", textTransform: "uppercase", lineHeight: 1.05 }}>{p.name}</h3>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
              <Stars rating={p.rating} size={14} color={C.red} /><span style={{ fontSize: 12, color: C.dim }}>{p.rating} · {p.reviews} reviews</span>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 40 }}>${p.price.toFixed(2)}</span>
              {p.oldPrice && <span style={{ marginLeft: 14, fontSize: 16, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
            </div>
            <div style={{ background: C.soft, padding: 16, marginBottom: 20 }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>FITS</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{p.fits.map((f) => <span key={f} style={{ padding: "4px 10px", background: "white", border: `1px solid ${C.line}`, fontSize: 11, fontFamily: "'Archivo Black', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}>{f}</span>)}</div>
            </div>
            <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>In stock — {p.stock} units. Ships same-day if ordered before 2pm. Free in-shop install on tires.</p>
            <div style={{ marginTop: "auto", display: "flex", gap: 12 }}>
              <div style={{ display: "flex", border: `1px solid ${C.line}` }}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 36, height: 44, background: C.soft, border: 0, cursor: "pointer" }}><Icon name="minus" size={12} /></button>
                <span style={{ width: 44, lineHeight: "44px", textAlign: "center", fontFamily: "'Archivo Black', sans-serif" }}>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} style={{ width: 36, height: 44, background: C.soft, border: 0, cursor: "pointer" }}><Icon name="plus" size={12} /></button>
              </div>
              <button onClick={() => {cart.add(p, qty);onClose();}} style={{ ...btnRed, flex: 1, justifyContent: "center" }}>ADD TO CART <Icon name="arrow-right" size={12} /></button>
            </div>
          </div>
        </div>
      </div>);

  }

  function BookingModal({ open, service, onClose }) {
    const [step, setStep] = useState(1);
    const [data, setData] = useState({ service: service?.id || "", date: "", time: "", bike: "", name: "", phone: "", email: "" });
    useEffect(() => {if (open) {setStep(1);setData((d) => ({ ...d, service: service?.id || "" }));}}, [open, service]);
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 720, background: "white", overflow: "hidden" }}>
          <div style={{ background: C.dark, color: "white", padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 11, color: "#d49494", letterSpacing: "0.14em", textTransform: "uppercase" }}>STEP {step}/3</div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 24, textTransform: "uppercase" }}>Book Service</div>
            </div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, color: "white", cursor: "pointer" }}><Icon name="close" /></button>
          </div>
          <div style={{ padding: 28 }}>
            {step === 1 &&
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
                {SERVICES.map((s) =>
              <button key={s.id} onClick={() => setData({ ...data, service: s.id })} style={{ textAlign: "left", padding: 14, background: data.service === s.id ? C.fg : C.soft, color: data.service === s.id ? "white" : C.fg, border: 0, cursor: "pointer", display: "flex", gap: 12, alignItems: "center" }}>
                    <Icon name={s.icon} size={20} />
                    <div>
                      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 14, textTransform: "uppercase" }}>{s.title}</div>
                      <div style={{ fontSize: 11, opacity: 0.7 }}>{s.price} · {s.duration}</div>
                    </div>
                  </button>
              )}
              </div>
            }
            {step === 2 &&
            <div style={{ display: "grid", gap: 14 }}>
                <input type="date" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} style={inp} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
                  {["9:00", "10:30", "12:00", "13:30", "15:00", "16:30"].map((t) =>
                <button key={t} onClick={() => setData({ ...data, time: t })} style={{ padding: 10, background: data.time === t ? C.red : C.soft, color: data.time === t ? "white" : C.fg, border: 0, cursor: "pointer", fontFamily: "'Archivo Black', sans-serif", fontSize: 12 }}>{t}</button>
                )}
                </div>
                <input placeholder="Year Make Model (e.g. 2019 Yamaha R6)" value={data.bike} onChange={(e) => setData({ ...data, bike: e.target.value })} style={inp} />
              </div>
            }
            {step === 3 &&
            <div style={{ display: "grid", gap: 14 }}>
                <input placeholder="Name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} style={inp} />
                <input placeholder="Email" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} style={inp} />
                <input placeholder="Phone" type="tel" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} style={inp} />
              </div>
            }
          </div>
          <div style={{ padding: "16px 28px", borderTop: `1px solid ${C.line}`, display: "flex", justifyContent: "space-between" }}>
            {step > 1 ? <button onClick={() => setStep(step - 1)} style={btnOutline}><Icon name="arrow-left" size={12} /> BACK</button> : <span />}
            {step < 3 ? <button onClick={() => setStep(step + 1)} style={btnRed}>NEXT <Icon name="arrow-right" size={12} /></button> : <button onClick={onClose} style={btnRed}>CONFIRM <Icon name="arrow-right" size={12} /></button>}
          </div>
        </div>
      </div>);

  }
  const inp = { width: "100%", padding: "14px 16px", border: `1px solid ${C.line}`, background: C.soft, fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none" };

  function Site() {
    const cart = useCart();
    const wishlist = useWishlist();
    const filters = useFilters();
    const [cartOpen, setCartOpen] = useState(false);
    const [product, setProduct] = useState(null);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [bookingService, setBookingService] = useState(null);
    const [searchOpen, setSearchOpen] = useState(false);
    const openBooking = (s) => {setBookingService(s);setBookingOpen(true);};

    return (
      <div style={{ background: C.bg, color: C.fg, fontFamily: "'Inter', sans-serif", minHeight: "100%", position: "relative" }}>
        <HeaderA
          cart={cart}
          onOpenCart={() => setCartOpen(true)}
          onJumpServices={() => {}}
          onJumpBook={() => openBooking()}
          onOpenSearch={() => setSearchOpen(true)}
          search={filters.search}
          setSearch={filters.setSearch} />
        
        <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} search={filters.search} setSearch={filters.setSearch} />
        <Hero onShop={() => {}} onBook={() => openBooking()} />
        <CategoryStrip />
        <TiresSection onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <PartsSection onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <PromoBanner onBook={() => openBooking()} />
        <ServicesSection onBook={openBooking} />
        <InstagramSection />
        <ReviewsSection />
        <FinalCTA onBook={() => openBooking()} />
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
        <ProductModal p={product} onClose={() => setProduct(null)} cart={cart} />
        <BookingModal open={bookingOpen} service={bookingService} onClose={() => setBookingOpen(false)} />
      </div>);

  }

  return { Site };
})();

window.LN_D2v2 = D2v2;