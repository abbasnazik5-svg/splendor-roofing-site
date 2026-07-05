import { Home, Hammer, Cloud, Wrench, ShieldCheck, Star, Award, Clock } from "lucide-react";
import { ServiceDetail, ProjectItem, ReviewItem } from "./types";

export const heroDay = "https://lh3.googleusercontent.com/d/1M00wSgZ5FWPZh-fqaIzu1gKyKwqBdZRT";
export const heroNight = "https://lh3.googleusercontent.com/d/1REIDxQ7fGzEk2_GFLJUDHKXamSxhq4qz";

export const navItems = ["Services", "Projects", "Process", "Reviews", "Contact"];

export const services = [
  { icon: Home, label: "Roofing", id: "roofing" },
  { icon: Hammer, label: "Chimney", id: "chimney" },
  { icon: Cloud, label: "Gutters", id: "gutters" },
  { icon: Wrench, label: "Siding", id: "siding" },
  { icon: ShieldCheck, label: "Repairs", id: "repairs" },
];

export const marqueeItems = [
  "GAF Master Elite®",
  "BBB A+ Accredited",
  "Owens Corning Preferred",
  "36-Year Warranty",
  "Licensed · Bonded · Insured",
  "5.0 ★ on Google",
];

export const serviceDetails: ServiceDetail[] = [
  {
    id: "roofing",
    title: "Premium Roofing Installations",
    tagline: "Uncompromising storm-proof shielding, engineered with New Jersey's finest craftsmanship.",
    icon: Home,
    description: "Splendor's flagship roofing service brings GAF Master Elite® certified engineering to your home. We install architectural shingle, standing-seam metal, and natural cedar shake roofs that are laboratory-tested to withstand hurricane-force winds up to 130mph. Our meticulous 6-layer defense system guarantees total structural protection and thermal efficiency.",
    features: [
      "GAF Timberline HDZ® Lifetime Shingles",
      "Pro-Start® starter shingle alignment",
      "Leak Barrier WeatherWatch® in valleys & ice dams",
      "Cobra® ridge exhaust ventilation systems",
      "Deck Armor™ breathable underlayment",
      "Custom metal chimney & wall flashing"
    ],
    materials: [
      { name: "Architectural Asphalt Shingles", desc: "Most popular, GAF certified, multi-dimensional wood shake appearance with maximum impact resistance.", lifespan: "30-50 Years", cost: "$" },
      { name: "Standing Seam Metal Roofing", desc: "Ultra-durable, premium industrial-grade steel panels, perfect for modern architecture and heavy snow loading.", lifespan: "50-75 Years", cost: "$$$" },
      { name: "Hand-Split Cedar Shakes", desc: "Stunning historical aesthetic, naturally decay-resistant, premium treated wood for unparalleled elegance.", lifespan: "40-50 Years", cost: "$$$$" }
    ],
    faqs: [
      { q: "How long does a full roof replacement take?", a: "Most residential roof replacements take 1 to 2 days of physical labor, depending on the complexity and slope. We work efficiently to minimize disruption and clean your property thoroughly using magnetic nail sweeps." },
      { q: "What is your GAF Master Elite certification?", a: "Only 2% of roofing contractors nationwide achieve GAF Master Elite status. This allows us to offer GAF's Golden Pledge® warranty, providing 50 years of non-prorated material protection and 25 years of workmanship warranty backed by GAF." },
      { q: "Do you offer financing for roof replacements?", a: "Yes, we offer low-interest financing plans, including 0% interest for 12 months for qualified homeowners, allowing you to secure your home without immediate financial strain." }
    ]
  },
  {
    id: "chimney",
    title: "Chimney Craftsmanship & Masonry",
    tagline: "Total restoration, tuckpointing, and weatherproofing for historic New Jersey chimneys.",
    icon: Hammer,
    description: "Your chimney is the most exposed mason structure on your home, taking the brunt of severe freeze-thaw cycles. Our certified masons specialize in brick repointing, historic lime-mortar matching, custom lead counter-flashing, damper replacements, and poured concrete crowns. We prevent dangerous flue gas leaks and structural erosion before they compromise your interior.",
    features: [
      "Deep-cut brick tuckpointing with weather-proof mortar",
      "Poured reinforced-concrete crowns with drip edges",
      "Custom hand-bent copper and lead flashing kits",
      "Stainless steel flue caps and draft dampers",
      "Professional firebox structural masonry rebuilds",
      "Siloxane water-repellent protective coatings"
    ],
    materials: [
      { name: "Glen-Gery Historic Brick", desc: "New Jersey sourced masonry, matching classic colonial and contemporary structures.", lifespan: "100+ Years", cost: "$$" },
      { name: "Stainless Steel Chimney Flues", desc: "UL-listed liners preventing heat transfer and moisture degradation inside older masonry.", lifespan: "Lifetime", cost: "$$" },
      { name: "Heavy-Duty Cast Iron Dampers", desc: "Precision sealed dampers to block freezing drafts and conserve up to 15% of heating costs.", lifespan: "30 Years", cost: "$" }
    ],
    faqs: [
      { q: "Why is water leaking near my chimney fireplace?", a: "90% of chimney leaks are caused by rusted steel flashing or cracked masonry crowns. We inspect the lead counter-flashing around the roof joint and seal mortar voids to permanently stop water intrusion." },
      { q: "What is tuckpointing?", a: "Tuckpointing is the process of routing out cracked, deteriorated mortar joints to a depth of 1/2 inch and replacing them with premium fresh mortar to restore structural strength and stop water penetration." }
    ]
  },
  {
    id: "gutters",
    title: "Seamless High-Capacity Gutters",
    tagline: "Custom-extruded drainage solutions designed to divert torrential storm waters.",
    icon: Cloud,
    description: "Poor water drainage is the single largest cause of New Jersey basement flooding, mold, and foundation settling. Splendor custom-rolls 5-inch and 6-inch seamless gutters on-site from heavy-gauge aluminum or premium architectural copper. Engineered with precision pitch-slopes, our gutters handle 40% more storm runoff than pre-fabricated home-center products.",
    features: [
      "Custom-extruded seamless aluminum (.032 gauge)",
      "High-capacity 3x4-inch oversized downspouts",
      "Splendor Shield® stainless steel micro-mesh leaf filters",
      "Heavy-duty internal hanger brackets (secured every 18 inches)",
      "Premium hand-soldered architectural copper systems",
      "Sub-surface drainage and splash-block installations"
    ],
    materials: [
      { name: "Baked-On Enamel Aluminum", desc: "Rust-free aluminum available in 28 designer colors to complement any trim or siding theme.", lifespan: "25-30 Years", cost: "$" },
      { name: "Solid Architectural Copper", desc: "Stunning high-end look that matures into a gorgeous, classic verdigris patina over the years.", lifespan: "75+ Years", cost: "$$$$" },
      { name: "Stainless Steel Shield Filters", desc: "No-clog design filtering out pine needles, pollen, and leaves while maintaining water velocity.", lifespan: "30 Years", cost: "$" }
    ],
    faqs: [
      { q: "Do leaf guards actually work?", a: "Our Splendor Shield® micro-mesh guards are constructed from surgical-grade stainless steel that blocks even the smallest organic matter while handling up to 10 inches of rain per hour. They are backed by a lifetime clog-free guarantee." },
      { q: "Should I choose 5-inch or 6-inch gutters?", a: "We recommend 6-inch gutters for steep roofs or homes with deep slate, as the larger capacity prevents water from overshooting the trough during heavy downpours." }
    ]
  },
  {
    id: "siding",
    title: "Elite Siding & Insulation",
    tagline: "Weather-resistant siding wraps combining thermal barrier technology with stunning visual appeal.",
    icon: Wrench,
    description: "Siding is more than just a decorative cladding — it's your home's thermal barrier against freezing Atlantic winters and humid summers. We install James Hardie® fiber cement siding and premium insulated vinyl siding, wrapped entirely in Tyvek® HomeWrap with taped joints. Our high-performance systems slash utility costs and provide a maintenance-free finish.",
    features: [
      "James Hardie® Fiber Cement Plank Siding",
      "Insulated vinyl siding with built-in EPS foam core",
      "Tyvek® HomeWrap weather-resistant barriers",
      "Heavy-duty color-matched trim and aluminum soffit wraps",
      "Impact-resistant, non-combustible material grades",
      "Professional structural panel leveling & laser-alignment"
    ],
    materials: [
      { name: "HardiePlank® Fiber Cement", desc: "James Hardie wood-grain texture, fire-safe, pest-resistant, baked-on color technology.", lifespan: "50 Years", cost: "$$$" },
      { name: "Insulated Vinyl Cladding", desc: "Contoured EPS foam-backed panels, yielding a high R-value insulation factor and excellent dent defense.", lifespan: "30-40 Years", cost: "$" },
      { name: "Premium Cedar Lap Siding", desc: "Classic New Jersey coast cedar look, naturally insulating, treated with UV-blocking stains.", lifespan: "40+ Years", cost: "$$$$" }
    ],
    faqs: [
      { q: "Is fiber cement siding worth the extra cost over vinyl?", a: "Yes, James Hardie fiber cement does not warp, rot, or burn. It adds immense resale value to your home and retains its custom paint finish up to 15 years without peeling or cracking." },
      { q: "Does new siding help with winter heating bills?", a: "Absolutely. Our siding installations include high-efficiency R-value fan-fold insulation boards underneath, which close thermal bridges and seal cold drafts." }
    ]
  },
  {
    id: "repairs",
    title: "Emergency Leak Detection & Repair",
    tagline: "Fast-acting 24/7 storm damage restoration and detailed thermal leak tracing.",
    icon: ShieldCheck,
    description: "When New Jersey storms strike, an active roof leak can destroy drywall, electrical lines, and personal property in minutes. Splendor's rapid-response emergency crews use advanced FLIR thermal imaging to locate the exact path of moisture, patching structural punctures, blown shingles, or compromised flashing immediately. We provide comprehensive photo-documented insurance claims reports.",
    features: [
      "FLIR infrared thermal camera moisture analysis",
      "Immediate temporary protective tarping within 2 hours",
      "Structural rafter reinforcements and wood rot repair",
      "Wind-blown architectural shingle replacements",
      "Skylight re-flashing and dome glass reseals",
      "Detailed insurance claim documentation and coordination"
    ],
    materials: [
      { name: "FLIR Thermal Infrared Scan", desc: "Non-destructive diagnostics that scan behind insulation to find leaks before mold spreads.", lifespan: "N/A", cost: "$" },
      { name: "Heavy-Gauge UV Tarps", desc: "Industrial dual-layer cross-laminated tarps that can withstand severe storm winds for up to 6 months.", lifespan: "N/A", cost: "$" },
      { name: "Zinc-Coated Ring Nails", desc: "Maximum holding power fasteners, preventing wind uplift under hurricane-velocity gusts.", lifespan: "30+ Years", cost: "$" }
    ],
    faqs: [
      { q: "How quickly can you respond to an active roof leak?", a: "We operate a 24/7 emergency hotline. For active storm leaks, our team will be dispatched and on-site within 2 hours to deploy temporary tarp protection and stop damage immediately." },
      { q: "Do you work with homeowners insurance companies?", a: "Yes, we work directly with all major insurance adjusters. We provide high-resolution drone photo evidence, moisture level readings, and itemized line-by-line estimates to simplify your claim approval." }
    ]
  }
];

