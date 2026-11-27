const PRODUCTS = [
  {
    id: "vulcan-rack",
    sku: "IC-PR-3000",
    name: "IRONCORE Vulcan Commercial Power Rack 3.0",
    category: "racks",
    categoryLabel: "Racks & Cages",
    price: 84999,
    originalPrice: 105000,
    discountPercent: 19,
    rating: 4.9,
    reviewsCount: 128,
    badge: "FLAGSHIP MONOLITH",
    steelCaliber: "11-Gauge Structural Steel",
    shortDesc: "Fabricated with laser-cut 11-gauge steel, 1-inch Westside hole spacing, and reinforced UHMW J-cups. Accommodates high-impact drops with zero flex.",
    description: "The IRONCORE Vulcan Commercial Power Rack 3.0 is our flagship strength monolith. Engineered from robotic-welded 3x3-inch 11-gauge structural steel tubing, it withstands over 1,200kg of dynamic drop force. Equipped with Westside 1-inch laser-cut numbered hole spacing, reinforced sandwich J-cups with virgin UHMW plastic liners, multi-grip pull-up bar, and structural gusset footplates for floor anchoring.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtVMyXHMS0I1edgMGpoFRTCoB_sjkTlN4TEzbAnXwOwUNOtAl_k8tcaE6hy6xea6kkRf6ETpk0zxNMvk1UsVwklaG-beGBFxAg2VbNYWiknHhviIu2JyKCfxfU-pczJOeSPHmAX1nHNOVLq-XxVBSe4XoQzpufI6cwqNQn1KU6olwc0Tao2OT0btV8BZ77_6xAUk7lylbosuN69VG6TAHTNNNia8ec0PXvsgbK7B4",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv8h3LwJ1UhA-iY7IrB-GRSX8pNQB_rf2rZwLiDWXkOSEDMO6ERT9erZXjIhNK56-VlAHL_nFl3o6cAJgFVgTudluB8VF6eLIWvwUsJB_cu-v6S8LyCLngJ1TegFXGzTlRIZqI3gVo2KVbKiz9AKiWPWQ7tkI7Q7w7oMziOeaSMe1zavbRIPespKG5VXZXYnaBRrLIbNAsmXM6gZgOg5WT2GAdWBN8hurSV0Oceso",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVthCAMT40_E0p6QC92Z_zIy1kcdYZEQN1l1vFv4CVFPdME3UPJTsmJyx0RSASTBnraVrTyzS2Klu9TvknGwvT1hxkI1L_1OVc0dSpKeXltHlhC0JBA_PzZQfCW4QmTrJlSv1XzACrE-1byCW_7NfNaGyGOm7MrJm4rI1QgnhtF7EmOxImYr78_NiTMBUSyvP_Zob-qtlVXq5H354KnzP2nODP1Ce9lDuZddpfLRE",
      "https://lh3.googleusercontent.com/aida/ALJJyrCO2O9-NoffX-NzMKxPSxaUFVNo61RUPq7vWiEdYa995AQaQAZg7yYgAq8t-RidG9TrrEChshLI81sxzfwVIHLOjYsiz0DOlLm_9kJS3C_cSAVybp91EjoJ3T25xZtscXSvtGM_NvJVANMoWzejux2WFUrmbm2v6ImYEXpEpArQRVCmxjS0pBV2JbMYhMkk_0c2JPUNnpCOJ35Goh0K4FXAbwfqnX6AXQffRbBP2hQ1"
    ],
    finishes: [
      { name: "Matte Onyx Black", color: "#141619" },
      { name: "Desert Sand Military", color: "#8a7356" },
      { name: "Industrial Gunmetal", color: "#3a4149" }
    ],
    availableAddons: [
      { id: "monolift", name: "Heavy Drop Monolift Attachment Pair", price: 14500 },
      { id: "spotter-arms", name: "Internal Safety Spotter Straps (1,500kg)", price: 8500 },
      { id: "dip-station", name: "Matte Black Y-Dip Commercial Horn", price: 5999 },
      { id: "landmine", name: "Multi-Directional Ball Bearing Landmine Sleeve", price: 3999 }
    ],
    specs: {
      "Steel Caliber": "11-Gauge Structural Tubing (3x3 inch / 75x75mm)",
      "Footprint Dimensions": "142cm (W) x 150cm (D) x 235cm (H)",
      "Max Tested Load": "1,200 KG Static / 650 KG Dynamic Drop",
      "Hole Spacing": "Westside 1-inch in bench zone, 2-inch in squat zone",
      "Total Net Weight": "194 KG Monolithic Base",
      "Structural Warranty": "10-Year Direct Factory Frame Guarantee"
    },
    series: "Vulcan Series"
  },
  {
    id: "smith-machine",
    sku: "IC-SM-5000",
    name: "IRONCORE Apex 3D Commercial Smith & Cable System",
    category: "machines",
    categoryLabel: "Strength Machines",
    price: 145000,
    originalPrice: 185000,
    discountPercent: 21,
    rating: 4.8,
    reviewsCount: 94,
    badge: "BESTSELLER",
    steelCaliber: "11-Gauge Linear Bearings",
    shortDesc: "Commercial counterbalanced linear bearing Smith carriage paired with dual 100kg weight stacks and 2:1 cable ratio.",
    description: "The Apex Commercial 3D Smith & Dual Cable Machine merges precision guided barbell dynamics with full cable versatility. Engineered with case-hardened linear guide rods and Japanese sealed ball bearings for frictionless movement.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv8h3LwJ1UhA-iY7IrB-GRSX8pNQB_rf2rZwLiDWXkOSEDMO6ERT9erZXjIhNK56-VlAHL_nFl3o6cAJgFVgTudluB8VF6eLIWvwUsJB_cu-v6S8LyCLngJ1TegFXGzTlRIZqI3gVo2KVbKiz9AKiWPWQ7tkI7Q7w7oMziOeaSMe1zavbRIPespKG5VXZXYnaBRrLIbNAsmXM6gZgOg5WT2GAdWBN8hurSV0Oceso",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtVMyXHMS0I1edgMGpoFRTCoB_sjkTlN4TEzbAnXwOwUNOtAl_k8tcaE6hy6xea6kkRf6ETpk0zxNMvk1UsVwklaG-beGBFxAg2VbNYWiknHhviIu2JyKCfxfU-pczJOeSPHmAX1nHNOVLq-XxVBSe4XoQzpufI6cwqNQn1KU6olwc0Tao2OT0btV8BZ77_6xAUk7lylbosuN69VG6TAHTNNNia8ec0PXvsgbK7B4"
    ],
    finishes: [
      { name: "Matte Onyx Black", color: "#141619" },
      { name: "Industrial Gunmetal", color: "#3a4149" }
    ],
    availableAddons: [
      { id: "cable-handles", name: "Aircraft Aluminum Ergonomic Grip Set", price: 4500 },
      { id: "leg-roller", name: "Thigh Hold-Down Roller For Lat Pulldowns", price: 6200 }
    ],
    specs: {
      "Weight Stacks": "2x 100 KG Precision Machined Solid Steel",
      "Cable Ratio": "2:1 Mechanical Advantage (Aviation Spec Cables)",
      "Counterbalance": "Integrated Zero-Starting-Weight Cam",
      "Footprint": "210cm (W) x 165cm (D) x 228cm (H)",
      "Net Weight": "340 KG"
    },
    series: "Apex Commercial"
  },
  {
    id: "olympic-bar",
    sku: "IC-OB-20KG",
    name: "IRONCORE Monolith Cerakote Olympic Barbell 20KG",
    category: "weights",
    categoryLabel: "Free Weights & Plates",
    price: 18500,
    originalPrice: 24000,
    discountPercent: 23,
    rating: 5.0,
    reviewsCount: 215,
    badge: "CALIBRATED IWF",
    steelCaliber: "215,000 PSI Tensile Steel",
    shortDesc: "Aggressive volcano knurling, 8 needle bearings, 215k PSI alloy steel with scratch-resistant matte Cerakote shaft.",
    description: "Machined from military-grade alloy spring steel, this 20kg bar features 8 heavy-duty needle bearings that spin effortlessly during Olympic snatches and clean & jerks. Tested to maintain zero bend under 1,500 lbs.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVthCAMT40_E0p6QC92Z_zIy1kcdYZEQN1l1vFv4CVFPdME3UPJTsmJyx0RSASTBnraVrTyzS2Klu9TvknGwvT1hxkI1L_1OVc0dSpKeXltHlhC0JBA_PzZQfCW4QmTrJlSv1XzACrE-1byCW_7NfNaGyGOm7MrJm4rI1QgnhtF7EmOxImYr78_NiTMBUSyvP_Zob-qtlVXq5H354KnzP2nODP1Ce9lDuZddpfLRE"
    ],
    finishes: [
      { name: "Matte Black Cerakote", color: "#141619" },
      { name: "Kinetic Orange Cerakote", color: "#ff5500" }
    ],
    availableAddons: [
      { id: "spring-collars", name: "Quick-Lock Billet Aluminum Collars Pair", price: 2200 }
    ],
    specs: {
      "Bar Weight": "20.00 KG (±10g Tolerance)",
      "Tensile Strength": "215,000 PSI",
      "Shaft Diameter": "28mm (Olympic Spec)",
      "Rotation": "8 Needle Bearings + Oil-Impregnated Bushings"
    },
    series: "IRONCORE Pro"
  },
  {
    id: "calibrated-plates",
    sku: "IC-CP-150KG",
    name: "ASTM-A48 Calibrated Cast Iron Plates 150KG Bundle",
    category: "weights",
    categoryLabel: "Free Weights & Plates",
    price: 34999,
    originalPrice: 42000,
    discountPercent: 17,
    rating: 4.9,
    reviewsCount: 88,
    badge: "COMPETITION SPEC",
    steelCaliber: "ASTM-A48 Cast Iron",
    shortDesc: "Ultra-thin profile plates calibrated within ±10 grams. Allows loading over 600kg on standard sleeve length.",
    description: "Cast from high-density ASTM-A48 Grade grey iron with precision CNC calibrated plugs on the back side. Color-coded per International Powerlifting Federation standards with electro-statically applied polyurethane powder coat.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv8h3LwJ1UhA-iY7IrB-GRSX8pNQB_rf2rZwLiDWXkOSEDMO6ERT9erZXjIhNK56-VlAHL_nFl3o6cAJgFVgTudluB8VF6eLIWvwUsJB_cu-v6S8LyCLngJ1TegFXGzTlRIZqI3gVo2KVbKiz9AKiWPWQ7tkI7Q7w7oMziOeaSMe1zavbRIPespKG5VXZXYnaBRrLIbNAsmXM6gZgOg5WT2GAdWBN8hurSV0Oceso"
    ],
    finishes: [
      { name: "Competition Standard Colors", color: "#ff5500" },
      { name: "Industrial All-Black", color: "#141619" }
    ],
    availableAddons: [
      { id: "plate-tree", name: "Heavy Duty Triangular Plate Tree with Wheels", price: 7999 }
    ],
    specs: {
      "Bundle Configuration": "2x25kg, 2x20kg, 2x15kg, 2x10kg, 2x5kg",
      "Tolerance": "±10 Grams Individual Calibration",
      "Hole Diameter": "50.4mm (Precision Bored Stainless Center)"
    },
    series: "IRONCORE Pro"
  },
  {
    id: "fid-bench",
    sku: "IC-FB-500",
    name: "IRONCORE Heavy-Duty Commercial Adjustable FID Bench",
    category: "benches",
    categoryLabel: "FID Benches",
    price: 28500,
    originalPrice: 35000,
    discountPercent: 18,
    rating: 4.9,
    reviewsCount: 167,
    badge: "500KG RATED",
    steelCaliber: "11-Gauge Structural Tubing",
    shortDesc: "Zero-gap 11-gauge steel frame supporting Flat, Incline, and Decline angles with laser-etched stainless steel adjustment arc.",
    description: "Built to withstand the most demanding heavy dumbbell presses. Features high-density closed-cell antimicrobial foam wrapped in textured grippy vinyl, transport wheels, and knurled front pull handle.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtVMyXHMS0I1edgMGpoFRTCoB_sjkTlN4TEzbAnXwOwUNOtAl_k8tcaE6hy6xea6kkRf6ETpk0zxNMvk1UsVwklaG-beGBFxAg2VbNYWiknHhviIu2JyKCfxfU-pczJOeSPHmAX1nHNOVLq-XxVBSe4XoQzpufI6cwqNQn1KU6olwc0Tao2OT0btV8BZ77_6xAUk7lylbosuN69VG6TAHTNNNia8ec0PXvsgbK7B4"
    ],
    finishes: [
      { name: "Matte Onyx Black", color: "#141619" }
    ],
    availableAddons: [
      { id: "leg-attachment", name: "Decline Leg Support Lock Pad", price: 3500 }
    ],
    specs: {
      "Incline Positions": "-15°, 0°, 15°, 30°, 45°, 60°, 75°, 85°",
      "Seat Positions": "4 Independent Adjustment Angles",
      "Pad Density": "120 kg/m³ High Resilience Foam",
      "Max Tested Load": "500 KG Weight Capacity"
    },
    series: "Vulcan Series"
  },
  {
    id: "functional-trainer",
    sku: "IC-FT-9000",
    name: "IRONCORE Dual Stack Functional Trainer Cable Crossover",
    category: "machines",
    categoryLabel: "Strength Machines",
    price: 189999,
    originalPrice: 240000,
    discountPercent: 21,
    rating: 4.9,
    reviewsCount: 52,
    badge: "DUAL 120KG STACKS",
    steelCaliber: "Heavy Structural Steel",
    shortDesc: "32 column pulley height positions with 180-degree swivel pulleys and dual 120kg machined steel pin-select weight stacks.",
    description: "The quintessential commercial cable powerhouse. Features multi-position chin-up bars, high-grade aircraft cables, aluminum machined pulleys with sealed bearings, and integrated accessory storage racks.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVthCAMT40_E0p6QC92Z_zIy1kcdYZEQN1l1vFv4CVFPdME3UPJTsmJyx0RSASTBnraVrTyzS2Klu9TvknGwvT1hxkI1L_1OVc0dSpKeXltHlhC0JBA_PzZQfCW4QmTrJlSv1XzACrE-1byCW_7NfNaGyGOm7MrJm4rI1QgnhtF7EmOxImYr78_NiTMBUSyvP_Zob-qtlVXq5H354KnzP2nODP1Ce9lDuZddpfLRE"
    ],
    finishes: [
      { name: "Matte Onyx Black", color: "#141619" }
    ],
    availableAddons: [
      { id: "cable-bundle", name: "Complete 8-Piece Cable Attachment Rigging Kit", price: 8999 }
    ],
    specs: {
      "Weight Stacks": "2x 120 KG Solid Cast Steel Stacks",
      "Pulley Swivel": "180° Free Articulating Pulleys",
      "Cable Type": "Aviation-Grade 6mm Nylon Coated Steel Cable"
    },
    series: "Apex Commercial"
  },
  {
    id: "leg-press-combo",
    sku: "IC-LP-45",
    name: "IRONCORE Monolith 45-Degree Leg Press & Hack Squat",
    category: "machines",
    categoryLabel: "Strength Machines",
    price: 165000,
    originalPrice: 210000,
    discountPercent: 21,
    rating: 4.8,
    reviewsCount: 76,
    badge: "1,000KG TESTED",
    steelCaliber: "11-Gauge Monolith",
    shortDesc: "Rapid dual-action conversion from 45-degree angled leg press to heavy hack squat with oversized diamond footplate.",
    description: "Built for massive lower body power. Quad-track roller system featuring industrial thermoplastic urethane wheels provides butter-smooth travel even when loaded with over twenty 25kg plates.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv8h3LwJ1UhA-iY7IrB-GRSX8pNQB_rf2rZwLiDWXkOSEDMO6ERT9erZXjIhNK56-VlAHL_nFl3o6cAJgFVgTudluB8VF6eLIWvwUsJB_cu-v6S8LyCLngJ1TegFXGzTlRIZqI3gVo2KVbKiz9AKiWPWQ7tkI7Q7w7oMziOeaSMe1zavbRIPespKG5VXZXYnaBRrLIbNAsmXM6gZgOg5WT2GAdWBN8hurSV0Oceso"
    ],
    finishes: [
      { name: "Matte Onyx Black", color: "#141619" }
    ],
    availableAddons: [
      { id: "calf-block", name: "Calf Raise Machined Block Attachment", price: 4200 }
    ],
    specs: {
      "Plate Horns": "4x Weight Horns on Sled + 4x Storage Horns",
      "Footplate": "80cm x 60cm Diamond Checker Plate Steel",
      "Bearing Track": "8 Industrial Heavy-Load Sealed Roller Bearings"
    },
    series: "Apex Commercial"
  },
  {
    id: "urethane-dumbbells",
    sku: "IC-UD-30",
    name: "IRONCORE Commercial Solid Urethane Dumbbell Set (2.5 - 30 KG)",
    category: "weights",
    categoryLabel: "Free Weights & Plates",
    price: 98000,
    originalPrice: 125000,
    discountPercent: 22,
    rating: 5.0,
    reviewsCount: 112,
    badge: "PREMIUM GYM",
    steelCaliber: "Solid Steel Core + German Urethane",
    shortDesc: "Single-piece welded solid steel dumbbell core encapsulated in indestructible shock-absorbing matte black urethane.",
    description: "Zero odor, zero cracking, zero loosening. Hard chrome plated handles with medium-aggressive knurling provide locked-in grip. Set includes pairs of 2.5kg up to 30kg in 2.5kg increments (12 pairs total / 390kg).",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtVMyXHMS0I1edgMGpoFRTCoB_sjkTlN4TEzbAnXwOwUNOtAl_k8tcaE6hy6xea6kkRf6ETpk0zxNMvk1UsVwklaG-beGBFxAg2VbNYWiknHhviIu2JyKCfxfU-pczJOeSPHmAX1nHNOVLq-XxVBSe4XoQzpufI6cwqNQn1KU6olwc0Tao2OT0btV8BZ77_6xAUk7lylbosuN69VG6TAHTNNNia8ec0PXvsgbK7B4"
    ],
    finishes: [
      { name: "Matte Black & Bright Orange Telemetry", color: "#141619" }
    ],
    availableAddons: [
      { id: "saddle-rack", name: "3-Tier Heavy Commercial Dumbbell Saddle Rack", price: 18500 }
    ],
    specs: {
      "Set Weight": "390 KG Total (12 Pairs)",
      "Handle Diameter": "32mm - 34mm Ergonomic Contoured Grip",
      "Urethane Spec": "Durometer 90A Commercial Grade Urethane"
    },
    series: "IRONCORE Pro"
  }
];

const CATEGORIES = [
  { id: "all", name: "All Products" },
  { id: "racks", name: "Racks & Cages" },
  { id: "machines", name: "Strength Machines" },
  { id: "weights", name: "Free Weights & Plates" },
  { id: "benches", name: "FID Benches" }
];

const PROMO_CODES = {
  IRONPRO: { discountPercent: 40, label: "Diwali Pro Power Drop (40% OFF)", active: true },
  FREESHIP: { freeShipping: true, label: "100% Free Heavy Freight Across India", active: true },
  PROFITNESS: { discountPercent: 20, label: "Commercial Athletic Discount (20% OFF)", active: true }
};

module.exports = {
  PRODUCTS,
  CATEGORIES,
  PROMO_CODES
};
