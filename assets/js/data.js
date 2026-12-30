/* Lord Real Estate — sample data.
   Listings, projects, figures, reviews, addresses and contact details here are
   placeholders. Replace them with real ones before the site goes live. */
window.KE = window.KE || {};

KE.brand = {
  name: "Lord Real Estate",
  short: "Lord",
  phone: "+91 00000 00000",
  email: "hello@example.com"
};

KE.cities = {
  akot: { name: "Akot", rate: 2400, farmRate: 600000 },
  akola: { name: "Akola", rate: 3400, farmRate: 650000 },
  amravati: { name: "Amravati", rate: 3900, farmRate: 900000 }
};

KE.types = {
  apartment: "Apartment",
  villa: "Villa",
  penthouse: "Penthouse",
  rowhouse: "Row house",
  plot: "Plot",
  office: "Office space",
  retail: "Retail shop",
  warehouse: "Warehouse",
  farmland: "Agricultural land"
};

KE.commercialTypes = ["office", "retail", "warehouse"];

KE.agents = [
  { id: "a1", name: "Akot advisory desk", role: "Homes, plots and rentals", city: "akot", langs: "Marathi, Hindi, English" },
  { id: "a2", name: "Akola advisory desk", role: "Homes and premium residences", city: "akola", langs: "Marathi, Hindi, English" },
  { id: "a3", name: "Amravati advisory desk", role: "Homes and plots", city: "amravati", langs: "Marathi, Hindi, English" },
  { id: "a4", name: "Commercial desk", role: "Shops, offices and godowns", city: "akot", langs: "Marathi, Hindi, English" },
  { id: "a5", name: "NRI desk", role: "Buyers living away from home", city: "akot", langs: "Marathi, Hindi, English" },
  { id: "a6", name: "Agricultural land desk", role: "Farmland, orchards and land records", city: "akot", langs: "Marathi, Hindi, English" }
];

/* id, title, intent, type, city, locality, price (INR; monthly for rent), carpet area sq ft,
   beds, baths, status, furnishing, map x, map y, featured, agent */