export const projectsList: ProjectItem[] = [
  {
    id: "proj1",
    title: "Cedar Crest Estate Restoration",
    category: "roofing",
    location: "Montclair, NJ",
    duration: "3 Days",
    materials: "GAF Timberline HDZ® Charcoal Shingles",
    warranty: "50-Year Golden Pledge®",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
    description: "Full strip down of a weathered, leaking 30-year-old asphalt roof on a classic Montclair estate. Replaced 14 sheets of rotted plywood deck, installed GAF WeatherWatch ice barrier, and completed architectural shingle layout with copper valley details."
  },
  {
    id: "proj2",
    title: "Victorian Chimney Rebuild & Cap",
    category: "chimney",
    location: "Ridgewood, NJ",
    duration: "4 Days",
    materials: "Glen-Gery Brick & Poured Concrete Crown",
    warranty: "25-Year Masonry Guarantee",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1534001569309-0b522deacfd0?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=600",
    description: "Complete dismantle and rebuild of a crumbling brick chimney from the roofline up. Matched historic lime-mortar color, routed and tuckpointed remaining bricks, poured a reinforced concrete weather crown, and installed custom copper counter-flashing."
  },
  {
    id: "proj3",
    title: "Oversized Seamless Gutter Drainage",
    category: "gutters",
    location: "Princeton, NJ",
    duration: "1 Day",
    materials: "6-inch Seamless Copper Gutters & Guards",
    warranty: "Lifetime Clog-Free Warranty",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    description: "Replaced sagging 5-inch gutters with custom-extruded 6-inch architectural copper gutters. Installed our micro-mesh Splendor Shield gutter guards and routed downspouts into sub-surface pop-up drainage outlets to protect foundation masonry."
  },
  {
    id: "proj4",
    title: "Modern HardiePlank Siding Upgrade",
    category: "siding",
    location: "Hoboken, NJ",
    duration: "6 Days",
    materials: "James Hardie® Iron Gray Lap Siding",
    warranty: "30-Year Non-Prorated Warranty",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600",
    description: "Stripped damaged cedar siding on a waterfront townhouse. Installed a custom EPS-insulated fanboard layer and high-performance James Hardie fiber cement siding in Iron Gray with crisp white composite trim."
  },
  {
    id: "proj5",
    title: "High-Pitch Slate-Shingle Roof Repair",
    category: "repairs",
    location: "Paramus, NJ",
    duration: "1 Day",
    materials: "Premium Vermont Slate & Copper Flashings",
    warranty: "15-Year Repair Guarantee",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
    description: "Located and fixed a severe active leak near a high-pitched roof's valley joints using advanced FLIR thermal imagery. Replaced split Vermont slate tiles, custom soldered new copper valleys, and re-seated compromised GAF Deck Armor."
  },
  {
    id: "proj6",
    title: "Lakefront Standing Seam Project",
    category: "roofing",
    location: "Franklin Lakes, NJ",
    duration: "4 Days",
    materials: "24-Gauge Matte Black Steel Seams",
    warranty: "Lifetime Structural Warranty",
    rating: 5,
    imageBefore: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&q=80&w=600",
    imageAfter: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600",
    description: "Fitted a luxury lakefront modern home with premium standing seam metal roofing. Features double-lock mechanical seams, integrated snow guards, custom flat roof TPO membranes on patio decks, and full ventilation baffles."
  }
];

