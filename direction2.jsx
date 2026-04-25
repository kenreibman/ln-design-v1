// Direction 2 — RACE-INSPIRED BOLD
// High contrast, italic angled type, racing chevrons & speed lines, big saturated hero.
// More energetic and consumer-facing than D1. Uses logo's red+blue+green flag as color blocks/dividers.

const D2 = (() => {
  const { useState, useEffect, useMemo } = React;
  const { useCart, useWishlist, useFilters, Stars, Placeholder, Icon } = window.LN_SHARED;
  const { INVENTORY, CATEGORIES, FITMENTS, SERVICES, REVIEWS, INSTAGRAM } = window.LN_DATA;

  const C = {
    bg: "#fafafa",
    panel: "#fff",
    soft: "#f0f0f2",
    line: "#e3e3e7",
    fg: "#0a0a0c",
    dim: "#6b6e76",
    red: "#e10600",
    redDark: "#b80500",
    blue: "#0046ad",
    green: "#00853f",
    dark: "#0a0a0c"
  };

  // Diagonal motion stripe
  const Chevrons = ({ height = 6 }) =>
  <div style={{ height, background: `repeating-linear-gradient(110deg, ${C.red} 0 14px, transparent 14px 28px, ${C.blue} 28px 42px, transparent 42px 56px, ${C.green} 56px 70px, transparent 70px 84px)` }} />;


  const Logo = ({ light = false, size = 30 }) =>
  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
      <span style={{ fontFamily: "'Archivo Black', sans-serif", fontWeight: 900, fontSize: size, color: C.red, letterSpacing: "-0.04em", lineHeight: 1, fontStyle: "italic" }}>LN</span>
      <span style={{ fontFamily: "'Archivo Black', sans-serif", fontWeight: 900, fontSize: size * 0.7, color: light ? "#fff" : C.fg, letterSpacing: "-0.02em", lineHeight: 1, textTransform: "uppercase", fontStyle: "italic" }}>MOTORSPORTS</span>
    </div>;


  // Buttons
  const btnRed = {
    background: C.red, color: "white", border: 0, padding: "16px 26px",
    fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
    clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)", paddingRight: 38,
    fontStyle: "italic"
  };
  const btnDark = {
    background: C.dark, color: "white", border: 0, padding: "16px 26px",
    fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
    clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)", paddingRight: 38,
    fontStyle: "italic"
  };
  const btnOutline = {
    background: "transparent", color: C.fg, border: `2px solid ${C.fg}`, padding: "14px 22px",
    fontFamily: "'Archivo Black', sans-serif", fontSize: 13, letterSpacing: "0.08em",
    textTransform: "uppercase", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8,
    fontStyle: "italic"
  };

  // ---- Header ----
  function Header({ cart, onOpenCart, search, setSearch, onJump }) {
    return (
      <header style={{ position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ background: C.dark, color: "white", fontSize: 12, padding: "8px 0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", letterSpacing: "0.08em", textTransform: "uppercase" }}>⚡ FREE SHIP $99+ · SAME-DAY TIRE MOUNTS</span>
            <span style={{ display: "flex", gap: 18, opacity: 0.85 }}>
              <span><Icon name="phone" size={11} /> (555) 217-0840</span>
              <span><Icon name="pin" size={11} /> New York, NY</span>
            </span>
          </div>
        </div>
        <div style={{ background: "white", borderBottom: `1px solid ${C.line}` }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "16px 24px", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 36, alignItems: "center" }}>
            <Logo />
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: C.dim }}><Icon name="search" size={18} /></div>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search 50,000+ parts, tires, accessories…"
              style={{ width: "100%", height: 48, background: C.soft, border: `2px solid transparent`, color: C.fg, paddingLeft: 48, paddingRight: 16, fontFamily: "Inter, sans-serif", fontSize: 14, outline: "none", borderRadius: 4 }} />
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <button style={iconBtn(C)}><Icon name="user" /></button>
              <button style={iconBtn(C)}><Icon name="heart" /></button>
              <button onClick={onOpenCart} style={{ ...iconBtn(C), position: "relative", background: C.red, color: "white", borderColor: C.red }}>
                <Icon name="cart" />
                {cart.count > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: C.dark, color: "white", fontFamily: "'Archivo Black', sans-serif", fontSize: 10, padding: "2px 6px", borderRadius: 999 }}>{cart.count}</span>}
              </button>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${C.line}` }}>
            <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "flex", gap: 28 }}>
              {["Shop All", "Tires", "Engine", "Exhaust", "Brakes", "Fluids", "Drivetrain"].map((n, i) =>
              <a key={n} href="#" style={{ padding: "14px 0", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, letterSpacing: "0.04em", color: i === 0 ? C.red : C.fg, textTransform: "uppercase", textDecoration: "none", borderBottom: i === 0 ? `3px solid ${C.red}` : "3px solid transparent" }}>{n}</a>
              )}
              <span style={{ flex: 1 }} />
              {["Services", "Book Now", "Visit Shop"].map((n) =>
              <a key={n} href="#" onClick={(e) => {e.preventDefault();if (n === "Book Now") onJump?.();}} style={{ padding: "14px 0", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, letterSpacing: "0.04em", color: n === "Book Now" ? C.red : C.fg, textTransform: "uppercase", textDecoration: "none" }}>{n}</a>
              )}
            </div>
          </div>
        </div>
      </header>);

  }
  const iconBtn = (C) => ({ width: 44, height: 44, background: "transparent", border: `1px solid ${C.line}`, color: C.fg, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 4 });

  // ---- HERO ----
  function Hero({ onShop }) {
    return (
      <section style={{ background: C.dark, color: "white", position: "relative", overflow: "hidden" }}>
        {/* Background placeholder */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Placeholder label="HERO ACTION SHOT — RIDER IN MOTION · 2400×900" tone="dark" accent={C.red} style={{ height: "100%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(10,10,12,0.92) 0%, rgba(10,10,12,0.72) 50%, rgba(10,10,12,0.2) 100%)" }} />
        </div>
        {/* Diagonal red wedge */}
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "30%", background: C.red, clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0% 100%)", opacity: 0.95 }} />

        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "100px 24px 110px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "6px 14px", background: "rgba(225,6,0,0.15)", border: `1px solid ${C.red}`, marginBottom: 28, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "#ff6b66" }}>◆ EST. 2009

            </div>
            <h1 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: 130, lineHeight: 0.85, margin: 0, letterSpacing: "-0.04em", textTransform: "uppercase", fontStyle: "italic" }}>
              RIDE<br />
              <span style={{ background: `linear-gradient(180deg, #fff 0%, #fff 50%, ${C.red} 50%, ${C.red} 100%)`, WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: "1px white" }}>HARDER</span><br />
              <span style={{ color: C.red }}>FIX FASTER.</span>
            </h1>
            <p style={{ marginTop: 24, fontSize: 17, lineHeight: 1.6, maxWidth: 520, color: "rgba(255,255,255,0.8)" }}>
              The Front Range's go-to indie shop for sport bike, ATV, dirt and Harley parts — plus a full-service workshop run by riders who actually ride.
            </p>
            <div style={{ marginTop: 36, display: "flex", gap: 16, alignItems: "center" }}>
              <button onClick={onShop} style={btnRed}>SHOP PARTS <Icon name="arrow-right" size={14} /></button>
              <button style={{ ...btnOutline, color: "white", borderColor: "white" }}>BOOK SERVICE</button>
            </div>
            <div style={{ marginTop: 56, display: "flex", gap: 40, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
              {[["1,247", "★ Google Reviews"], ["48 hr", "Tire turnaround"], ["17 yrs", "Wrenching"]].map(([k, v]) =>
              <div key={v}>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 28, color: "white", lineHeight: 1 }}>{k}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.55)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>{v}</div>
                </div>
              )}
            </div>
          </div>

          {/* Right: featured product card */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -30, right: -10, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 200, color: "rgba(225,6,0,0.18)", lineHeight: 1, pointerEvents: "none", letterSpacing: "-0.06em" }}>01</div>
            <div style={{ position: "relative", background: "white", color: C.fg, padding: 0, transform: "rotate(-1deg)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
              <div style={{ background: C.red, color: "white", padding: "8px 16px", display: "flex", justifyContent: "space-between", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, letterSpacing: "0.1em" }}>
                <span>● DEAL OF THE WEEK</span><span>SAVE 10%</span>
              </div>
              <Placeholder label="AKRAPOVIČ EXHAUST · TITANIUM" ratio="4 / 3" tone="light" accent={C.red} />
              <div style={{ padding: 20 }}>
                <div style={{ fontSize: 11, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>EXHAUST · SLIP-ON</div>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 22, textTransform: "uppercase", marginBottom: 10 }}>Akrapovič Slip-On</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 28 }}>$749</span>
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

  // ---- Category Tiles ----
  function CategoryTiles() {
    const cats = [
    { name: "Sport Bike", color: C.red, bullet: "01" },
    { name: "ATV", color: C.blue, bullet: "02" },
    { name: "Dirt Bike", color: C.green, bullet: "03" },
    { name: "Harley", color: C.dark, bullet: "04" }];

    return (
      <section style={{ background: C.bg, padding: "60px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 40, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>SHOP BY <span style={{ color: C.red }}>RIDE</span></h2>
            <a href="#" style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: C.fg, textDecoration: "none" }}>ALL CATEGORIES <Icon name="arrow-right" size={12} /></a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {cats.map((c) =>
            <a key={c.name} href="#" style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ position: "relative", aspectRatio: "1 / 1.2", overflow: "hidden", background: c.color }}>
                  <Placeholder label={c.name.toUpperCase()} ratio="auto" tone="dark" accent={c.color} style={{ height: "100%", opacity: 0.7 }} />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, transparent 40%, ${c.color} 100%)` }} />
                  <div style={{ position: "absolute", left: 20, bottom: 20, color: "white" }}>
                    <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, opacity: 0.7, letterSpacing: "0.14em" }}>{c.bullet} / 04</div>
                    <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 32, textTransform: "uppercase", lineHeight: 1, letterSpacing: "-0.02em", marginTop: 4 }}>{c.name}</div>
                  </div>
                </div>
              </a>
            )}
          </div>
        </div>
      </section>);

  }

  // ---- Inventory Grid ----
  function InventoryGrid({ filters, onOpenProduct, cart, wishlist }) {
    const list = useMemo(() => filters.filter(INVENTORY), [filters.search, filters.category, filters.fit, filters.sort, filters.priceMax]);

    return (
      <section id="inventory" style={{ background: "white", padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28, paddingBottom: 20, borderBottom: `2px solid ${C.fg}` }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 8 }}>◆ INVENTORY</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 56, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>FRESH STOCK</h2>
            </div>
            <div style={{ fontSize: 13, color: C.dim }}>{list.length} of {INVENTORY.length} parts in stock</div>
          </div>

          {/* Filter bar — pill style */}
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 28, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {CATEGORIES.map((c) =>
              <button key={c} onClick={() => filters.setCategory(c)} style={{
                padding: "8px 16px", borderRadius: 999, border: 0, cursor: "pointer",
                background: filters.category === c ? C.fg : C.soft,
                color: filters.category === c ? "white" : C.fg,
                fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase"
              }}>{c}</button>
              )}
            </div>
            <div style={{ flex: 1 }} />
            <select value={filters.fit} onChange={(e) => filters.setFit(e.target.value)} style={selectStyle2(C)}>
              {FITMENTS.map((f) => <option key={f}>{f === "All" ? "ALL FITMENTS" : f.toUpperCase()}</option>)}
            </select>
            <select value={filters.sort} onChange={(e) => filters.setSort(e.target.value)} style={selectStyle2(C)}>
              <option value="featured">FEATURED</option><option value="price-asc">PRICE ↑</option><option value="price-desc">PRICE ↓</option><option value="rating">RATING</option><option value="newest">NEWEST</option>
            </select>
          </div>

          {list.length === 0 ?
          <div style={{ padding: 80, textAlign: "center", color: C.dim, border: `1px dashed ${C.line}` }}>No matches.</div> :

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {list.map((p) => <ProductCard key={p.id} p={p} onClick={() => onOpenProduct(p)} cart={cart} wishlist={wishlist} />)}
            </div>
          }
        </div>
      </section>);

  }

  const selectStyle2 = (C) => ({
    padding: "10px 16px", background: "white", border: `1px solid ${C.line}`, color: C.fg,
    fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, letterSpacing: "0.04em", outline: "none", borderRadius: 4
  });

  function ProductCard({ p, onClick, cart, wishlist }) {
    const [hover, setHover] = useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onClick={onClick}
      style={{ background: "white", border: `1px solid ${C.line}`, cursor: "pointer", overflow: "hidden", transition: "all 0.2s", transform: hover ? "translateY(-3px)" : "none", boxShadow: hover ? "0 14px 30px rgba(0,0,0,0.12)" : "0 0 0 rgba(0,0,0,0)" }}>
        <div style={{ position: "relative", background: C.soft }}>
          <Placeholder label={`${p.category.toUpperCase()}`} ratio="1 / 1" tone="light" accent={C.red} />
          {p.badge &&
          <div style={{ position: "absolute", top: 12, left: 0, background: p.badge === "Best Seller" ? C.red : p.badge === "New" ? C.green : C.blue, color: "white", padding: "5px 14px", paddingRight: 22, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", clipPath: "polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%)" }}>{p.badge}</div>
          }
          <button onClick={(e) => {e.stopPropagation();wishlist.toggle(p.id);}}
          style={{ position: "absolute", top: 10, right: 10, width: 32, height: 32, background: "white", border: 0, color: wishlist.has(p.id) ? C.red : C.dim, cursor: "pointer", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <Icon name="heart" size={14} />
          </button>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 10, color: C.dim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>{p.category} / {p.subcategory}</div>
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 16, lineHeight: 1.2, minHeight: 38, marginBottom: 8, textTransform: "uppercase" }}>{p.name}</div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 12 }}>
            <Stars rating={p.rating} size={12} color={C.red} />
            <span style={{ fontSize: 11, color: C.dim }}>({p.reviews})</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 22 }}>${p.price.toFixed(2)}</span>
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

  // ---- Featured Banner ----
  function FeaturedBanner({ onBook }) {
    return (
      <section style={{ background: C.dark, padding: "80px 0", color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "50%", clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)", background: `linear-gradient(135deg, ${C.red} 0%, ${C.redDark} 100%)`, opacity: 0.95 }} />
        <div style={{ position: "relative", maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: "#ff6b66", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>◆ THE WORKSHOP</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 80, lineHeight: 0.92, margin: 0, textTransform: "uppercase", letterSpacing: "-0.03em" }}>WE FIX, BUILD,<br /><span style={{ color: C.red }}>& DETAIL.</span></h2>
            <p style={{ marginTop: 24, fontSize: 16, lineHeight: 1.7, maxWidth: 480, color: "rgba(255,255,255,0.7)" }}>From basic tune-ups to ground-up custom builds. ASE-certified. Lifts for everything from a YZ250 to a Road King.</p>
            <button onClick={onBook} style={{ ...btnRed, marginTop: 32 }}>BOOK YOUR BIKE <Icon name="arrow-right" size={14} /></button>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/3" }}>
            <Placeholder label="WORKSHOP — MECHANIC ON LIFT · 1600×1200" tone="dark" accent="white" style={{ height: "100%", border: "4px solid white" }} />
            <div style={{ position: "absolute", top: -16, left: -16, background: C.fg, color: "white", padding: "10px 16px", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, letterSpacing: "0.06em", textTransform: "uppercase" }}>● LIVE FROM THE SHOP</div>
          </div>
        </div>
      </section>);

  }

  // ---- Services ----
  function ServicesSection({ onBook }) {
    return (
      <section id="services" style={{ background: C.bg, padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ marginBottom: 36 }}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ SERVICES</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 56, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>WHAT WE <span style={{ color: C.red }}>WRENCH ON</span></h2>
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
        <div style={{ position: "absolute", top: -10, right: -10, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 90, color: hover ? "rgba(255,255,255,0.15)" : C.soft, lineHeight: 1, letterSpacing: "-0.05em" }}>0{idx + 1}</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <Icon name={s.icon} size={28} />
          <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 18, textTransform: "uppercase", marginTop: 16, marginBottom: 8, lineHeight: 1.1 }}>{s.title}</div>
          <p style={{ fontSize: 13, lineHeight: 1.6, opacity: hover ? 0.9 : 0.7, minHeight: 60 }}>{s.desc}</p>
          <div style={{ paddingTop: 12, marginTop: 12, borderTop: `1px solid ${hover ? "rgba(255,255,255,0.25)" : C.line}`, display: "flex", justifyContent: "space-between", fontSize: 12, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", textTransform: "uppercase" }}>
            <span>{s.price}</span><span>{s.duration}</span>
          </div>
        </div>
      </div>);

  }

  // ---- Instagram ----
  function InstagramSection() {
    return (
      <section style={{ background: "white", padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 28 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ FROM THE 'GRAM</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 48, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>@LNMOTORSPORTS</h2>
            </div>
            <a href="#" style={{ ...btnOutline, textDecoration: "none" }}><Icon name="instagram" size={14} /> FOLLOW</a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: 8 }}>
            {INSTAGRAM.map((p, i) =>
            <IGTile key={p.id} post={p} idx={i} big={i === 0} />
            )}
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
        <div style={{ position: "absolute", inset: 0, background: hover ? "rgba(225,6,0,0.85)" : "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.7))", color: "white", padding: 16, display: "flex", flexDirection: "column", justifyContent: "flex-end", transition: "background 0.2s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <Icon name="instagram" size={16} />
            <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 12 }}>♥ {post.likes}</span>
          </div>
          {hover && <div style={{ fontSize: 12, lineHeight: 1.4, marginTop: 8 }}>{post.caption}</div>}
        </div>
      </div>);

  }

  // ---- Reviews ----
  function ReviewsSection() {
    const [idx, setIdx] = useState(0);
    return (
      <section style={{ background: C.dark, color: "white", padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "flex-end", marginBottom: 36 }}>
            <div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: "#ff6b66", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ WHAT RIDERS SAY</div>
              <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 56, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>4.9 / 5 <span style={{ color: C.red }}>★★★★★</span></h2>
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
                      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, textTransform: "uppercase" }}>{r.name}</div>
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

  // ---- Contact / Visit ----
  function ContactSection({ onBook }) {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    return (
      <section style={{ background: "white", padding: "80px 0" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ VISIT</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 56, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>COME BY THE SHOP</h2>
            <div style={{ marginTop: 28 }}>
              <Placeholder label="MAP — 412 INDUSTRIAL PKWY · DENVER" ratio="16/9" tone="light" accent={C.red} />
              <div style={{ marginTop: 24, display: "grid", gap: 16 }}>
                <Row icon="pin" label="412 Industrial Pkwy, Bldg 3, Denver, CO 80216" C={C} />
                <Row icon="phone" label="(555) 217-0840" C={C} />
                <Row icon="clock" label="Mon–Fri 9–6 · Sat 10–4 · Sun closed" C={C} />
              </div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 10 }}>◆ MESSAGE</div>
            <h2 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 56, margin: 0, textTransform: "uppercase", letterSpacing: "-0.02em" }}>DROP A LINE</h2>
            <form onSubmit={(e) => {e.preventDefault();setSent(true);setTimeout(() => setSent(false), 3000);setForm({ name: "", email: "", message: "" });}} style={{ marginTop: 28, display: "grid", gap: 14 }}>
              <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inp(C)} />
              <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inp(C)} />
              <textarea placeholder="What can we help with?" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={inp(C)} />
              <div style={{ display: "flex", gap: 12 }}>
                <button type="submit" style={btnRed}>{sent ? "SENT ✓" : "SEND MESSAGE"} <Icon name="arrow-right" size={12} /></button>
                <button type="button" onClick={() => onBook()} style={btnOutline}>OR BOOK SERVICE</button>
              </div>
            </form>
          </div>
        </div>
      </section>);

  }

  const inp = (C) => ({ width: "100%", padding: "14px 16px", border: `1px solid ${C.line}`, background: C.soft, fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none" });
  function Row({ icon, label, C }) {
    return <div style={{ display: "flex", gap: 14, alignItems: "center" }}><span style={{ width: 40, height: 40, background: C.fg, color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name={icon} size={16} /></span><span style={{ fontSize: 14 }}>{label}</span></div>;
  }

  // ---- Footer ----
  function Footer() {
    return (
      <footer style={{ background: C.dark, color: "white" }}>
        <Chevrons />
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "60px 24px 30px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1.2fr", gap: 48 }}>
          <div>
            <Logo light />
            <p style={{ marginTop: 18, fontSize: 13, opacity: 0.6, lineHeight: 1.7, maxWidth: 320 }}>Independent moto shop. Sport bike, ATV, dirt bike & Harley specialists since 2009.</p>
          </div>
          {[["SHOP", ["Tires", "Engine", "Exhaust", "Brakes", "Drivetrain"]], ["SERVICES", ["Tune-Ups", "Rebuilds", "Tire Install", "Custom Builds"]], ["COMPANY", ["About", "Reviews", "Careers", "Contact"]]].map(([t, items]) =>
          <div key={t}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", marginBottom: 16 }}>{t}</div>
              <div style={{ display: "grid", gap: 10 }}>{items.map((i) => <a key={i} href="#" style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, textDecoration: "none" }}>{i}</a>)}</div>
            </div>
          )}
          <div>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", marginBottom: 16 }}>NEWSLETTER</div>
            <p style={{ fontSize: 13, opacity: 0.6, marginBottom: 14 }}>Drops, deals, garage updates.</p>
            <div style={{ display: "flex", border: "1px solid rgba(255,255,255,0.2)" }}>
              <input placeholder="Email" style={{ flex: 1, background: "transparent", border: 0, color: "white", padding: "10px 12px", fontSize: 13, outline: "none" }} />
              <button style={{ background: C.red, border: 0, color: "white", padding: "0 16px" }}><Icon name="arrow-right" size={14} /></button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "20px 24px", display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.5, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            <span>© 2026 LN MOTORSPORTS</span><span>SPORT BIKE / ATV / DIRT BIKE & HARLEY</span>
          </div>
        </div>
      </footer>);

  }

  // ---- Modals reused (cart, product, booking) ----
  // Light-themed adaptations
  function CartDrawer({ open, onClose, cart }) {
    if (!open) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)" }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 440, background: "white", display: "flex", flexDirection: "column" }}>
          <div style={{ background: C.dark, color: "white", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 22, textTransform: "uppercase" }}>Cart · {cart.count}</div>
            <button onClick={onClose} style={{ background: "transparent", border: 0, color: "white", cursor: "pointer" }}><Icon name="close" /></button>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 24px" }}>
            {cart.items.length === 0 ? <div style={{ padding: 60, textAlign: "center", color: C.dim }}>Cart is empty.</div> : cart.items.map((i) =>
            <div key={i.id} style={{ padding: "16px 0", borderBottom: `1px solid ${C.line}`, display: "grid", gridTemplateColumns: "60px 1fr auto", gap: 12, alignItems: "center" }}>
                <Placeholder label="" ratio="1/1" tone="light" accent={C.red} />
                <div>
                  <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 13, textTransform: "uppercase" }}>{i.name}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
                    <button onClick={() => cart.setQty(i.id, i.qty - 1)} style={qb(C)}><Icon name="minus" size={10} /></button>
                    <span style={{ fontSize: 12, minWidth: 16, textAlign: "center" }}>{i.qty}</span>
                    <button onClick={() => cart.setQty(i.id, i.qty + 1)} style={qb(C)}><Icon name="plus" size={10} /></button>
                    <button onClick={() => cart.remove(i.id)} style={{ marginLeft: 6, background: "transparent", border: 0, color: C.dim, fontSize: 11, cursor: "pointer", textDecoration: "underline" }}>remove</button>
                  </div>
                </div>
                <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 16 }}>${(i.price * i.qty).toFixed(2)}</div>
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
  const qb = (C) => ({ width: 22, height: 22, background: C.soft, border: `1px solid ${C.line}`, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" });

  function ProductModal({ p, onClose, cart }) {
    const [qty, setQty] = useState(1);
    if (!p) return null;
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }} onClick={onClose}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 980, maxHeight: "90vh", background: "white", display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
          <Placeholder label={p.name.toUpperCase()} ratio="auto" tone="light" accent={C.red} style={{ height: "100%", minHeight: 500 }} />
          <div style={{ padding: 32, overflowY: "auto", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: C.red, letterSpacing: "0.14em", textTransform: "uppercase" }}>{p.category} / {p.subcategory}</div>
              <button onClick={onClose} style={{ background: "transparent", border: 0, cursor: "pointer", color: C.fg }}><Icon name="close" /></button>
            </div>
            <h3 style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 36, margin: "16px 0 12px", textTransform: "uppercase", lineHeight: 1.05 }}>{p.name}</h3>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 20 }}>
              <Stars rating={p.rating} size={14} color={C.red} /><span style={{ fontSize: 12, color: C.dim }}>{p.rating} · {p.reviews} reviews</span>
            </div>
            <div style={{ marginBottom: 24 }}>
              <span style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 40 }}>${p.price.toFixed(2)}</span>
              {p.oldPrice && <span style={{ marginLeft: 14, fontSize: 16, color: C.dim, textDecoration: "line-through" }}>${p.oldPrice.toFixed(2)}</span>}
            </div>
            <div style={{ background: C.soft, padding: 16, marginBottom: 20 }}>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10 }}>FITS</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{p.fits.map((f) => <span key={f} style={{ padding: "4px 10px", background: "white", border: `1px solid ${C.line}`, fontSize: 11, fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", letterSpacing: "0.06em", textTransform: "uppercase" }}>{f}</span>)}</div>
            </div>
            <p style={{ color: C.dim, fontSize: 13, lineHeight: 1.7, marginBottom: 20 }}>In stock — {p.stock} units. Ships same-day if ordered before 2pm. Free in-shop install on tires.</p>
            <div style={{ marginTop: "auto", display: "flex", gap: 12 }}>
              <div style={{ display: "flex", border: `1px solid ${C.line}` }}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ width: 36, height: 44, background: C.soft, border: 0, cursor: "pointer" }}><Icon name="minus" size={12} /></button>
                <span style={{ width: 44, lineHeight: "44px", textAlign: "center", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic" }}>{qty}</span>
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
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 11, color: "#ff6b66", letterSpacing: "0.14em", textTransform: "uppercase" }}>STEP {step}/3</div>
              <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 24, textTransform: "uppercase" }}>Book Service</div>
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
                      <div style={{ fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 14, textTransform: "uppercase" }}>{s.title}</div>
                      <div style={{ fontSize: 11, opacity: 0.7 }}>{s.price} · {s.duration}</div>
                    </div>
                  </button>
              )}
              </div>
            }
            {step === 2 &&
            <div style={{ display: "grid", gap: 14 }}>
                <input type="date" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} style={inp(C)} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6 }}>
                  {["9:00", "10:30", "12:00", "13:30", "15:00", "16:30"].map((t) =>
                <button key={t} onClick={() => setData({ ...data, time: t })} style={{ padding: 10, background: data.time === t ? C.red : C.soft, color: data.time === t ? "white" : C.fg, border: 0, cursor: "pointer", fontFamily: "'Archivo Black', sans-serif", fontStyle: "italic", fontSize: 12 }}>{t}</button>
                )}
                </div>
                <input placeholder="Year Make Model (e.g. 2019 Yamaha R6)" value={data.bike} onChange={(e) => setData({ ...data, bike: e.target.value })} style={inp(C)} />
              </div>
            }
            {step === 3 &&
            <div style={{ display: "grid", gap: 14 }}>
                <input placeholder="Name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} style={inp(C)} />
                <input placeholder="Email" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} style={inp(C)} />
                <input placeholder="Phone" type="tel" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} style={inp(C)} />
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

  function Site() {
    const cart = useCart();
    const wishlist = useWishlist();
    const filters = useFilters();
    const [cartOpen, setCartOpen] = useState(false);
    const [product, setProduct] = useState(null);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [bookingService, setBookingService] = useState(null);
    const openBooking = (s) => {setBookingService(s);setBookingOpen(true);};

    return (
      <div style={{ background: C.bg, color: C.fg, fontFamily: "'Inter', sans-serif", minHeight: "100%" }}>
        <Header cart={cart} onOpenCart={() => setCartOpen(true)} search={filters.search} setSearch={filters.setSearch} onJump={openBooking} />
        <Hero />
        <CategoryTiles />
        <InventoryGrid filters={filters} onOpenProduct={setProduct} cart={cart} wishlist={wishlist} />
        <FeaturedBanner onBook={openBooking} />
        <ServicesSection onBook={openBooking} />
        <InstagramSection />
        <ReviewsSection />
        <ContactSection onBook={openBooking} />
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
        <ProductModal p={product} onClose={() => setProduct(null)} cart={cart} />
        <BookingModal open={bookingOpen} service={bookingService} onClose={() => setBookingOpen(false)} />
      </div>);

  }

  return { Site };
})();

window.LN_D2 = D2;