const _rows = [
  ["kp-101", "Independent 3 BHK house", "buy", "villa", "akot", "Gokul Colony", 4500000, 1800, 3, 3, "ready", "semi", 40, 34, 1, "a1"],
  ["kp-102", "New 2 BHK flat on Akola Road", "buy", "apartment", "akot", "Akola Road", 2600000, 1100, 2, 2, "construction", "unfurnished", 50, 74, 0, "a1"],
  ["kp-103", "Bungalow with garden", "buy", "villa", "akot", "Mahesh Colony", 7800000, 2600, 4, 4, "ready", "furnished", 62, 40, 1, "a1"],
  ["kp-104", "Row house in a gated layout", "buy", "rowhouse", "akot", "Anjangaon Road", 3800000, 1350, 3, 2, "ready", "semi", 80, 24, 0, "a1"],
  ["kp-105", "Furnished 2 BHK for families", "rent", "apartment", "akot", "Akola Road", 9000, 1000, 2, 2, "ready", "furnished", 46, 64, 0, "a1"],
  ["kp-106", "Main-road office above showrooms", "rent", "office", "akot", "Near Market Yard", 18000, 650, 0, 1, "ready", "furnished", 28, 52, 1, "a4"],
  ["kp-107", "NA plot in an approved layout", "buy", "plot", "akot", "Telhara Road", 1200000, 1500, 0, 0, "ready", "unfurnished", 14, 22, 0, "a1"],
  ["kp-108", "Corner plot near the main road", "buy", "plot", "akot", "Popatkhed Road", 1600000, 2000, 0, 0, "ready", "unfurnished", 70, 84, 0, "a1"],
  ["kp-109", "Shop on a busy market street", "buy", "retail", "akot", "Near Market Yard", 3200000, 350, 0, 1, "ready", "unfurnished", 22, 58, 0, "a4"],
  ["kp-110", "Compact 1 BHK for professionals", "rent", "apartment", "akot", "Gokul Colony", 5500, 550, 1, 1, "ready", "semi", 34, 26, 0, "a1"],
  ["kp-111", "Godown for cotton and grain", "rent", "warehouse", "akot", "Popatkhed Road", 60000, 8000, 0, 1, "ready", "unfurnished", 78, 76, 0, "a4"],
  ["kp-112", "Neighbourhood shop for rent", "rent", "retail", "akot", "Anjangaon Road", 8000, 280, 0, 1, "ready", "unfurnished", 86, 32, 0, "a4"],
  ["kp-113", "Duplex house with terrace", "buy", "villa", "akot", "Telhara Road", 5600000, 2100, 4, 3, "construction", "semi", 20, 14, 0, "a1"],
  ["kp-114", "3 BHK on Gorakshan Road", "buy", "apartment", "akola", "Gorakshan Road", 4600000, 1250, 3, 2, "construction", "unfurnished", 44, 40, 1, "a2"],
  ["kp-115", "Bungalow on a quiet lane", "buy", "villa", "akola", "Kaulkhed", 9800000, 2400, 4, 3, "ready", "semi", 62, 30, 1, "a2"],
  ["kp-116", "Penthouse with city views", "buy", "penthouse", "akola", "Civil Lines", 12500000, 2600, 4, 4, "ready", "furnished", 36, 22, 1, "a2"],
  ["kp-117", "Office suite for 25 seats", "rent", "office", "akola", "Jathar Peth", 45000, 1600, 0, 2, "ready", "furnished", 50, 56, 1, "a4"],
  ["kp-118", "2 BHK near Civil Lines", "rent", "apartment", "akola", "Civil Lines", 12000, 950, 2, 2, "ready", "semi", 30, 30, 0, "a2"],
  ["kp-119", "Corner plot with road access", "buy", "plot", "akola", "Murtizapur Road", 1800000, 1800, 0, 0, "ready", "unfurnished", 78, 66, 0, "a2"],
  ["kp-120", "Under-construction 2 BHK, phase 2", "buy", "apartment", "akola", "Dabki Road", 3200000, 900, 2, 2, "construction", "unfurnished", 20, 70, 0, "a2"],
  ["kp-121", "Corner 3 BHK with garden view", "buy", "apartment", "amravati", "Camp", 6200000, 1350, 3, 3, "ready", "semi", 46, 40, 1, "a3"],
  ["kp-122", "Row house in a gated society", "buy", "rowhouse", "amravati", "Kathora Road", 6800000, 1450, 3, 3, "ready", "semi", 22, 18, 0, "a3"],
  ["kp-123", "Warehouse near MIDC", "rent", "warehouse", "amravati", "MIDC Amravati", 180000, 20000, 0, 2, "ready", "unfurnished", 84, 50, 0, "a4"],
  ["kp-124", "Furnished 2 BHK for families", "rent", "apartment", "amravati", "Gadge Nagar", 14000, 950, 2, 2, "ready", "furnished", 40, 54, 0, "a3"],
  ["kp-125", "12-acre irrigated cotton farm", "buy", "farmland", "akot", "Popatkhed Road, Akot taluka", 7200000, 0, 0, 0, "ready", "unfurnished", 88, 90, 1, "a6"],
  ["kp-126", "5-acre farm with a borewell", "buy", "farmland", "akot", "Telhara Road, Akot taluka", 3250000, 0, 0, 0, "ready", "unfurnished", 6, 8, 0, "a6"],
  ["kp-127", "20-acre farmland near a canal", "buy", "farmland", "akot", "Anjangaon Road, Akot taluka", 13000000, 0, 0, 0, "ready", "unfurnished", 94, 12, 1, "a6"],
  ["kp-128", "3-acre plot for a farmhouse", "buy", "farmland", "akot", "Akola Road, Akot taluka", 2700000, 0, 0, 0, "ready", "unfurnished", 58, 94, 0, "a6"],
  ["kp-129", "Orange orchard on 8 acres", "buy", "farmland", "amravati", "Morshi Road, Amravati district", 9600000, 0, 0, 0, "ready", "unfurnished", 70, 8, 1, "a6"],
  ["kp-130", "10-acre farm on yearly lease", "rent", "farmland", "akola", "Murtizapur Road, Akola taluka", 60000, 0, 0, 0, "ready", "unfurnished", 90, 84, 0, "a6"]
];

