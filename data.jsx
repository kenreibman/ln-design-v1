// Shared mock data for LN Motorsports
// Inventory: parts, accessories, tires, gear

const INVENTORY = [
  { id: 1, name: "Pirelli Diablo Rosso IV", category: "Tires", subcategory: "Sport", price: 189.99, oldPrice: 219.99, rating: 4.8, reviews: 142, fits: ["Sport Bike"], badge: "Best Seller", stock: 12 },
  { id: 2, name: "Michelin Road 6 Touring", category: "Tires", subcategory: "Touring", price: 234.50, rating: 4.9, reviews: 88, fits: ["Sport Bike", "Harley"], stock: 6 },
  { id: 3, name: "Maxxis Razr MX Dirt Tire", category: "Tires", subcategory: "Dirt", price: 92.00, rating: 4.6, reviews: 211, fits: ["Dirt Bike"], stock: 24 },
  { id: 4, name: "Dunlop Geomax AT82", category: "Tires", subcategory: "ATV", price: 78.95, rating: 4.5, reviews: 67, fits: ["ATV"], stock: 18 },
  { id: 5, name: "K&N High-Flow Air Filter", category: "Engine", subcategory: "Filters", price: 64.99, rating: 4.7, reviews: 320, fits: ["Sport Bike", "Harley"], badge: "Staff Pick", stock: 40 },
  { id: 6, name: "Akrapovič Slip-On Exhaust", category: "Exhaust", subcategory: "Slip-On", price: 749.00, oldPrice: 829.00, rating: 4.9, reviews: 54, fits: ["Sport Bike"], stock: 3 },
  { id: 7, name: "Vance & Hines Big Shots", category: "Exhaust", subcategory: "Full System", price: 689.00, rating: 4.8, reviews: 96, fits: ["Harley"], stock: 5 },
  { id: 8, name: "FMF Powercore 4 Silencer", category: "Exhaust", subcategory: "Slip-On", price: 219.00, rating: 4.6, reviews: 138, fits: ["Dirt Bike"], stock: 9 },
  { id: 9, name: "EBC Brake Pad Set (Front)", category: "Brakes", subcategory: "Pads", price: 42.50, rating: 4.7, reviews: 410, fits: ["Sport Bike", "Dirt Bike"], stock: 60 },
  { id: 10, name: "Galfer Wave Rotor 320mm", category: "Brakes", subcategory: "Rotors", price: 289.00, rating: 4.8, reviews: 73, fits: ["Sport Bike"], stock: 8 },
  { id: 11, name: "Motul 7100 4T 10W-40 (4L)", category: "Fluids", subcategory: "Oil", price: 58.00, rating: 4.9, reviews: 522, fits: ["Sport Bike", "Harley", "Dirt Bike"], badge: "Best Seller", stock: 80 },
  { id: 12, name: "DID 520 ERV3 Chain", category: "Drivetrain", subcategory: "Chains", price: 168.00, rating: 4.8, reviews: 187, fits: ["Sport Bike"], stock: 14 },
  { id: 13, name: "JT Front Sprocket 14T", category: "Drivetrain", subcategory: "Sprockets", price: 24.99, rating: 4.7, reviews: 240, fits: ["Sport Bike", "Dirt Bike"], stock: 30 },
  { id: 14, name: "Yuasa YTX14 AGM Battery", category: "Electrical", subcategory: "Batteries", price: 119.00, rating: 4.6, reviews: 165, fits: ["Sport Bike", "Harley"], stock: 11 },
  { id: 15, name: "NGK Iridium Spark Plugs (4pk)", category: "Engine", subcategory: "Ignition", price: 38.00, rating: 4.9, reviews: 612, fits: ["Sport Bike", "Harley"], stock: 50 },
  { id: 16, name: "Pro Taper Contour Handlebar", category: "Controls", subcategory: "Bars", price: 109.00, rating: 4.7, reviews: 132, fits: ["Dirt Bike"], stock: 16 },
  { id: 17, name: "Renthal Grips Dual Compound", category: "Controls", subcategory: "Grips", price: 22.00, rating: 4.8, reviews: 480, fits: ["Sport Bike", "Dirt Bike"], stock: 70 },
  { id: 18, name: "ProGrip ATV Throttle Cable", category: "Controls", subcategory: "Cables", price: 31.50, rating: 4.5, reviews: 58, fits: ["ATV"], stock: 22 },
  { id: 19, name: "Screamin' Eagle Stage 1 Kit", category: "Engine", subcategory: "Performance", price: 459.00, rating: 4.9, reviews: 41, fits: ["Harley"], badge: "New", stock: 4 },
  { id: 20, name: "Twin Air Filter (Husqvarna)", category: "Engine", subcategory: "Filters", price: 28.00, rating: 4.6, reviews: 95, fits: ["Dirt Bike"], stock: 35 },
];

