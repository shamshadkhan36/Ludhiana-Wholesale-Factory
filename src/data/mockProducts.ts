export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Specifications {
  material: string;
  fit: string;
  care: string;
  manufacturer: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: "men" | "women" | "kids";
  subcategories: string[]; // e.g., ["ethnic", "winter", "shirts", "t-shirts", "hoodies", "jeans", "tracksuits", "sports", "denim"]
  collection: "new-arrivals" | "best-sellers" | "trending" | "summer-collection" | "winter-collection" | "festival-collection";
  price: number; // Retail Price in INR
  wholesalePrice: number; // Wholesale bulk price (per piece)
  wholesaleMinQty: number; // Minimum bulk quantity to get wholesale price
  discount: number; // Percentage
  rating: number;
  reviewCount: number;
  images: string[];
  sizes: string[];
  colors: ColorVariant[];
  stock: number;
  isNew: boolean;
  isBestSeller: boolean;
  isTrending: boolean;
  details: string[];
  specifications: Specifications;
  reviews: Review[];
}

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    name: "Royal Banarasi Silk Sherwani Set",
    description: "An exquisite Banarasi silk sherwani featuring intricate hand-woven zardozi embroidery. Perfect for premium festive occasions and grand weddings. Hand-tailored in the heritage factories of Ludhiana.",
    category: "men",
    subcategories: ["ethnic", "shirts"],
    collection: "festival-collection",
    price: 18999,
    wholesalePrice: 9499,
    wholesaleMinQty: 25,
    discount: 10,
    rating: 4.9,
    reviewCount: 38,
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Royal Ivory Gold", hex: "#E9DFCE" },
      { name: "Crimson Maroon", hex: "#800020" },
      { name: "Emerald Green", hex: "#004B49" }
    ],
    stock: 65,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    details: [
      "Pure Banarasi Silk fabric with metallic gold thread work",
      "Includes premium cotton-silk matching churidar pants",
      "Handmade ornate buttons with stone embellishments",
      "Soft linen inner lining for comfortable all-day wear"
    ],
    specifications: {
      material: "70% Banarasi Silk, 30% Metallic Zari threads",
      fit: "Tailored Royal Fit",
      care: "Dry Clean Only",
      manufacturer: "Ludhiana Wholesale Factory (Unit 3)"
    },
    reviews: [
      { id: "r-1-1", name: "Vikram Malhotra", rating: 5, comment: "Absolutely royal! The stitching and quality of zari threads is unmatched. Clients in our boutique loved it.", date: "2026-06-15" },
      { id: "r-1-2", name: "Rajesh Sharma", rating: 4, comment: "Amazing fit and beautiful ivory color. Highly recommended for retail outlets.", date: "2026-07-02" }
    ]
  },
  {
    id: "prod-2",
    name: "Executive Cashmere Wool-Blend Overcoat",
    description: "Crafted from double-faced Merino and Cashmere wool blend, this single-breasted overcoat delivers timeless sophistication and thermal insulation for harsh winters. Features premium horn buttons.",
    category: "men",
    subcategories: ["winter", "denim"],
    collection: "winter-collection",
    price: 8499,
    wholesalePrice: 4249,
    wholesaleMinQty: 50,
    discount: 15,
    rating: 4.8,
    reviewCount: 42,
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Camel Beige", hex: "#C19A6B" },
      { name: "Charcoal Black", hex: "#1C1C1C" },
      { name: "Navy Blue", hex: "#000080" }
    ],
    stock: 120,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    details: [
      "Premium Merino & Cashmere wool blend outer shell",
      "Luxury satin-lined interior for smooth layering",
      "Deep side pockets and internal passport pocket",
      "Notched collar with premium double-stitch detailing"
    ],
    specifications: {
      material: "75% Merino Wool, 15% Cashmere, 10% Nylon for durability",
      fit: "Modern Regular Layering Fit",
      care: "Dry Clean Only",
      manufacturer: "Ludhiana Wholesale Factory (Knitwear Unit 1)"
    },
    reviews: [
      { id: "r-2-1", name: "Amanpreet Singh", rating: 5, comment: "Superb warmth. Cashmere texture is soft and premium. Sold out in my Delhi shop within a week.", date: "2026-05-18" }
    ]
  },
  {
    id: "prod-3",
    name: "Gold Embroidered Velvet Anarkali Suit",
    description: "A luxury plush velvet Anarkali suit set, adorned with gold gota patti and sequin borders. Paired with a delicate organza dupatta and raw silk trousers. Fits elegantly for festive evening events.",
    category: "women",
    subcategories: ["ethnic"],
    collection: "festival-collection",
    price: 14999,
    wholesalePrice: 7499,
    wholesaleMinQty: 20,
    discount: 20,
    rating: 4.7,
    reviewCount: 29,
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Burgundy Wine", hex: "#470F14" },
      { name: "Royal Teal", hex: "#005F73" },
      { name: "Pitch Black", hex: "#0B0C10" }
    ],
    stock: 50,
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    details: [
      "Heavy micro-velvet fabric with soft silk inner drop",
      "Includes custom embroidered net/organza dupatta",
      "Lavish heavy flares with 24 gold zari panel stitches",
      "Comfort elastic fit trousers"
    ],
    specifications: {
      material: "Premium Velvet Anarkali, Silk trousers, Organza dupatta",
      fit: "Flowing Flared Fit",
      care: "Dry Clean Only",
      manufacturer: "Ludhiana Wholesale Factory (Unit 4)"
    },
    reviews: [
      { id: "r-3-1", name: "Megha Gupta", rating: 5, comment: "Beautiful velvet! It has a premium weight and gorgeous shine under ambient light.", date: "2026-07-01" }
    ]
  },
  {
    id: "prod-4",
    name: "Selvedge Raw Denim Indigo Jeans",
    description: "Constructed on shuttle looms using 100% long-staple organic cotton. These jeans feature clean red-line selvedge cuffs, button fly, and natural indigo dyeing that fades uniquely with wear.",
    category: "men",
    subcategories: ["denim", "jeans"],
    collection: "best-sellers",
    price: 4999,
    wholesalePrice: 2199,
    wholesaleMinQty: 100,
    discount: 10,
    rating: 4.6,
    reviewCount: 56,
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["30", "32", "34", "36", "38"],
    colors: [
      { name: "Raw Indigo Blue", hex: "#1A2E40" },
      { name: "Jet Dark Grey", hex: "#2E3033" }
    ],
    stock: 250,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    details: [
      "14.5 oz heavy shuttle-woven selvedge denim",
      "Genuine leather branding backpatch",
      "Hidden copper rivets and heavy canvas pocket bags",
      "Classic red-stitch selvedge seam reveal at bottom cuff"
    ],
    specifications: {
      material: "100% Selvedge Organic Cotton Denim",
      fit: "Slim Straight Fit",
      care: "Wash cold, air dry inside out. Wash sparingly for beautiful natural fades.",
      manufacturer: "Ludhiana Wholesale Factory (Denim Division)"
    },
    reviews: [
      { id: "r-4-1", name: "Rohan Varma", rating: 4, comment: "Authentic heavy selvedge! Incredible quality for this wholesale pricing structure.", date: "2026-06-20" }
    ]
  },
  {
    id: "prod-5",
    name: "Pima Cotton Knit Henley Shirt",
    description: "Made from extra-long staple Peruvian Pima Cotton, this long-sleeve Henley offers exceptional softness, durability, and a lightweight breathable touch. Features a curved curved-edge hem.",
    category: "men",
    subcategories: ["shirts", "t-shirts"],
    collection: "new-arrivals",
    price: 2499,
    wholesalePrice: 1099,
    wholesaleMinQty: 80,
    discount: 15,
    rating: 4.8,
    reviewCount: 19,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Eggshell White", hex: "#F5F5ED" },
      { name: "Olive Khaki", hex: "#606E5C" },
      { name: "Premium Navy", hex: "#1C2431" }
    ],
    stock: 180,
    isNew: true,
    isBestSeller: false,
    isTrending: true,
    details: [
      "Ultra-soft 100% combed Pima Cotton fabric",
      "Classic three-button placket with real shell buttons",
      "Ribbed collar and cuffs that retain shape",
      "Anti-pilling treatment for longevity"
    ],
    specifications: {
      material: "100% Pima Cotton Single Jersey",
      fit: "Tailored Athletic Fit",
      care: "Machine wash cold with like colors, tumble dry low",
      manufacturer: "Ludhiana Wholesale Factory (T-Shirt Unit)"
    },
    reviews: [
      { id: "r-5-1", name: "Suresh Jain", rating: 5, comment: "Fabric feels like silk but has the durability of high-grade cotton. High repeat purchase rate in my store.", date: "2026-07-10" }
    ]
  },
  {
    id: "prod-6",
    name: "Luxury Silk Wrap Slip Dress",
    description: "A gorgeous, fluid, real mulberry silk slip dress with a delicate adjustable wrap waist and low V-neckline. Gracefully hugs the silhouette for cocktail evenings or resort wear.",
    category: "women",
    subcategories: ["shirts"],
    collection: "trending",
    price: 9999,
    wholesalePrice: 4999,
    wholesaleMinQty: 30,
    discount: 25,
    rating: 4.9,
    reviewCount: 31,
    images: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne Gold", hex: "#F7E7CE" },
      { name: "Sleek Black", hex: "#111111" },
      { name: "Blush Pink", hex: "#F3CFC6" }
    ],
    stock: 45,
    isNew: false,
    isBestSeller: false,
    isTrending: true,
    details: [
      "100% Mulberry Silk (19 momme luxury weight)",
      "Adjustable wrap waist tie closure",
      "Delicate bias cut for an elegant fluid drape",
      "French seams and premium stitch endings"
    ],
    specifications: {
      material: "100% Mulberry Grade 6A Silk",
      fit: "Bias-Cut Wrap Fit",
      care: "Hand wash cold with silk detergent or Dry Clean",
      manufacturer: "Ludhiana Wholesale Factory (Premium Silk Division)"
    },
    reviews: [
      { id: "r-6-1", name: "Pooja Hegde", rating: 5, comment: "It looks incredibly luxurious. The champagne color has a beautiful metallic luster.", date: "2026-06-28" }
    ]
  },
  {
    id: "prod-7",
    name: "Heavyweight Loopback Cotton Hoodie",
    description: "Engineered from 450 GSM French Terry cotton loopback fabric. This pre-shrunk, oversized hoodie features double-layer hood structure, seamless kangaroo pocket, and heavy-ribbed hems.",
    category: "men",
    subcategories: ["winter", "hoodies", "sports"],
    collection: "trending",
    price: 3499,
    wholesalePrice: 1599,
    wholesaleMinQty: 100,
    discount: 5,
    rating: 4.7,
    reviewCount: 75,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Linen Cream", hex: "#E8E4D9" },
      { name: "Slate Grey", hex: "#5C5F60" },
      { name: "Onyx Black", hex: "#1A1A1A" }
    ],
    stock: 350,
    isNew: false,
    isBestSeller: true,
    isTrending: true,
    details: [
      "Ultra-heavy 450 GSM organic cotton loopback Terry",
      "No drawstrings for a modern, clean streetwear style",
      "Dropped shoulders and cropped waist silhouette",
      "Coverstitch details on all major seams"
    ],
    specifications: {
      material: "100% Organic Cotton French Terry",
      fit: "Streetwear Oversized Cropped Fit",
      care: "Machine wash cold, lay flat to dry to preserve structure",
      manufacturer: "Ludhiana Wholesale Factory (Knitwear Unit 3)"
    },
    reviews: [
      { id: "r-7-1", name: "Amit Goel", rating: 5, comment: "This is heavy luxury streetwear grade! Highly impressed by the ribbing and thick hood.", date: "2026-07-08" }
    ]
  },
  {
    id: "prod-8",
    name: "Performance Air-Stretch Tracksuit",
    description: "An activewear tracksuit combo designed for supreme mobility. Crafted with breathable, moisture-wicking synthetic fibers and a brushed fleece interior for light warmth. Features zip-up pockets.",
    category: "men",
    subcategories: ["sports", "tracksuits"],
    collection: "summer-collection",
    price: 3999,
    wholesalePrice: 1799,
    wholesaleMinQty: 50,
    discount: 12,
    rating: 4.5,
    reviewCount: 48,
    images: [
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Nebula Navy", hex: "#1D2A44" },
      { name: "Carbon Grey", hex: "#3A3B3C" }
    ],
    stock: 140,
    isNew: false,
    isBestSeller: false,
    isTrending: false,
    details: [
      "4-way stretch poly-elastane interlocked knit",
      "Reflective safety striping along sleeve and pant seams",
      "Water-resistant zippers with branded pulls",
      "Hidden drawstring waistband on joggers"
    ],
    specifications: {
      material: "85% Polyester, 15% Elastane with anti-odor coat",
      fit: "Semi-Compression Athletic Fit",
      care: "Machine wash cold with synthetic cycle, do not iron",
      manufacturer: "Ludhiana Wholesale Factory (Activewear Division)"
    },
    reviews: [
      { id: "r-8-1", name: "Jatin Khanna", rating: 4, comment: "Awesome fabric stretch. Perfect for gym chains and sport retail chains.", date: "2026-06-11" }
    ]
  },
  {
    id: "prod-9",
    name: "Kids Gold Velvet Lehenga-Choli Set",
    description: "A luxury ethnic outfit for kids, featuring a premium soft velvet choli with gold zari motifs and a flared pleated lehenga skirt. Soft lining inside ensures comfort for active toddlers.",
    category: "kids",
    subcategories: ["ethnic"],
    collection: "festival-collection",
    price: 5499,
    wholesalePrice: 2499,
    wholesaleMinQty: 30,
    discount: 15,
    rating: 4.8,
    reviewCount: 22,
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["2-4 Yrs", "5-7 Yrs", "8-10 Yrs"],
    colors: [
      { name: "Ruby Pink Gold", hex: "#C71585" },
      { name: "Mustard Gold", hex: "#FFDB58" }
    ],
    stock: 80,
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    details: [
      "Soft skin-friendly micro velvet fabric bodice",
      "Elasticated lehenga waist with side decorative tassels",
      "Fully lined with 100% organic cotton for zero itchiness",
      "Includes gold net dupatta with matching border trim"
    ],
    specifications: {
      material: "Velvet choli, net/jacquard lehenga, pure cotton lining",
      fit: "Comfortable kids ethnic fit",
      care: "Gentle hand wash or Dry Clean",
      manufacturer: "Ludhiana Wholesale Factory (Kids Wear Unit)"
    },
    reviews: [
      { id: "r-9-1", name: "Sunita Kapoor", rating: 5, comment: "My daughter looked beautiful. Inner lining is very soft. Excellent stitching.", date: "2026-07-05" }
    ]
  },
  {
    id: "prod-10",
    name: "Kids organic Cotton Dungaree Set",
    description: "A cute and comfortable 2-piece set featuring organic cotton dungaree overalls with adjustable straps and a soft, breathable crewneck t-shirt. Ideal for daily play and preschool comfort.",
    category: "kids",
    subcategories: ["t-shirts", "denim"],
    collection: "summer-collection",
    price: 1999,
    wholesalePrice: 899,
    wholesaleMinQty: 100,
    discount: 10,
    rating: 4.7,
    reviewCount: 35,
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["1-2 Yrs", "3-4 Yrs", "5-6 Yrs"],
    colors: [
      { name: "Rust Brown Cream", hex: "#B7410E" },
      { name: "Denim Blue White", hex: "#4682B4" }
    ],
    stock: 200,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    details: [
      "100% GOTS certified organic long-staple cotton",
      "Nickel-free heavy-duty metal buttons and clips",
      "Stretchy waistband for easy diaper changes and movement",
      "Reinforced double-layered knee zones"
    ],
    specifications: {
      material: "100% Organic Combed Cotton Knit",
      fit: "Relaxed Play Fit",
      care: "Machine wash warm, tumble dry normal",
      manufacturer: "Ludhiana Wholesale Factory (Kids Wear Unit)"
    },
    reviews: [
      { id: "r-10-1", name: "Preeti Oberoi", rating: 4, comment: "Very cute design. Color is durable, doesn't bleed in washing machine.", date: "2026-06-22" }
    ]
  },
  {
    id: "prod-11",
    name: "Premium Linen Chambray Button-Up",
    description: "Woven from premium Belgian linen yarns, this light button-up shirt features a tailored collar, classic chest pocket, and a beautiful slub linen texture that keeps you cool in summer heat.",
    category: "men",
    subcategories: ["shirts"],
    collection: "summer-collection",
    price: 2999,
    wholesalePrice: 1299,
    wholesaleMinQty: 75,
    discount: 20,
    rating: 4.6,
    reviewCount: 41,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Mist Blue", hex: "#B0C4DE" },
      { name: "Linen Oatmeal", hex: "#EAE6DF" },
      { name: "Sage Green", hex: "#8FBC8F" }
    ],
    stock: 160,
    isNew: false,
    isBestSeller: false,
    isTrending: false,
    details: [
      "100% Belgian flax linen construction",
      "Pre-washed for instant softness and a relaxed look",
      "Natural wood buttons with matching gold lockstitch",
      "Curved shirttail bottom hem looks great tucked or untucked"
    ],
    specifications: {
      material: "100% Premium Belgian Linen",
      fit: "Classic Fit",
      care: "Machine wash cold, line dry. Warm iron if desired.",
      manufacturer: "Ludhiana Wholesale Factory (Shirt Division)"
    },
    reviews: [
      { id: "r-11-1", name: "Kabir Mehta", rating: 5, comment: "Authentic linen. Slubs are very subtle and elegant. Retailers in Goa bought all of mine.", date: "2026-05-30" }
    ]
  },
  {
    id: "prod-12",
    name: "Handcrafted Pashmina Shawl",
    description: "An authentic, heritage Pashmina shawl made from ultra-fine Himalayan Changthangi goat wool. Hand-spun and loom-woven in our boutique workshops, featuring subtle embroidery details.",
    category: "women",
    subcategories: ["winter", "ethnic"],
    collection: "best-sellers",
    price: 12999,
    wholesalePrice: 6999,
    wholesaleMinQty: 15,
    discount: 5,
    rating: 4.9,
    reviewCount: 20,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["Free Size"],
    colors: [
      { name: "Ash Beige", hex: "#CDBFA8" },
      { name: "Kashmiri Crimson", hex: "#7E191B" }
    ],
    stock: 30,
    isNew: false,
    isBestSeller: true,
    isTrending: false,
    details: [
      "100% Himalayan Pashmina Cashmere Wool",
      "Woven on traditional wooden handlooms",
      "Sourced responsibly from ethical high-altitude herders",
      "Weighs only 150 grams but offers immense warmth"
    ],
    specifications: {
      material: "100% Changthangi Cashmere wool (12-15 microns)",
      fit: "Generous drape wrapping shawl (100cm x 200cm)",
      care: "Dry Clean or gentle baby-shampoo hand wash only",
      manufacturer: "Ludhiana Wholesale Factory (Heritage Loom Unit)"
    },
    reviews: [
      { id: "r-12-1", name: "Devika Sen", rating: 5, comment: "Extremely warm and incredibly light! The weave is flawless. A luxury masterpiece.", date: "2026-06-25" }
    ]
  },
  {
    id: "prod-13",
    name: "Oversized Heavyweight Premium T-Shirt",
    description: "A premium streetwear essential. Knit from 280 GSM long-staple organic cotton yarn, featuring a chunky mock-neck collar, wide dropped shoulders, and a thick heavy handfeel.",
    category: "men",
    subcategories: ["t-shirts", "sports"],
    collection: "new-arrivals",
    price: 1499,
    wholesalePrice: 649,
    wholesaleMinQty: 150,
    discount: 10,
    rating: 4.7,
    reviewCount: 92,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Warm Taupe", hex: "#B3A28F" },
      { name: "Chalk White", hex: "#FAF8F5" },
      { name: "Luxury Charcoal", hex: "#2B2A29" }
    ],
    stock: 500,
    isNew: true,
    isBestSeller: true,
    isTrending: true,
    details: [
      "Heavyweight 280 GSM combed organic cotton",
      "1.2-inch tight-knit ribbed mock collar",
      "Side vents with custom twill reinforcement tape",
      "Pre-washed to eliminate shrinkage entirely"
    ],
    specifications: {
      material: "100% Combed Organic Cotton",
      fit: "Streetwear Boxy Oversized Fit",
      care: "Machine wash cold inside out, hang dry",
      manufacturer: "Ludhiana Wholesale Factory (Knitwear Unit 2)"
    },
    reviews: [
      { id: "r-13-1", name: "Yash Bajaj", rating: 5, comment: "Stitching and collar rigidity is perfect. Great margin product for college streetwear brands.", date: "2026-07-12" }
    ]
  },
  {
    id: "prod-14",
    name: "Women's Selvedge Denim Jacket",
    description: "A timeless trucker jacket tailored with premium raw indigo selvedge denim. Over time, it conforms to your shape and forms personalized fades. Complete with vintage copper hardware.",
    category: "women",
    subcategories: ["denim", "winter"],
    collection: "trending",
    price: 5999,
    wholesalePrice: 2899,
    wholesaleMinQty: 40,
    discount: 15,
    rating: 4.8,
    reviewCount: 30,
    images: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Dark Indigo", hex: "#1A263B" },
      { name: "Washed Vintage Blue", hex: "#5C768D" }
    ],
    stock: 90,
    isNew: false,
    isBestSeller: false,
    isTrending: true,
    details: [
      "13.75 oz shuttle-woven selvedge denim",
      "Adjustable button tabs at back waist",
      "Custom gold-tone heavy logo-engraved buttons",
      "Selvedge line details on front placket interior"
    ],
    specifications: {
      material: "100% Selvedge Organic Cotton",
      fit: "Slightly Cropped Slim Trucker Fit",
      care: "Spot clean or hand wash inside out in cold water",
      manufacturer: "Ludhiana Wholesale Factory (Denim Division)"
    },
    reviews: [
      { id: "r-14-1", name: "Ritu Kapoor", rating: 5, comment: "Remarkable quality. Solid structure and vintage aesthetic. Fades nicely around elbows.", date: "2026-06-18" }
    ]
  },
  {
    id: "prod-15",
    name: "Women's Cable Knit Merino Cardigan",
    description: "Knit using a heavy honeycomb and cable stitch pattern. This premium Merino wool cardigan features dropped shoulders, tortoise buttons, and a plush cozy weight for autumn and winter.",
    category: "women",
    subcategories: ["winter"],
    collection: "winter-collection",
    price: 6999,
    wholesalePrice: 3299,
    wholesaleMinQty: 50,
    discount: 10,
    rating: 4.7,
    reviewCount: 25,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal Beige", hex: "#E3DCCD" },
      { name: "Creamy Alabaster", hex: "#F7F5F0" }
    ],
    stock: 75,
    isNew: true,
    isBestSeller: false,
    isTrending: false,
    details: [
      "100% Extra-Fine Merino Wool yarn",
      "Traditional cable knit structures with ribbed detailing",
      "Faux tortoise-shell front buttons",
      "Relaxed V-neck collar for comfortable layering"
    ],
    specifications: {
      material: "100% Extra Fine Merino Wool",
      fit: "Relaxed Boxy Fit",
      care: "Dry Clean or hand wash cold, dry flat. Do not tumble dry.",
      manufacturer: "Ludhiana Wholesale Factory (Knitwear Unit 1)"
    },
    reviews: [
      { id: "r-15-1", name: "Ananya Roy", rating: 4, comment: "Thick and warm. The cable weave is very dense, which feels highly premium.", date: "2026-07-06" }
    ]
  },
  {
    id: "prod-16",
    name: "Luxury Fleece-Lined Sports Hoodies",
    description: "An activewear classic built with modern moisture-management. A sleek outer layer prevents winds, while the high-density fleece interior locks in body heat for cold morning runs.",
    category: "women",
    subcategories: ["sports", "hoodies", "winter"],
    collection: "winter-collection",
    price: 3499,
    wholesalePrice: 1499,
    wholesaleMinQty: 60,
    discount: 15,
    rating: 4.6,
    reviewCount: 33,
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Heather Obsidian", hex: "#2C3539" },
      { name: "Blossom Pink", hex: "#FFC0CB" }
    ],
    stock: 120,
    isNew: false,
    isBestSeller: false,
    isTrending: true,
    details: [
      "Wind-breaking double weave synthetic exterior",
      "Plush ultra-soft fleece backing interior lining",
      "Sleek zippered hand warmers with mesh dividers",
      "Custom drawstring toggle hood lock"
    ],
    specifications: {
      material: "60% Cotton, 40% Polyester Tech-Fleece weave",
      fit: "Sleek Athletic Layering Fit",
      care: "Machine wash cold with like synthetic wear",
      manufacturer: "Ludhiana Wholesale Factory (Activewear Division)"
    },
    reviews: [
      { id: "r-16-1", name: "Kajal Dewan", rating: 5, comment: "Extremely warm and slim profile. Our athletic customer segment keeps buying this in bundles.", date: "2026-06-30" }
    ]
  }
];