/* extra details for agricultural land (sample) */
const _farm = {
  "kp-125": { acres: 12, irrigation: "Open well with drip lines", soil: "Deep black cotton soil", crops: ["Cotton", "Soybean", "Tur"], road: "Frontage on a tar road", power: "Farm power connection", records: "7/12 and 8A extracts available, single owner" },
  "kp-126": { acres: 5, irrigation: "Borewell", soil: "Medium black soil", crops: ["Soybean", "Gram", "Wheat"], road: "Village road, about 200 m from the tar road", power: "Farm power connection", records: "7/12 and 8A extracts available" },
  "kp-127": { acres: 20, irrigation: "Canal water and an open well", soil: "Deep black soil", crops: ["Cotton", "Tur", "Wheat"], road: "Frontage on a tar road", power: "Farm power connection", records: "7/12 and 8A extracts available, two joint owners" },
  "kp-128": { acres: 3, irrigation: "Borewell", soil: "Medium black soil", crops: ["Jowar", "Gram"], road: "Main road within 1 km", power: "Power line on the boundary", records: "7/12 extract available" },
  "kp-129": { acres: 8, irrigation: "Drip irrigation and two borewells", soil: "Medium black soil", crops: ["Orange orchard, about 800 trees"], road: "Frontage on a tar road", power: "Farm power connection", records: "7/12 and 8A extracts available" },
  "kp-130": { acres: 10, irrigation: "Open well", soil: "Black soil", crops: ["Soybean", "Cotton"], road: "Village road", power: "Farm power connection", records: "Lease for one crop year, owner's 7/12 available" }
};

const _amen = {
  apartment: ["Clubhouse", "Gym", "Swimming pool", "Children's play area", "Power backup", "24x7 security", "Covered parking", "Lifts"],
  villa: ["Private garden", "Private pool", "Home automation", "Servant room", "Gated community", "24x7 security", "Two-car parking"],
  penthouse: ["Private terrace", "Private lift lobby", "Jacuzzi", "Home automation", "Concierge", "Valet parking", "Sky lounge"],
  rowhouse: ["Private garden", "Gated lane", "Clubhouse", "Children's play area", "Two-car parking", "Power backup"],
  plot: ["Gated layout", "Paved internal roads", "Water connection", "Street lighting", "Clear title", "Landscaped park"],
  office: ["Central air conditioning", "Food court", "Meeting rooms", "100% power backup", "High-speed lifts", "Visitor parking", "Fire safety systems"],
  retail: ["High footfall", "Glass frontage", "Signage rights", "Power backup", "Visitor parking", "Wheelchair access"],
  warehouse: ["12 m clear height", "Dock levellers", "Truck parking", "Fire hydrants", "24x7 security", "Highway access"],
  farmland: ["Water source on the land", "Boundary marked", "Approach road", "Farm power connection", "Title search on request", "Help with mutation entry"]
};

const _blurb = {
  apartment: "A well-planned home with good light, cross ventilation and a sensible layout. The society has the everyday amenities families look for, and the neighbourhood has schools, shops and hospitals close by.",
  villa: "An independent home with room to grow: generous living spaces, a private garden and the quiet of a low-density neighbourhood, while staying within easy reach of the city.",
  penthouse: "A top-floor residence with double-height living, wide views and a private terrace. Finishes are premium throughout, and the building offers concierge-level services.",
  rowhouse: "The privacy of a house with the convenience of a gated community. Each level is planned for family life, with a garden at the front and parking for two cars.",
  plot: "A clear-titled plot in an approved layout, ready for you to build on. Internal roads, water and electricity are in place, and the plot is marked with boundary stones.",
  office: "Efficient, column-light office space in a well-managed building. Ideal for teams that want a professional address with reliable infrastructure.",
  retail: "Street-facing retail space with strong visibility and steady footfall. Suitable for a café, showroom, clinic or service brand.",
  warehouse: "A modern warehouse with high clear height, dock levellers and easy truck movement, close to major road links.",
  farmland: "Productive agricultural land with water on the land and road access. Ownership records have been seen by our advisor, and we can arrange a full title search, a land measurement and help with the mutation entry after purchase."
};

KE.amen = _amen;
KE.blurb = _blurb;