const CATEGORIES = ["All", "Tires", "Engine", "Exhaust", "Brakes", "Fluids", "Drivetrain", "Electrical", "Controls"];
const FITMENTS = ["All", "Sport Bike", "ATV", "Dirt Bike", "Harley"];

const SERVICES = [
  { id: "maint", title: "Maintenance & Tune-Ups", desc: "Scheduled service, fluid changes, valve checks, chain & sprocket inspection.", price: "from $89", icon: "wrench", duration: "1–2 hrs" },
  { id: "rebuild", title: "Engine Rebuilds", desc: "Full top-end and bottom-end rebuilds with OEM or performance internals.", price: "from $1,400", icon: "engine", duration: "5–10 days" },
  { id: "tires", title: "Tire Installation", desc: "Mount, balance, and dispose. Sport, dirt, ATV, and Harley.", price: "from $40", icon: "tire", duration: "30–60 min" },
  { id: "diag", title: "Diagnostics", desc: "ECU scan, electrical troubleshooting, dyno-friendly evaluation.", price: "from $120", icon: "diag", duration: "1 hr" },
  { id: "inspect", title: "Inspections", desc: "Pre-purchase, safety, and state inspections with written report.", price: "from $75", icon: "check", duration: "45 min" },
  { id: "custom", title: "Custom Builds & Mods", desc: "Exhausts, suspension, ECU flashes, full custom builds.", price: "quoted", duration: "varies", icon: "spark" },
  { id: "detail", title: "Detailing", desc: "Full clean, polish, ceramic, and chain deep-clean.", price: "from $95", icon: "shine", duration: "2–4 hrs" },
  { id: "pickup", title: "Pickup & Delivery", desc: "We come to you. 30-mile radius, fully insured transport.", price: "from $60", icon: "truck", duration: "scheduled" },
];

const REVIEWS = [
  { name: "Marcus T.", rating: 5, date: "2 weeks ago", text: "Brought my R1 in for a top-end rebuild. Lou and the team were straight with me on cost and timeline, finished a day early. Bike runs better than new.", source: "Google" },
  { name: "Jenna R.", rating: 5, date: "1 month ago", text: "Got new Pirellis mounted same-day. Fair price, no upsell, friendly. Found my new shop.", source: "Google" },
  { name: "Devon K.", rating: 5, date: "1 month ago", text: "These guys built a custom exhaust for my Harley that sounds insane. Workmanship is top tier.", source: "Google" },
  { name: "Aisha P.", rating: 4, date: "2 months ago", text: "Detailing service made my dirt bike look like new. Pickup was super convenient.", source: "Google" },
  { name: "Tomás G.", rating: 5, date: "3 months ago", text: "Diagnostics caught a wiring issue three other shops missed. Honest mechanics — rare.", source: "Google" },
];

const INSTAGRAM = [
  { id: "ig1", caption: "Stage 1 kit dropped on this Road Glide today 🔥", likes: 248 },
  { id: "ig2", caption: "Custom Akrapovič install — listen to that note", likes: 411 },
  { id: "ig3", caption: "ATV racing season ready", likes: 167 },
  { id: "ig4", caption: "Top-end rebuild complete on a 2019 R6", likes: 322 },
  { id: "ig5", caption: "Fresh Diablo Rossos for the weekend", likes: 198 },
  { id: "ig6", caption: "Dirt bike tear-down — full restoration incoming", likes: 276 },
  { id: "ig7", caption: "Lou doing what he does best", likes: 540 },
  { id: "ig8", caption: "New shipment of Motul just landed", likes: 134 },
];

window.LN_DATA = { INVENTORY, CATEGORIES, FITMENTS, SERVICES, REVIEWS, INSTAGRAM };
