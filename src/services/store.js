// ==============================================================================
// CROSS COUNTRY® - B2B WHOLESALE STORE & DATA LAYER
// ==============================================================================

const WHATSAPP_NUMBER = "918590853704";
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const INITIAL_CATEGORIES = [
  {
    id: "cat-jeans",
    category_name: "Jeans Pants",
    slug: "jeans",
    description: "Heavyweight authentic denim in wide leg, straight fit, and relaxed cuts.",
    category_image: "assets/images/category-wide-leg.jpg",
    is_active: true,
    display_order: 1
  },
  {
    id: "cat-cargo",
    category_name: "Cargo Pants",
    slug: "cargo-pants",
    description: "Military-grade cotton twill utility cargos with reinforced pockets.",
    category_image: "assets/images/category-cotton-pants.jpg",
    is_active: true,
    display_order: 2
  },
  {
    id: "cat-linen",
    category_name: "Linen Pants",
    slug: "linen-pants",
    description: "Luxury European linen Old Money tailored trousers & breathable weaves.",
    category_image: "assets/images/old-money-card.jpg",
    is_active: true,
    display_order: 3
  },
  {
    id: "cat-cotton",
    category_name: "Cotton Pants",
    slug: "cotton-pants",
    description: "Premium combed cotton chinos, formal trousers, and everyday casuals.",
    category_image: "assets/images/category-cotton-pants.jpg",
    is_active: true,
    display_order: 4
  },
  {
    id: "cat-shorts",
    category_name: "Shorts",
    slug: "shorts",
    description: "Casual bermuda, sweat shorts, and summer linen essential shorts.",
    category_image: "assets/images/category-shorts.jpg",
    is_active: true,
    display_order: 5
  },
  {
    id: "cat-track",
    category_name: "Track Pants",
    slug: "track-pants",
    description: "Heavy interlock knit streetwear joggers and athletic tracks.",
    category_image: "assets/images/category-tracks.jpg",
    is_active: true,
    display_order: 6
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: "prod-wide-leg",
    product_name: "CROSS COUNTRY Wide Leg Denim",
    slug: "wide-leg-denim",
    product_code: "WIDE",
    category_id: "cat-jeans",
    category_slug: "jeans",
    category_name: "Jeans Pants",
    description: "Flagship CROSS COUNTRY wide leg denim engineered with 12.5oz vintage washed cotton denim. Features relaxed wide cut from thigh to hem with custom hardware, reinforced bar-tacks, and signature back yoke detailing.",
    fabric: "12.5oz Rigid Cotton Denim (100% Cotton)",
    fit_type: "Wide Leg Relaxed Fit",
    sizes: ["28", "30", "32", "34"],
    colours: [
      { name: "Tint Wash", hex: "#7f9183" },
      { name: "Jet Black", hex: "#1a1a1a" },
      { name: "Light Blue", hex: "#8baac4" },
      { name: "Dark Indigo", hex: "#2c3e50" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: true,
    is_best_seller: true,
    is_active: true,
    images: [
      "assets/images/wide-leg-photo-1.jpg",
      "assets/images/wide-leg-photo-2.jpg",
      "assets/images/wide-leg-photo-3.jpg",
      "assets/images/wide-leg-photo-4.jpg",
      "assets/images/wide-leg-photo-5.jpg",
      "assets/images/wide-leg-photo-6.jpg",
      "assets/images/wide-leg-photo-7.jpg",
      "assets/images/wide-leg-photo-8.jpg"
    ]
  },
  {
    id: "prod-old-money",
    product_name: "CROSS COUNTRY Old Money Tailored Trouser",
    slug: "old-money-tailored-trouser",
    product_code: "OLD",
    category_id: "cat-linen",
    category_slug: "linen-pants",
    category_name: "Linen Pants",
    description: "Premium aesthetic tailored Old Money trousers crafted from structured 240 GSM linen-cotton blend. Features pleated front, tailored waistband with side adjusters, and a clean taper.",
    fabric: "240 GSM Pure Linen / Long-Staple Cotton Blend",
    fit_type: "Old Money Tailored Fit",
    sizes: ["30", "32", "34", "36"],
    colours: [
      { name: "Jet Black", hex: "#111111" },
      { name: "Sand Beige", hex: "#d4c5b1" },
      { name: "Ivory White", hex: "#f5f3ee" },
      { name: "Olive Khaki", hex: "#556b2f" }
    ],
    moq: "1 Set (5 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: true,
    is_best_seller: true,
    is_active: true,
    images: [
      "assets/images/old-money-card.jpg",
      "assets/images/old-money-alt.jpg"
    ]
  },
  {
    id: "prod-straight-fit",
    product_name: "Straight Fit Classic Selvedge Denim",
    slug: "straight-fit-classic-denim",
    product_code: "STR-01",
    category_id: "cat-jeans",
    category_slug: "jeans",
    category_name: "Jeans Pants",
    description: "Timeless straight leg jeans crafted with 13oz comfort stretch ring-spun denim. Built for daily retail best-selling consistency with clean washes and durable construction.",
    fabric: "13oz Comfort Ring-Spun Denim (99% Cotton, 1% Elastane)",
    fit_type: "Straight Fit",
    sizes: ["30", "32", "34", "36"],
    colours: [
      { name: "Mid Blue Wash", hex: "#4a6984" },
      { name: "Raw Indigo", hex: "#1b2a47" },
      { name: "Washed Black", hex: "#2b2b2b" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: false,
    is_best_seller: true,
    is_active: true,
    images: [
      "assets/images/category-straight-fit.jpg",
      "assets/images/straight-fit-jeans.jpg"
    ]
  },
  {
    id: "prod-tactical-cargo",
    product_name: "Tactical 6-Pocket Utility Cargo",
    slug: "tactical-6-pocket-cargo",
    product_code: "CRG-06",
    category_id: "cat-cargo",
    category_slug: "cargo-pants",
    category_name: "Cargo Pants",
    description: "Rugged 280 GSM cotton twill combat cargos with dual bellow side pockets, ankle cinch ties, and reinforced seat panel for maximum durability.",
    fabric: "280 GSM Heavy Cotton Twill (100% Combed Cotton)",
    fit_type: "Relaxed Tapered Cargo",
    sizes: ["30", "32", "34", "36"],
    colours: [
      { name: "Military Olive", hex: "#4b5320" },
      { name: "Slate Grey", hex: "#50545a" },
      { name: "Desert Khaki", hex: "#c3b091" },
      { name: "Pitch Black", hex: "#151515" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: true,
    is_best_seller: false,
    is_active: true,
    images: [
      "assets/images/category-cotton-pants.jpg",
      "assets/images/card-reference.jpg"
    ]
  },
  {
    id: "prod-executive-chino",
    product_name: "Executive Stretch Cotton Chino",
    slug: "executive-stretch-cotton-chino",
    product_code: "CHN-03",
    category_id: "cat-cotton",
    category_slug: "cotton-pants",
    category_name: "Cotton Pants",
    description: "Refined flat-front chinos crafted from mercerized stretch twill. Perfect balance of corporate smartness and everyday casual comfort.",
    fabric: "220 GSM Combed Cotton Twill (97% Cotton, 3% Spandex)",
    fit_type: "Slim Straight Chino",
    sizes: ["30", "32", "34", "36"],
    colours: [
      { name: "Classic Khaki", hex: "#c2a649" },
      { name: "Deep Navy", hex: "#1e2b37" },
      { name: "Charcoal Grey", hex: "#3d4246" },
      { name: "Stone Beige", hex: "#d8cfc4" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: false,
    is_best_seller: true,
    is_active: true,
    images: [
      "assets/images/category-cotton-pants.jpg"
    ]
  },
  {
    id: "prod-sweat-shorts",
    product_name: "Heavyweight French Terry Sweat Shorts",
    slug: "heavyweight-sweat-shorts",
    product_code: "SHR-04",
    category_id: "cat-shorts",
    category_slug: "shorts",
    category_name: "Shorts",
    description: "Premium 340 GSM French Terry loopback cotton shorts with ribbed waistband, custom flat drawcords, and deep zip pockets.",
    fabric: "340 GSM 100% Combed Loopback Cotton",
    fit_type: "Athletic Relaxed Short",
    sizes: ["M", "L", "XL", "XXL"],
    colours: [
      { name: "Heather Grey", hex: "#a8a8a8" },
      { name: "Pitch Black", hex: "#111111" },
      { name: "Vintage Olive", hex: "#556b2f" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: true,
    is_best_seller: false,
    is_active: true,
    images: [
      "assets/images/category-shorts.jpg"
    ]
  },
  {
    id: "prod-streetwear-track",
    product_name: "Signature Streetwear Ribbed Track Pant",
    slug: "signature-streetwear-track-pant",
    product_code: "TRK-08",
    category_id: "cat-track",
    category_slug: "track-pants",
    category_name: "Track Pants",
    description: "High-density cotton-polyester double knit track pants with panelled side stripes, concealed ankle zips, and tailored cuffs.",
    fabric: "320 GSM Double-Knit Cotton Interlock (80% Cotton, 20% Poly)",
    fit_type: "Modern Tapered Jogger",
    sizes: ["M", "L", "XL", "XXL"],
    colours: [
      { name: "Pitch Black", hex: "#111111" },
      { name: "Charcoal Melange", hex: "#3a3d40" },
      { name: "Midnight Navy", hex: "#1a2238" }
    ],
    moq: "1 Set (6 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: false,
    is_best_seller: true,
    is_active: true,
    images: [
      "assets/images/category-tracks.jpg",
      "assets/images/category-track.jpg"
    ]
  },
  {
    id: "prod-resort-linen",
    product_name: "Relaxed Resort Drawstring Linen Pant",
    slug: "relaxed-resort-drawstring-linen-pant",
    product_code: "LIN-02",
    category_id: "cat-linen",
    category_slug: "linen-pants",
    category_name: "Linen Pants",
    description: "Airy, breathable summer resort trousers with natural washed texture and internal drawstring waist for premium warm-weather collections.",
    fabric: "100% Pre-Washed European Linen (210 GSM)",
    fit_type: "Relaxed Straight Cut",
    sizes: ["30", "32", "34", "36"],
    colours: [
      { name: "Natural Flax", hex: "#e2d7c5" },
      { name: "Off-White", hex: "#faf8f4" },
      { name: "Sage Green", hex: "#8a9a86" }
    ],
    moq: "1 Set (5 Pcs)",
    stock_status: "In Stock",
    is_new_arrival: true,
    is_best_seller: false,
    is_active: true,
    images: [
      "assets/images/category-linen-pant.jpg",
      "assets/images/category-linen-pants.jpg"
    ]
  }
];

class B2BStore {
  constructor() {
    this.storageKeyProducts = "cc_b2b_products_v1";
    this.storageKeyCategories = "cc_b2b_categories_v1";
    this.storageKeyAdmin = "cc_b2b_admin_session";
    this.listeners = [];
    this.init();
  }

  init() {
    // Load cached or default
    try {
      const cachedProds = localStorage.getItem(this.storageKeyProducts);
      this.products = cachedProds ? JSON.parse(cachedProds) : INITIAL_PRODUCTS;
    } catch (e) {
      this.products = INITIAL_PRODUCTS;
    }

    try {
      const cachedCats = localStorage.getItem(this.storageKeyCategories);
      this.categories = cachedCats ? JSON.parse(cachedCats) : INITIAL_CATEGORIES;
    } catch (e) {
      this.categories = INITIAL_CATEGORIES;
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKeyProducts, JSON.stringify(this.products));
      localStorage.setItem(this.storageKeyCategories, JSON.stringify(this.categories));
    } catch (e) {
      console.warn("Storage save failed:", e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn());
  }

  getCategories() {
    return [...this.categories].sort((a, b) => a.display_order - b.display_order);
  }

  getActiveCategories() {
    return this.getCategories().filter(c => c.is_active);
  }

  getProducts() {
    return [...this.products];
  }

  getActiveProducts() {
    return this.products.filter(p => p.is_active);
  }

  getProductBySlug(slug) {
    return this.products.find(p => p.slug === slug || p.id === slug);
  }

  getProductsByCategory(categorySlug) {
    return this.getActiveProducts().filter(p => p.category_slug === categorySlug);
  }

  getNewArrivals() {
    return this.getActiveProducts().filter(p => p.is_new_arrival);
  }

  getBestSellers() {
    return this.getActiveProducts().filter(p => p.is_best_seller);
  }

  getRelatedProducts(productId, categoryId, limit = 4) {
    return this.getActiveProducts()
      .filter(p => p.id !== productId && p.category_id === categoryId)
      .slice(0, limit);
  }

  // Admin Mutations
  addProduct(productData) {
    const id = "prod-" + Date.now();
    const slug = productData.slug || productData.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newProduct = {
      ...productData,
      id,
      slug,
      is_active: productData.is_active !== undefined ? productData.is_active : true,
      created_at: new Date().toISOString()
    };
    this.products.unshift(newProduct);
    this.save();
    return newProduct;
  }

  updateProduct(id, updates) {
    const idx = this.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      this.products[idx] = {
        ...this.products[idx],
        ...updates,
        updated_at: new Date().toISOString()
      };
      this.save();
      return this.products[idx];
    }
    return null;
  }

  deleteProduct(id) {
    this.products = this.products.filter(p => p.id !== id);
    this.save();
  }

  addCategory(categoryData) {
    const id = "cat-" + Date.now();
    const slug = categoryData.slug || categoryData.category_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newCategory = {
      ...categoryData,
      id,
      slug,
      is_active: true,
      display_order: this.categories.length + 1
    };
    this.categories.push(newCategory);
    this.save();
    return newCategory;
  }

  updateCategory(id, updates) {
    const idx = this.categories.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.categories[idx] = { ...this.categories[idx], ...updates };
      this.save();
      return this.categories[idx];
    }
    return null;
  }

  deleteCategory(id) {
    this.categories = this.categories.filter(c => c.id !== id);
    this.save();
  }

  resetToDefault() {
    this.products = [...INITIAL_PRODUCTS];
    this.categories = [...INITIAL_CATEGORIES];
    this.save();
  }

  // Admin Auth Helpers
  isAdminLoggedIn() {
    try {
      return localStorage.getItem(this.storageKeyAdmin) === "true";
    } catch {
      return false;
    }
  }

  adminLogin(email, password) {
    // Validates against configured admin or default credentials
    if ((email === "admin@crosscountry.com" || email === "admin@dotjeansco.com") && password === "CrossCountry@2026") {
      localStorage.setItem(this.storageKeyAdmin, "true");
      return { success: true };
    }
    return { success: false, message: "Invalid email or password." };
  }

  adminLogout() {
    localStorage.removeItem(this.storageKeyAdmin);
    this.notify();
  }

  // Dynamic WhatsApp Message Formatter
  createWhatsAppLink({
    productName = "CROSS COUNTRY Wholesale",
    productCode = "N/A",
    category = "General Wholesale",
    selectedColour = "Assorted",
    selectedSizes = "Standard Assorted Set",
    quantity = "1 Set (6 Pcs)",
    fabric = "Premium Menswear",
    fit = "Standard Wholesale",
    productUrl = window.location.href
  }) {
    const sizesStr = Array.isArray(selectedSizes) ? selectedSizes.join(", ") : selectedSizes;
    
    const message = `Hello Cross Country Team,\n\nI am interested in your wholesale product.\n\nProduct Name: ${productName}\nProduct Code: ${productCode}\nCategory: ${category}\nSelected Colour: ${selectedColour}\nSelected Sizes: ${sizesStr}\nQuantity: ${quantity}\nFabric: ${fabric}\nFit: ${fit}\n\nProduct URL: ${productUrl}\n\nPlease share wholesale pricing, MOQ and availability.\n\nThank you.`;

    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
  }

  createGeneralWhatsAppLink(customNote = "I would like to enquire about Cross Country B2B wholesale dealership and catalogue availability.") {
    const message = `Hello Cross Country Team,\n\n${customNote}\n\nPlease share the wholesale catalogue, terms, and dealership details.\n\nThank you.`;
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
  }
}

export const store = new B2BStore();
window.CC_STORE = store;