KE.properties = _rows.map(r => {
  let [id, title, intent, type, city, locality, price, area, beds, baths, status, furnishing, x, y, featured, agent] = r;
  const n = parseInt(id.slice(3), 10);
  const farm = _farm[id] || null;
  if (farm) area = farm.acres * 43560;
  return {
    id, title, intent, type, city, locality, price, area, beds, baths, status, furnishing, x, y, farm,
    featured: !!featured, agent,
    seed: n * 7919,
    parking: type === "plot" || type === "farmland" ? 0 : type === "warehouse" ? 20 : type === "office" ? 24 : beds >= 4 ? 3 : beds >= 2 ? 1 : 1,
    floor: ["apartment", "penthouse", "office"].includes(type) ? (type === "penthouse" ? "Top floor" : `${(n % 14) + 2} of ${(n % 14) + 12}`) : ["plot", "farmland"].includes(type) ? "Not applicable" : "Ground + 1",
    facing: ["East", "North", "North-east", "West", "South-east"][n % 5],
    age: status === "construction" ? "New" : `${(n % 6) + 1} years`,
    possession: status === "construction" ? ["Dec 2027", "Jun 2028", "Mar 2028", "Sep 2027"][n % 4] : "Immediate",
    listed: new Date(2026, 11, 26 - (n % 24)),
    postedBy: n % 5 === 2 ? "owner" : "lord",   // who posted it: Lord advisor, the owner, or a partner broker
    verified: true,                              // visited and papers checked before listing
    amenities: _amen[type],
    desc: _blurb[type],
    rera: status === "construction" ? `Sample RERA ID KE-${city.slice(0, 3).toUpperCase()}-${2026 * 10 + n}` : ""
  };
});

/* sample price trends: average rate per sq ft (homes) and per acre (farmland), by year */
KE.trendYears = [2022, 2023, 2024, 2025, 2026];
KE.trends = {
  akot: { home: [1950, 2080, 2200, 2300, 2400], farm: [450000, 490000, 530000, 570000, 600000] },
  akola: { home: [2800, 2950, 3100, 3260, 3400], farm: [500000, 540000, 580000, 620000, 650000] },
  amravati: { home: [3200, 3400, 3600, 3750, 3900], farm: [700000, 760000, 820000, 860000, 900000] }
};

KE.projects = [
  { slug: "lord-heights", name: "Lord Heights", city: "akot", locality: "Akola Road", status: "ongoing", progress: 68, configs: "2 and 3 BHK", from: 2500000, towers: 2, units: 120, acres: 2.5, possession: "Dec 2027", kind: "tower", seed: 31,
    about: "Two towers around a central garden with a clubhouse and a children's park, close to schools, the bus stand and the market.",
    prices: [["2 BHK", 900, 2500000], ["3 BHK", 1200, 3400000]],
    milestones: [["Excavation", 100], ["Structure", 85], ["Masonry", 60], ["Finishing", 25], ["Handover", 0]] },
  { slug: "lord-greens", name: "Lord Greens", city: "akola", locality: "Gorakshan Road", status: "ongoing", progress: 41, configs: "2 and 3 BHK", from: 3300000, towers: 2, units: 160, acres: 3, possession: "Jun 2028", kind: "tower", seed: 57,
    about: "Garden-facing homes in a well-served part of Akola, with a podium garden, a gym and covered parking.",
    prices: [["2 BHK", 920, 3300000], ["3 BHK", 1280, 4500000]],
    milestones: [["Excavation", 100], ["Structure", 55], ["Masonry", 20], ["Finishing", 0], ["Handover", 0]] },
  { slug: "orchard-villas", name: "The Orchard Villas", city: "akot", locality: "Anjangaon Road", status: "completed", progress: 100, configs: "3 and 4 BHK villas", from: 4500000, towers: 0, units: 48, acres: 6, possession: "Handed over", kind: "villa", seed: 83,
    about: "Forty-eight villas set among fruit trees, with a clubhouse, a walking trail and a community garden.",
    prices: [["3 BHK villa", 1800, 4500000], ["4 BHK villa", 2400, 6200000]],
    milestones: [["Excavation", 100], ["Structure", 100], ["Masonry", 100], ["Finishing", 100], ["Handover", 100]] },
  { slug: "lord-business-square", name: "Lord Business Square", city: "akot", locality: "Near Market Yard", status: "completed", progress: 100, configs: "Offices and showrooms", from: 1800000, towers: 1, units: 54, acres: 0.8, possession: "Ready", kind: "office", seed: 101,
    about: "A business address close to the market yard, with showrooms at ground level, offices above and parking at the back.",
    prices: [["Office", 300, 1800000], ["Showroom", 600, 4200000]],
    milestones: [["Excavation", 100], ["Structure", 100], ["Masonry", 100], ["Finishing", 100], ["Handover", 100]] },
  { slug: "palm-row-residences", name: "Palm Row Residences", city: "akola", locality: "Kaulkhed", status: "upcoming", progress: 0, configs: "3 BHK row houses", from: 5200000, towers: 0, units: 40, acres: 4, possession: "Launching 2027", kind: "rowhouse", seed: 127,
    about: "Forty row houses with private gardens and terraces, in a quiet residential part of Akola.",
    prices: [["3 BHK row house", 1600, 5200000]],
    milestones: [["Approvals", 70], ["Excavation", 0], ["Structure", 0], ["Finishing", 0], ["Handover", 0]] },
  { slug: "meadow-plots", name: "Meadow Plots", city: "akot", locality: "Telhara Road", status: "upcoming", progress: 0, configs: "NA plots, 1,000 to 3,000 sq ft", from: 800000, towers: 0, units: 140, acres: 15, possession: "Launching 2027", kind: "plot", seed: 149,
    about: "A plotted layout with wide roads, an avenue of trees and a park, for families who want to build their own home.",
    prices: [["1,000 sq ft plot", 1000, 800000], ["1,500 sq ft plot", 1500, 1150000], ["3,000 sq ft plot", 3000, 2200000]],
    milestones: [["Approvals", 85], ["Roads", 10], ["Utilities", 0], ["Landscaping", 0], ["Handover", 0]] }
];