export const reviewsList: ReviewItem[] = [
  {
    id: "rev1",
    name: "James L.",
    location: "Montclair, NJ",
    rating: 5,
    date: "June 24, 2026",
    text: "Splendor completely changed the game for us. They were clean, extremely professional, and finished our entire 3,000 sq ft roof in just two days. The architectural shingles look gorgeous, and they used magnetic rollers to pick up every single nail before leaving. Highly recommend!",
    service: "Roofing Installation",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "rev2",
    name: "Emily B.",
    location: "Ridgewood, NJ",
    rating: 5,
    date: "May 18, 2026",
    text: "Our historic chimney was crumbling and we were terrified of leaks. Splendor's masonry team restored it to absolute perfection, matching the original Victorian mortar perfectly. The stainless cap they installed blocked our winter drafts instantly.",
    service: "Chimney Masonry",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "rev3",
    name: "Michael R.",
    location: "Princeton, NJ",
    rating: 5,
    date: "April 11, 2026",
    text: "The storm-response crew saved our ceiling! We had an active leak pouring through a high valley. Within 90 minutes of calling, they tarped the roof and returned the next morning with thermal scanners to complete a permanent, seamless copper-valley repair.",
    service: "Emergency Repair",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "rev4",
    name: "Courtney H.",
    location: "Hoboken, NJ",
    rating: 5,
    date: "March 29, 2026",
    text: "Our siding was dated and rotting. Splendor's fiber-cement HardiePlank installation in Iron Gray completely revitalized our townhouse. Not only does it look high-end, but our heating bills dropped 15% immediately due to the EPS foam wrap.",
    service: "Fiber Cement Siding",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120"
  },
  {
    id: "rev5",
    name: "Robert B.",
    location: "Franklin Lakes, NJ",
    rating: 5,
    date: "June 02, 2026",
    text: "Top-tier custom metalwork! The standing seam metal roof they crafted for our cabin is flawless. These guys are true specialists who care deeply about absolute water-tightness and architectural aesthetics. Worth every penny.",
    service: "Metal Roofing",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120"
  }
];

export const processSteps = [
  {
    number: "01",
    title: "Share Your Vision",
    subtitle: "Drone Scan & Inspection",
    desc: "We deploy advanced 3D drone mapping to analyze every square inch of your roof. No guesswork — you get physical infrared logs showing exactly what needs work.",
    tag: "Consultation"
  },
  {
    number: "02",
    title: "We Design It",
    subtitle: "Custom Material Matching",
    desc: "Choose from architectural shingles, copper seams, or premium Hardie lap siding. We compile a 100% itemized proposal showing every board, nail, and warranty tier.",
    tag: "Proposal"
  },
  {
    number: "03",
    title: "Ready to Launch",
    subtitle: "Master Craftsman Build",
    desc: "Our certified GAF Master Elite® crews execute your build. We back every project with an industry-leading 36-year warranty certificate of total protection.",
    tag: "Installation"
  }
];