KE.services = [
  { id: "buy", name: "Buying a home", text: "Shortlists that match your budget and commute, site visits planned around your week, and help with price negotiation.", icon: "key" },
  { id: "sell", name: "Selling your property", text: "A fair price estimate, professional listing photos, verified buyers and support until registration.", icon: "tag" },
  { id: "rent", name: "Renting and leasing", text: "Tenant screening, rent agreements, police verification support and move-in checklists for owners and tenants.", icon: "door" },
  { id: "manage", name: "Property management", text: "Rent collection, maintenance, inspections and periodic reports for owners who live away from their property.", icon: "tool" },
  { id: "loans", name: "Home loan assistance", text: "We compare offers from partner banks and help you prepare documents so approval is quicker.", icon: "bank" },
  { id: "legal", name: "Legal and documentation", text: "Title checks, sale deed drafting, registration support and RERA document review through empanelled lawyers.", icon: "doc" },
  { id: "nri", name: "NRI desk", text: "Video walkthroughs, power of attorney guidance and end-to-end handling for buyers living outside India.", icon: "globe" },
  { id: "farmland", name: "Agricultural land", text: "Farmland and orchards checked against the 7/12 and 8A records, with land measurement, title search and help with the mutation entry.", icon: "leaf" },
  { id: "commercial", name: "Commercial advisory", text: "Office, retail and warehouse searches, lease negotiation and investment analysis for businesses.", icon: "building" }
];

KE.leaders = [
  { name: "Founder name", role: "Founder and managing director", bio: "Add a two-line introduction: background, years in real estate and why the firm exists." },
  { name: "Leader name", role: "Head of advisory", bio: "Add a short introduction for the person who leads buying, selling and rentals." },
  { name: "Leader name", role: "Head of projects", bio: "Add a short introduction for the person who oversees design, quality and timelines." },
  { name: "Leader name", role: "Head of commercial", bio: "Add a short introduction for the person who runs leasing and investment advisory." }
];

KE.testimonials = [
  { who: "Homebuyer, Gokul Colony, Akot", text: "They showed us five homes, not fifty, and every one fitted what we had asked for." },
  { who: "Buyer working abroad", text: "I bought without flying in. The video walkthroughs and the document checklist made it straightforward." },
  { who: "Shop owner, Akot", text: "We found a shop near the market yard in two weeks, on lease terms that suited us." },
  { who: "Seller, Kaulkhed, Akola", text: "The price estimate was realistic, and the buyer they brought was serious from the first visit." },
  { who: "Tenant, Akola Road, Akot", text: "The agreement was clear, the deposit terms were fair and move-in day went smoothly." },
  { who: "Plot buyer, Telhara Road, Akot", text: "They checked the layout approval and the title before we paid anything." },
  { who: "Farmland buyer, Akot taluka", text: "They pulled the 7/12 and 8A records and had the land measured before we agreed a price." }
];

KE.jobs = [
  { id: "j1", title: "Property advisor", dept: "Sales", city: "akot", type: "Full time", exp: "1 to 4 years",
    about: "Guide buyers and tenants from first call to handover, plan site visits and keep clients informed at every step.",
    asks: ["Experience in residential sales or customer-facing roles", "Clear communication in Marathi, Hindi and English", "A two-wheeler and a valid licence"] },
  { id: "j2", title: "Commercial leasing manager", dept: "Commercial", city: "akot", type: "Full time", exp: "5 to 8 years",
    about: "Run office and retail mandates, negotiate lease terms and build relationships with occupiers and landlords.",
    asks: ["Track record in shop, office or godown leasing", "Comfort with lease terms and simple rent calculations", "A strong local network in Akot and Akola"] },
  { id: "j3", title: "Site engineer, civil", dept: "Projects", city: "akot", type: "Full time", exp: "2 to 5 years",
    about: "Supervise daily work on site, check quality against drawings and keep the construction schedule on track.",
    asks: ["Degree or diploma in civil engineering", "Experience on residential building sites", "Working knowledge of safety practices"] },
  { id: "j4", title: "Digital marketing executive", dept: "Marketing", city: "akot", type: "Full time", exp: "1 to 3 years",
    about: "Plan campaigns across search and social, manage listings on property portals and report on lead quality.",
    asks: ["Hands-on experience with ad platforms", "Good writing skills", "Interest in real estate"] },
  { id: "j5", title: "Customer relationship executive", dept: "Customer care", city: "akola", type: "Full time", exp: "0 to 2 years",
    about: "Be the main contact for buyers after booking: payments, documentation, updates and handover.",
    asks: ["Patience and good follow-through", "Comfort with spreadsheets and CRM tools", "Marathi, Hindi and English"] },
  { id: "j6", title: "Interior design intern", dept: "Design", city: "akola", type: "Internship, 6 months", exp: "Students",
    about: "Support the design team on show flats, mood boards and client presentations.",
    asks: ["Pursuing a degree in interior design or architecture", "Portfolio of student work", "Skill in SketchUp or similar tools"] }
];

KE.offices = [
  { city: "akot", label: "Head office, Akot", addr: "Sample address, Akola Road, Akot, Akola district 444101", hours: "Mon to Sat, 10 AM to 7 PM" },
  { city: "akola", label: "Akola office", addr: "Sample address, Gorakshan Road, Akola", hours: "Mon to Sat, 10 AM to 7 PM" },
  { city: "amravati", label: "Amravati desk", addr: "Sample address, Camp, Amravati", hours: "Mon to Sat, 10 AM to 6 PM, by appointment" }
];

KE.faqs = [
  ["Do you charge buyers a fee?", "For new projects from our own developments there is no fee for buyers. For resale and rental homes, a service fee applies, and we share it in writing before you visit."],
  ["How do you verify listings?", "An advisor visits every property, checks ownership documents and photographs the home before it goes live on the site."],
  ["Can you help me get a home loan?", "Yes. We work with several partner banks and housing finance companies, compare offers for you and help you prepare the documents."],
  ["What is the difference between carpet area and built-up area?", "Carpet area is the usable floor area inside the walls of your home. Built-up area adds the thickness of walls and spaces like balconies. Under RERA, developers must quote prices on carpet area."],
  ["Can I buy from outside India?", "Yes. Our NRI desk handles video tours, document checks and registration, often through a power of attorney, so you only travel if you want to."],
  ["How long does registration take?", "Once payments and documents are ready, registration at the sub-registrar office usually takes one appointment. We book the slot and accompany you."],
  ["Do you manage rented properties?", "Yes. Our management service covers tenant search, rent collection, repairs and periodic inspections with photo reports."],
  ["Can anyone buy agricultural land in Maharashtra?", "Generally only an agriculturist can buy farmland in Maharashtra, unless the Collector gives permission or the land is converted for non-agricultural use. NRIs and OCI cardholders can't buy agricultural land. Our agricultural land guide explains the basics, and a lawyer should confirm your case."],
  ["Can I schedule a visit on a Sunday?", "Most sites are open for visits on Sundays by appointment. Pick a date and time on any listing and an advisor will confirm."]
];

KE.articles = [
  { slug: "agricultural-land-guide", cat: "Land", title: "Buying agricultural land in Maharashtra: the basics", date: "2026-12-28", mins: 8,
    lead: "Farmland follows different rules from homes and plots. Here is what to check before you buy land around Akot or anywhere in Maharashtra.",
    body: [
      ["Who can buy", "Under the Maharashtra Tenancy and Agricultural Lands Act, 1948, agricultural land can generally be sold only to an agriculturist, a person who cultivates land personally. In practice, buyers are usually asked to show a 7/12 extract with land already in their name. A non-agriculturist needs the Collector's permission, or the land must first be converted for non-agricultural use. NRIs and OCI cardholders can't buy agricultural land under India's foreign exchange rules, though they can inherit it."],
      ["The 7/12 extract", "The 7/12 extract, also called satbara utara, is the main record of rights for a piece of land. It shows the survey number, the area, the owner's name, any loans or other rights recorded against the land, and the crops grown. Check that the seller's name, the survey number and the area match the sale papers exactly. You can view it online on the Mahabhumi portal of the state's land records department."],
      ["The 8A extract and mutation entries", "The 8A extract lists all the land a person holds in that village and the land revenue due. Mutation entries, recorded on form 6 and often called ferfar, show how ownership changed over the years: sales, inheritance and partitions. Read the mutation history going back at least 30 years, and make sure every heir of a past owner has signed or been accounted for."],
      ["Measurement and boundaries", "Ask for the land to be measured by the land records office or a licensed surveyor, and compare it with the area on the 7/12 extract and the village map. Check that the approach road is a recorded right of way and not just a path across someone else's field."],
      ["Water, power and crops", "Note the water source: an open well, a borewell, canal water or drip lines. See whether the farm power connection is in the seller's name and up to date. Look at what has grown on the land in recent seasons, which the 7/12 extract also records."],
      ["Converting to non-agricultural use", "To build homes, shops or a factory, the land must be approved for non-agricultural use under the Maharashtra Land Revenue Code, 1966. That means NA permission from the Collector, or deemed NA where the area's development plan already allows that use. Conversion has its own charges and conditions, so check them before you pay a premium for future use."],
      ["Small pieces of land", "Rules on the minimum size of farm holdings, known as the fragmentation law, have limited the sale of very small pieces of agricultural land. These rules have been changed in recent years, so check the current position for the taluka with a lawyer before you buy a small piece."],
      ["Registration and after", "The sale deed is stamped and registered at the sub-registrar's office. After registration, apply to the talathi for the mutation entry so that your name appears on the 7/12 extract. Keep copies of every record and receipt."],
      ["A word of caution", "This is general information, not legal advice. Land laws and procedures change, and each piece of land has its own history. Always verify the records and your eligibility with a lawyer and the local revenue office, the talathi or tehsil office, before you pay any advance."]
    ] },
  { slug: "first-home-checklist", cat: "Buying", title: "A first-time buyer's checklist, from budget to keys", date: "2026-12-18", mins: 7,
    lead: "Buying your first home is easier when you take it one stage at a time. This checklist walks through each one.",
    body: [
      ["Set a budget you can live with", "Start with your monthly take-home pay and existing loan payments. Many lenders like total EMIs to stay within about half of your income, but a lower share leaves room for school fees, savings and surprises. Remember the costs on top of the price: stamp duty, registration, GST on under-construction homes, society charges and moving costs."],
      ["Get your loan eligibility early", "Ask two or three lenders for an in-principle approval before you visit homes. It tells you what you can borrow and makes sellers take your offer seriously."],
      ["Shortlist by commute, not only price", "Map your daily journeys to work and school. A slightly costlier home that saves an hour a day is often the better buy."],
      ["Check the paperwork", "For new projects, look up the project on your state's RERA website and compare the approved plans and timelines with the brochure. For resale homes, ask for the title chain, the latest property tax receipt, the society's no-objection certificate and the occupancy certificate."],
      ["Visit at different times", "See the home on a weekday evening and a weekend morning. Notice traffic, noise, water supply and how much light the rooms get."],
      ["Negotiate and put it in writing", "Agree the price, payment schedule, parking and what fixtures stay. Make sure everything you agreed appears in the agreement for sale."],
      ["Registration and handover", "Pay stamp duty, register the sale deed at the sub-registrar office, then inspect the home before you take the keys. Note any snags in writing."]
    ] },
  { slug: "rera-explained", cat: "Guides", title: "RERA explained in plain words", date: "2026-12-10", mins: 6,
    lead: "The Real Estate (Regulation and Development) Act, 2016 gave homebuyers new protections. Here is what it means for you.",
    body: [
      ["What RERA is", "RERA is a central law that each state puts into practice through its own regulatory authority. Most residential projects above a minimum size must be registered with the state authority before they are advertised or sold."],
      ["Carpet area pricing", "Developers have to sell on carpet area, the usable area inside the walls. This makes it easier to compare prices between projects."],
      ["Money kept for the project", "Developers must keep a large share of buyers' payments in a separate account for that project, so the money goes into building your home."],
      ["Timelines and delays", "The registered completion date is a commitment. If the developer delays, buyers can claim interest or, in some cases, a refund under the state's rules."],
      ["Defects after handover", "For structural defects reported within five years of possession, the developer is generally required to fix them at no cost."],
      ["How to check a project", "Search your state's RERA website for the project's registration number. You can see approvals, the planned completion date and quarterly progress updates."]
    ] },
  { slug: "home-loan-tips", cat: "Finance", title: "Seven ways to pay less on your home loan", date: "2026-12-02", mins: 5,
    lead: "Small choices at the start of a home loan can save a lot of interest over twenty years.",
    body: [
      ["Keep your credit score healthy", "Pay cards and EMIs on time for a few months before you apply. A strong score can get you a better rate."],
      ["Make a larger down payment", "Every extra rupee you pay upfront is a rupee you don't pay interest on."],
      ["Compare more than the rate", "Look at processing fees, prepayment terms and how often the rate is reset."],
      ["Choose the shortest tenure you can afford", "A shorter loan has a higher EMI but much lower total interest. Try our EMI calculator to see the difference."],
      ["Prepay when you can", "Use bonuses or savings to prepay part of the principal, especially in the early years when most of each EMI goes to interest."],
      ["Review your rate every year", "If market rates fall, ask your lender to move you to a lower rate or consider a balance transfer."],
      ["Claim the tax benefits you're entitled to", "Interest and principal repayments may qualify for deductions under the income tax rules that apply to you. Check with a tax adviser."]
    ] },
  { slug: "carpet-vs-built-up", cat: "Guides", title: "Carpet, built-up and super built-up area", date: "2026-11-24", mins: 4,
    lead: "Three numbers can describe the same home. Knowing the difference helps you compare fairly.",
    body: [
      ["Carpet area", "The net usable floor area inside the walls of your home. Under RERA this is the figure developers must use for pricing."],
      ["Built-up area", "Carpet area plus the area of internal and external walls, and often balconies. It is usually around 10 to 15 percent more than carpet area."],
      ["Super built-up area", "Built-up area plus your share of common spaces such as lobbies, lifts, stairs and the clubhouse. Older listings often quote this number, which can make a home look bigger than it feels."],
      ["How to compare", "Always ask for the carpet area and work out the price per square foot on that figure. Our compare tool does this for you."]
    ] },
  { slug: "nri-buying-guide", cat: "NRI", title: "Buying property in India from abroad", date: "2026-11-15", mins: 6,
    lead: "Non-resident Indians can buy homes in India with a few extra steps. Here is how the process usually works.",
    body: [
      ["What you can buy", "NRIs and OCI cardholders can generally buy residential and commercial property. Agricultural land, plantations and farmhouses have restrictions, so check before you commit."],
      ["How payments work", "Payments are usually made through NRE or NRO accounts or through normal banking channels. Keep records of every transfer for future repatriation."],
      ["Power of attorney", "If you can't travel for registration, you can appoint a trusted person through a power of attorney, attested at an Indian embassy or consulate."],
      ["Home loans for NRIs", "Many Indian banks offer home loans to NRIs, with documents such as your work contract, overseas bank statements and passport."],
      ["Taxes when you rent or sell", "Rental income and capital gains are taxable in India, and tax may be deducted at source. A tax adviser can help you plan."]
    ] },
  { slug: "office-leasing-basics", cat: "Commercial", title: "Leasing your first office: what to agree", date: "2026-11-06", mins: 5,
    lead: "A clear lease protects your business. These are the terms worth negotiating before you sign.",
    body: [
      ["Area and efficiency", "Ask for the carpet area and the loading on chargeable area. A building with better efficiency gives you more usable space for the same rent."],
      ["Rent, escalation and lock-in", "Agree the starting rent, the yearly increase and how long you're committed. A shorter lock-in gives you flexibility if the team grows or shrinks."],
      ["Security deposit and fit-out", "Deposits are often several months of rent. Ask for a rent-free fit-out period while you build out the space."],
      ["Maintenance and power", "Understand what the maintenance charge covers and how power backup and air conditioning outside office hours are billed."],
      ["Exit and renewal", "Make sure renewal terms and notice periods are written down, so you know your options at the end of the lease."]
    ] }
];
