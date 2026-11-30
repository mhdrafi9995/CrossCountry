// ==============================================================================
// CROSS COUNTRY® - B2B WHOLESALE SYSTEM BUNDLE
// Runs seamlessly both on HTTP/HTTPS and direct file:/// browser environments
// WhatsApp Hotline: +91 8590853704
// ==============================================================================

(function() {
  'use strict';

  const WHATSAPP_NUMBER = "918590853704";
  const WHATSAPP_BASE_URL = "https://wa.me/" + WHATSAPP_NUMBER;

  // INITIAL DATASET
  const INITIAL_CATEGORIES = [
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

  const INITIAL_PRODUCTS = [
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

  // B2B DATA STORE
  class Store {
    constructor() {
      this.storageKeyProducts = "cc_b2b_products_v1";
      this.storageKeyCategories = "cc_b2b_categories_v1";
      this.storageKeyAdmin = "cc_b2b_admin_session";
      this.listeners = [];
      this.init();
    }

    init() {
      try {
        const p = localStorage.getItem(this.storageKeyProducts);
        this.products = p ? JSON.parse(p) : INITIAL_PRODUCTS;
      } catch (e) {
        this.products = INITIAL_PRODUCTS;
      }

      try {
        const c = localStorage.getItem(this.storageKeyCategories);
        this.categories = c ? JSON.parse(c) : INITIAL_CATEGORIES;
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

    addProduct(data) {
      const id = "prod-" + Date.now();
      const slug = data.slug || data.product_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newProd = Object.assign({}, data, {
        id: id,
        slug: slug,
        is_active: data.is_active !== undefined ? data.is_active : true,
        created_at: new Date().toISOString()
      });
      this.products.unshift(newProd);
      this.save();
      return newProd;
    }

    updateProduct(id, updates) {
      const idx = this.products.findIndex(p => p.id === id);
      if (idx !== -1) {
        this.products[idx] = Object.assign({}, this.products[idx], updates, {
          updated_at: new Date().toISOString()
        });
        this.save();
        return this.products[idx];
      }
      return null;
    }

    deleteProduct(id) {
      this.products = this.products.filter(p => p.id !== id);
      this.save();
    }

    resetToDefault() {
      this.products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
      this.categories = JSON.parse(JSON.stringify(INITIAL_CATEGORIES));
      this.save();
    }

    isAdminLoggedIn() {
      try {
        return localStorage.getItem(this.storageKeyAdmin) === "true";
      } catch (e) {
        return false;
      }
    }

    adminLogin(email, password) {
      if ((email === "admin@crosscountry.com" || email === "admin@dotjeansco.com") && password === "CrossCountry@2026") {
        try {
          localStorage.setItem(this.storageKeyAdmin, "true");
        } catch (e) {}
        return { success: true };
      }
      return { success: false, message: "Invalid email or password." };
    }

    adminLogout() {
      try {
        localStorage.removeItem(this.storageKeyAdmin);
      } catch (e) {}
      this.notify();
    }

    createWhatsAppLink(options) {
      const opts = options || {};
      const productName = opts.productName || "CROSS COUNTRY Wholesale";
      const productCode = opts.productCode || "N/A";
      const category = opts.category || "General Wholesale";
      const selectedColour = opts.selectedColour || "Assorted";
      const sizes = Array.isArray(opts.selectedSizes) ? opts.selectedSizes.join(", ") : (opts.selectedSizes || "Standard Assorted Set");
      const quantity = opts.quantity || "1 Set (6 Pcs)";
      const fabric = opts.fabric || "Premium Menswear";
      const fit = opts.fit || "Standard Wholesale";
      const productUrl = opts.productUrl || window.location.href;

      const message = "Hello Cross Country Team,\n\n" +
        "I am interested in your wholesale product.\n\n" +
        "Product Name: " + productName + "\n" +
        "Product Code: " + productCode + "\n" +
        "Category: " + category + "\n" +
        "Selected Colour: " + selectedColour + "\n" +
        "Selected Sizes: " + sizes + "\n" +
        "Quantity: " + quantity + "\n" +
        "Fabric: " + fabric + "\n" +
        "Fit: " + fit + "\n\n" +
        "Product URL: " + productUrl + "\n\n" +
        "Please share wholesale pricing, MOQ and availability.\n\n" +
        "Thank you.";

      return WHATSAPP_BASE_URL + "?text=" + encodeURIComponent(message);
    }
  }

  const store = new Store();
  window.CC_STORE = store;

  // APPLICATION ROUTER & UI RENDERER
  class App {
    constructor() {
      this.currentRoute = 'home';
      this.routeParams = {};
      this.selectedProduct = null;
      this.selectedColor = '';
      this.selectedSize = '';
      this.selectedQuantity = 1;
      this.activeGalleryIndex = 0;
      this.searchQuery = '';
      this.categoryFilter = 'all';
      this.sortOption = 'featured';
      this.isMobileMenuOpen = false;
      this.isSearchOpen = false;

      this.handleRoute = this.handleRoute.bind(this);
      this.render = this.render.bind(this);
    }

    init() {
      window.addEventListener('hashchange', this.handleRoute);
      store.subscribe(() => this.render());
      this.handleRoute();
    }

    handleRoute() {
      const raw = window.location.hash || '#/';
      const cleaned = raw.replace(/^#\/?/, '');
      const parts = cleaned.split('/').filter(Boolean);

      if (parts.length === 0) {
        this.currentRoute = 'home';
        this.routeParams = {};
      } else if (parts[0] === 'products') {
        this.currentRoute = 'products';
        this.routeParams = {};
      } else if (parts[0] === 'category' && parts[1]) {
        this.currentRoute = 'category';
        this.routeParams = { slug: parts[1] };
      } else if (parts[0] === 'product' && parts[1]) {
        this.currentRoute = 'product-detail';
        this.routeParams = { slug: parts[1] };
        const prod = store.getProductBySlug(parts[1]);
        if (prod) {
          this.selectedProduct = prod;
          this.selectedColor = (prod.colours && prod.colours[0] && prod.colours[0].name) || '';
          this.selectedSize = (prod.sizes && prod.sizes[0]) || '';
          this.selectedQuantity = 1;
          this.activeGalleryIndex = 0;
        }
      } else if (parts[0] === 'about') {
        this.currentRoute = 'about';
        this.routeParams = {};
      } else if (parts[0] === 'wholesale') {
        this.currentRoute = 'wholesale';
        this.routeParams = {};
      } else if (parts[0] === 'contact') {
        this.currentRoute = 'contact';
        this.routeParams = {};
      } else if (parts[0] === 'privacy') {
        this.currentRoute = 'privacy';
        this.routeParams = {};
      } else if (parts[0] === 'admin') {
        if (parts[1] === 'login') {
          this.currentRoute = 'admin-login';
        } else {
          this.currentRoute = store.isAdminLoggedIn() ? 'admin' : 'admin-login';
        }
        this.routeParams = {};
      } else {
        this.currentRoute = 'home';
        this.routeParams = {};
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.render();
    }

    navigateTo(hash) {
      window.location.hash = hash;
    }

    toggleMobileMenu(open) {
      this.isMobileMenuOpen = typeof open === 'boolean' ? open : !this.isMobileMenuOpen;
      const nav = document.getElementById('ccMobileNav');
      if (nav) nav.style.display = this.isMobileMenuOpen ? 'block' : 'none';
      if (typeof document !== 'undefined' && document.body) {
        document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : '';
      }
    }

    toggleSearch(open) {
      this.isSearchOpen = typeof open === 'boolean' ? open : !this.isSearchOpen;
      const m = document.getElementById('ccSearchModal');
      if (m) {
        m.style.display = this.isSearchOpen ? 'flex' : 'none';
        if (this.isSearchOpen) {
          const inp = document.getElementById('ccSearchModalInput');
          if (inp) inp.focus();
        }
      }
    }

    openLightbox(src, title) {
      const lb = document.getElementById('ccLightbox');
      const img = document.getElementById('ccLightboxImg');
      const t = document.getElementById('ccLightboxTitle');
      if (lb && img) {
        img.src = src;
        if (t) t.textContent = title || 'CROSS COUNTRY®';
        lb.style.display = 'flex';
      }
    }

    closeLightbox() {
      const lb = document.getElementById('ccLightbox');
      if (lb) lb.style.display = 'none';
    }

    showToast(msg) {
      const t = document.getElementById('ccToast');
      if (t) {
        t.textContent = msg;
        t.style.display = 'block';
        setTimeout(() => { t.style.display = 'none'; }, 3000);
      }
    }

    sendEnquiry(product) {
      const prod = product || this.selectedProduct;
      if (!prod) return;

      const link = store.createWhatsAppLink({
        productName: prod.product_name,
        productCode: prod.product_code,
        category: prod.category_name || prod.category_slug || 'Apparel',
        selectedColour: this.selectedColor || (prod.colours && prod.colours[0] && prod.colours[0].name) || 'Assorted',
        selectedSizes: this.selectedSize || prod.sizes || 'Standard Assorted Set',
        quantity: this.selectedQuantity + ' Set(s) (' + (prod.moq || 'Assorted') + ')',
        fabric: prod.fabric,
        fit: prod.fit_type,
        productUrl: window.location.origin + window.location.pathname + '#/product/' + prod.slug
      });

      window.open(link, '_blank');
    }

    sendQuickCardEnquiry(productId, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      const prod = store.getProducts().find(p => p.id === productId);
      if (!prod) return;

      const link = store.createWhatsAppLink({
        productName: prod.product_name,
        productCode: prod.product_code,
        category: prod.category_name || prod.category_slug || 'Apparel',
        selectedColour: (prod.colours && prod.colours[0] && prod.colours[0].name) || 'Assorted',
        selectedSizes: prod.sizes,
        quantity: '1 Set (' + (prod.moq || 'Assorted') + ')',
        fabric: prod.fabric,
        fit: prod.fit_type,
        productUrl: window.location.origin + window.location.pathname + '#/product/' + prod.slug
      });

      window.open(link, '_blank');
    }

    render() {
      const root = document.getElementById('app-root');
      if (!root) return;

      let pageHtml = '';
      switch (this.currentRoute) {
        case 'home': pageHtml = this.renderHomePage(); break;
        case 'products': pageHtml = this.renderAllProductsPage(); break;
        case 'category': pageHtml = this.renderCategoryPage(this.routeParams.slug); break;
        case 'product-detail': pageHtml = this.renderProductDetailPage(this.routeParams.slug); break;
        case 'about': pageHtml = this.renderAboutPage(); break;
        case 'wholesale': pageHtml = this.renderWholesalePage(); break;
        case 'contact': pageHtml = this.renderContactPage(); break;
        case 'privacy': pageHtml = this.renderPrivacyPage(); break;
        case 'admin': pageHtml = this.renderAdminDashboard(); break;
        case 'admin-login': pageHtml = this.renderAdminLogin(); break;
        default: pageHtml = this.renderHomePage();
      }

      root.innerHTML = 
        this.renderTopBar() +
        this.renderHeader() +
        '<main id="main-content">' + pageHtml + '</main>' +
        this.renderFooter() +
        this.renderFloatingWhatsApp() +
        this.renderSearchModal() +
        this.renderLightbox() +
        '<div id="ccToast" style="display:none; position:fixed; bottom:30px; left:50%; transform:translateX(-50%); background:#111; color:#fff; padding:12px 24px; border-radius:4px; z-index:9999; font-size:0.85rem; font-weight:600; box-shadow:0 4px 16px rgba(0,0,0,0.25);"></div>';

      document.onkeydown = (e) => {
        if (e.key === 'Escape') {
          this.toggleSearch(false);
          this.closeLightbox();
          this.closeAdminModal();
        }
      };
    }

    renderTopBar() {
      return `
        <div class="cc-top-bar">
          <div class="cc-container" style="display:flex; justify-content:space-between; align-items:center; width:100%;">
            <div>
              <span>CROSS COUNTRY® — Official B2B Wholesale Distribution Hub</span>
            </div>
            <div class="cc-top-bar-contact">
              <span>Wholesale Desk: <a href="https://wa.me/918590853704" target="_blank">+91 85908 53704</a></span>
              <span style="opacity:0.4;">|</span>
              <a href="#/wholesale">Wholesale Terms</a>
              <span style="opacity:0.4;">|</span>
              <a href="#/admin" style="opacity:0.75;">Admin Portal</a>
            </div>
          </div>
        </div>
      `;
    }

    renderHeader() {
      const categories = store.getActiveCategories();
      return `
        <header class="cc-header">
          <div class="cc-container cc-header-inner">
            <a href="#/" class="cc-logo-link" aria-label="CROSS COUNTRY Home">
              <img src="assets/images/logo.png" alt="CROSS COUNTRY®" class="cc-logo-img" onerror="this.onerror=null; this.src='DOT_JEANS_CO_B2B_Project/assets/images/logo.png';">
              <span class="cc-logo-text">CROSS COUNTRY®</span>
            </a>

            <nav>
              <ul class="cc-nav-menu">
                <li><a href="#/" class="cc-nav-link ${this.currentRoute === 'home' ? 'active' : ''}">Home</a></li>
                <li class="cc-nav-item-dropdown">
                  <a href="#/products" class="cc-nav-link ${this.currentRoute === 'products' || this.currentRoute === 'category' ? 'active' : ''}">
                    Collections <span style="font-size:0.7rem; margin-left:2px;">&#9662;</span>
                  </a>
                  <div class="cc-dropdown-menu">
                    <a href="#/products" class="cc-dropdown-item">
                      <span>All Products</span>
                      <span class="count">${store.getActiveProducts().length}</span>
                    </a>
                    ${categories.map(c => `
                      <a href="#/category/${c.slug}" class="cc-dropdown-item">
                        <span>${c.category_name}</span>
                        <span class="count">${store.getProductsByCategory(c.slug).length}</span>
                      </a>
                    `).join('')}
                  </div>
                </li>
                <li><a href="#/products" class="cc-nav-link">New Arrivals</a></li>
                <li><a href="#/products" class="cc-nav-link">Best Sellers</a></li>
                <li><a href="#/wholesale" class="cc-nav-link ${this.currentRoute === 'wholesale' ? 'active' : ''}">Wholesale</a></li>
                <li><a href="#/about" class="cc-nav-link ${this.currentRoute === 'about' ? 'active' : ''}">About Us</a></li>
                <li><a href="#/contact" class="cc-nav-link ${this.currentRoute === 'contact' ? 'active' : ''}">Contact</a></li>
              </ul>
            </nav>

            <div class="cc-header-actions">
              <button class="cc-header-icon-btn" onclick="window.app.toggleSearch(true)" aria-label="Search Catalog" title="Search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>

              <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I would like to make a wholesale enquiry.')}" target="_blank" class="cc-header-wa-btn" aria-label="WhatsApp Enquiry">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
                </svg>
                <span>Enquiry</span>
              </a>

              <button class="cc-mobile-menu-btn" onclick="window.app.toggleMobileMenu()" aria-label="Toggle Navigation">
                &#9776;
              </button>
            </div>
          </div>

          <div id="ccMobileNav" style="display:none;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:12px; border-bottom:1px solid #e5e5e5;">
              <span style="font-family:var(--font-heading); font-weight:800; font-size:0.95rem; text-transform:uppercase; letter-spacing:0.08em; color:#171717;">CROSS COUNTRY® MENU</span>
              <button onclick="window.app.toggleMobileMenu(false)" style="font-size:1.8rem; line-height:1; color:#171717; padding:4px 8px;" aria-label="Close menu">&times;</button>
            </div>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:10px;">
              <li><a href="#/" onclick="window.app.toggleMobileMenu(false)" style="font-weight:700; text-transform:uppercase;">Home</a></li>
              <li><a href="#/products" onclick="window.app.toggleMobileMenu(false)" style="font-weight:700; text-transform:uppercase;">All Products (${store.getActiveProducts().length})</a></li>
              <li style="font-size:0.72rem; font-weight:700; color:#888; text-transform:uppercase; letter-spacing:0.08em; padding-top:8px;">Collections</li>
              <li><a href="#/category/jeans" onclick="window.app.toggleMobileMenu(false)">Jeans Pants (Wide &amp; Straight)</a></li>
              <li><a href="#/category/cargo-pants" onclick="window.app.toggleMobileMenu(false)">Cargo Pants</a></li>
              <li><a href="#/category/linen-pants" onclick="window.app.toggleMobileMenu(false)">Old Money Linen Pants</a></li>
              <li><a href="#/category/cotton-pants" onclick="window.app.toggleMobileMenu(false)">Cotton Pants &amp; Chinos</a></li>
              <li><a href="#/category/shorts" onclick="window.app.toggleMobileMenu(false)">Shorts</a></li>
              <li><a href="#/category/track-pants" onclick="window.app.toggleMobileMenu(false)">Track Pants</a></li>
              <li style="font-size:0.72rem; font-weight:700; color:#888; text-transform:uppercase; letter-spacing:0.08em; padding-top:8px;">Wholesale &amp; Company</li>
              <li><a href="#/wholesale" onclick="window.app.toggleMobileMenu(false)">Wholesale Information &amp; MOQ</a></li>
              <li><a href="#/about" onclick="window.app.toggleMobileMenu(false)">About Us</a></li>
              <li><a href="#/contact" onclick="window.app.toggleMobileMenu(false)">Contact Distribution Desk</a></li>
              <li><a href="#/privacy" onclick="window.app.toggleMobileMenu(false)">Privacy &amp; Terms</a></li>
              <li><a href="#/admin" onclick="window.app.toggleMobileMenu(false)" style="color:#777;">Admin Management Portal</a></li>
            </ul>
            <div style="margin-top:24px; padding-top:16px; border-top:1px solid #e5e5e5;">
              <a href="https://wa.me/918590853704?text=Hello%20Cross%20Country%20Team%2C%20I%20am%20enquiring%20about%20wholesale%20dealership." target="_blank" class="cc-btn-primary" style="width:100%; justify-content:center; padding:12px; font-size:0.8rem; background:#25D366; border-color:#25D366; color:#fff;" onclick="window.app.toggleMobileMenu(false)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/></svg>
                <span>WhatsApp Wholesale Hotline</span>
              </a>
            </div>
          </div>
        </header>
      `;
    }

    renderFooter() {
      return `
        <footer class="cc-footer">
          <div class="cc-container">
            <div class="cc-footer-grid">
              <div>
                <a href="#/" class="cc-logo-link">
                  <img src="assets/images/logo.png" alt="CROSS COUNTRY®" class="cc-logo-img" style="filter:grayscale(100%); opacity:0.85;" onerror="this.onerror=null; this.src='DOT_JEANS_CO_B2B_Project/assets/images/logo.png';">
                  <span class="cc-logo-text">CROSS COUNTRY®</span>
                </a>
                <p class="cc-footer-desc">
                  CROSS COUNTRY® — International Men's Clothing Wholesale &amp; Distribution. Supplying premium denim, linen trousers, utility cargos, and modern sportswear to multi-brand retail stores and fashion dealers across India.
                </p>
                <div style="margin-top:20px; font-size:0.85rem; color:#171717; font-weight:700;">
                  B2B Wholesale Hotline: <a href="https://wa.me/918590853704" target="_blank" style="text-decoration:underline;">+91 85908 53704</a>
                </div>
              </div>

              <div>
                <h4 class="cc-footer-col-title">Categories</h4>
                <ul class="cc-footer-links">
                  <li><a href="#/category/jeans">Jeans Pants (Wide &amp; Straight)</a></li>
                  <li><a href="#/category/cargo-pants">Utility Cargo Pants</a></li>
                  <li><a href="#/category/linen-pants">Old Money Linen Pants</a></li>
                  <li><a href="#/category/cotton-pants">Cotton Pants &amp; Chinos</a></li>
                  <li><a href="#/category/shorts">Premium Shorts</a></li>
                  <li><a href="#/category/track-pants">Athletic Track Pants</a></li>
                </ul>
              </div>

              <div>
                <h4 class="cc-footer-col-title">Wholesale &amp; Terms</h4>
                <ul class="cc-footer-links">
                  <li><a href="#/wholesale">Wholesale FAQ &amp; MOQ</a></li>
                  <li><a href="#/wholesale">Pack Ratio &amp; Sizes</a></li>
                  <li><a href="#/wholesale">Pan-India Cargo Dispatch</a></li>
                  <li><a href="#/wholesale">Retail Dealership Inquiry</a></li>
                  <li><a href="#/privacy">Privacy &amp; Trade Terms</a></li>
                  <li><a href="#/admin">Admin Login</a></li>
                </ul>
              </div>

              <div>
                <h4 class="cc-footer-col-title">Direct Contact</h4>
                <ul class="cc-footer-links">
                  <li><span>Email: <a href="mailto:wholesale@crosscountryclothing.com">wholesale@crosscountryclothing.com</a></span></li>
                  <li><span>WhatsApp: <a href="https://wa.me/918590853704" target="_blank">+91 85908 53704</a></span></li>
                  <li><span>Hours: Mon – Sat (9:30 AM – 7:30 PM IST)</span></li>
                  <li><span>Distribution: Pan-India Logistics Support</span></li>
                </ul>
              </div>
            </div>

            <div class="cc-footer-bottom">
              <div>
                &copy; 2026 CROSS COUNTRY® Wholesale. All rights reserved. Strictly B2B wholesale platform.
              </div>
              <div>
                Designed for Professional Men's Clothing Retailers &amp; Distributors
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    renderFloatingWhatsApp() {
      return `
        <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I am looking for wholesale menswear collections. Please share your current catalogue.')}" target="_blank" class="cc-floating-wa" aria-label="Direct WhatsApp Wholesale Chat">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
          </svg>
          <span>Wholesale Chat</span>
        </a>
      `;
    }

    renderSearchModal() {
      return `
        <div id="ccSearchModal" class="cc-modal-backdrop" style="display:none;" onclick="if(event.target === this) window.app.toggleSearch(false)">
          <div class="cc-modal-card" style="max-width:650px;">
            <button class="cc-modal-close-btn" onclick="window.app.toggleSearch(false)">&times;</button>
            <h3 style="font-family:var(--font-heading); font-size:1.3rem; margin-bottom:16px; text-transform:uppercase;">Search Catalogue</h3>
            <input type="text" id="ccSearchModalInput" placeholder="Search by name, code (WIDE, OLD, STR), fabric, or fit..." style="width:100%; padding:14px 18px; border:1px solid #ccc; font-size:1rem; border-radius:2px; font-family:inherit; margin-bottom:20px;" oninput="window.app.handleLiveSearch(this.value)">
            <div id="ccSearchResults" style="max-height:360px; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
              <p style="color:#777; font-size:0.9rem;">Type above to search all active wholesale collections.</p>
            </div>
          </div>
        </div>
      `;
    }

    renderLightbox() {
      return `
        <div id="ccLightbox" class="cc-modal-backdrop" style="display:none;" onclick="if(event.target === this) window.app.closeLightbox()">
          <div style="position:relative; max-width:850px; max-height:90vh; display:flex; flex-direction:column; align-items:center;">
            <button onclick="window.app.closeLightbox()" style="position:absolute; top:-36px; right:0; color:#fff; font-size:2rem; line-height:1; cursor:pointer;">&times;</button>
            <img id="ccLightboxImg" src="" alt="Enlarged view" style="max-width:100%; max-height:80vh; object-fit:contain; border-radius:4px; box-shadow:0 10px 40px rgba(0,0,0,0.5);">
            <h4 id="ccLightboxTitle" style="color:#fff; font-family:var(--font-heading); margin-top:14px; font-size:1.1rem; text-align:center;">CROSS COUNTRY®</h4>
          </div>
        </div>
      `;
    }

    handleLiveSearch(query) {
      const container = document.getElementById('ccSearchResults');
      if (!container) return;

      const q = (query || '').trim().toLowerCase();
      if (!q) {
        container.innerHTML = '<p style="color:#777; font-size:0.9rem;">Type above to search all active wholesale collections.</p>';
        return;
      }

      const matches = store.getActiveProducts().filter(p => {
        return (
          p.product_name.toLowerCase().indexOf(q) !== -1 ||
          p.product_code.toLowerCase().indexOf(q) !== -1 ||
          (p.category_name && p.category_name.toLowerCase().indexOf(q) !== -1) ||
          p.fabric.toLowerCase().indexOf(q) !== -1 ||
          p.fit_type.toLowerCase().indexOf(q) !== -1
        );
      });

      if (matches.length === 0) {
        container.innerHTML = '<p style="color:#777; font-size:0.9rem;">No products found matching "<strong>' + query + '</strong>".</p>';
        return;
      }

      container.innerHTML = matches.map(p => `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border:1px solid #e5e5e5; border-radius:3px; background:#fafafa; cursor:pointer;" onclick="window.app.toggleSearch(false); window.location.hash='#/product/${p.slug}';">
          <div style="display:flex; align-items:center; gap:12px;">
            <img src="${p.images && p.images[0] ? p.images[0] : 'assets/images/category-jeans.jpg'}" alt="${p.product_name}" style="width:40px; height:50px; object-fit:cover; border-radius:2px;">
            <div>
              <div style="font-weight:700; font-size:0.9rem;">${p.product_name}</div>
              <div style="font-size:0.75rem; color:#777;">Code: <strong>${p.product_code}</strong> • Pack: ${p.moq}</div>
            </div>
          </div>
          <div style="font-family:var(--font-heading); font-size:0.75rem; font-weight:700; text-transform:uppercase; color:#171717;">
            View &rarr;
          </div>
        </div>
      `).join('');
    }

    renderProductCard(p) {
      const primaryImg = (p.images && p.images[0]) || 'assets/images/category-jeans.jpg';
      return `
        <div class="cc-product-card" data-id="${p.id}">
          <div class="cc-product-media" onclick="window.location.hash='#/product/${p.slug}'">
            <div class="cc-product-badges">
              ${p.is_new_arrival ? '<span class="cc-badge cc-badge-new">New Arrival</span>' : ''}
              ${p.is_best_seller ? '<span class="cc-badge cc-badge-bestseller">Best Seller</span>' : ''}
              <span class="cc-badge cc-badge-wholesale">Wholesale Only</span>
            </div>
            <img src="${primaryImg}" alt="${p.product_name}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/category-wide-leg.jpg';">
          </div>

          <div class="cc-product-body">
            <div class="cc-product-top-row">
              <span class="cc-product-category">${p.category_name || p.category_slug}</span>
              <span class="cc-product-code">CODE: ${p.product_code}</span>
            </div>

            <h3 class="cc-product-name" onclick="window.location.hash='#/product/${p.slug}'" style="cursor:pointer;">
              ${p.product_name}
            </h3>

            <div class="cc-product-specs-box">
              <div class="spec-row">
                <span class="spec-label">Pack:</span>
                <span class="spec-val">${p.moq}</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Sizes:</span>
                <span class="spec-val">${Array.isArray(p.sizes) ? p.sizes.join(', ') : p.sizes}</span>
              </div>
            </div>

            <div class="cc-product-colours">
              ${(p.colours || []).slice(0, 4).map(c => `
                <span class="cc-color-dot" style="background-color:${c.hex};" title="${c.name}"></span>
              `).join('')}
              <span class="cc-color-label">${p.colours && p.colours.length > 1 ? p.colours.length + ' Shades' : '1 Shade'}</span>
            </div>

            <div class="cc-product-actions">
              <a href="#/product/${p.slug}" class="cc-btn-details">
                <span>View Details</span>
                <span>&rarr;</span>
              </a>
              <button class="cc-btn-quick-wa" onclick="window.app.sendQuickCardEnquiry('${p.id}', event)">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
                </svg>
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    renderHomePage() {
      const categories = store.getActiveCategories();
      const newArrivals = store.getNewArrivals();
      const bestSellers = store.getBestSellers();

      return `
        <!-- HERO SECTION -->
        <section class="cc-hero-section">
          <div class="cc-container cc-hero-inner">
            <div class="cc-hero-content">
              <div class="cc-hero-badge">
                <span class="cc-hero-badge-dot"></span>
                <span>B2B Wholesale &amp; Distribution</span>
              </div>
              <h1 class="cc-hero-title">BUILT FOR EVERYDAY STYLE.</h1>
              <p class="cc-hero-subtext">
                Discover contemporary menswear collections crafted for modern retail businesses. Premium fabrics, verified sizing runs, and dependable nationwide dispatch.
              </p>
              <div class="cc-hero-actions">
                <a href="#/products" class="cc-btn-primary">
                  <span>EXPLORE COLLECTION</span>
                  <span>&rarr;</span>
                </a>
                <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I would like to make a wholesale enquiry for my store.')}" target="_blank" class="cc-btn-secondary">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
                  </svg>
                  <span>WHOLESALE ENQUIRY</span>
                </a>
              </div>
            </div>

            <div class="cc-hero-media">
              <img src="assets/images/banner-1.jpg" alt="CROSS COUNTRY Editorial Denim" class="cc-hero-img" onerror="this.onerror=null; this.src='assets/images/wide-leg-photo-1.jpg';">
            </div>
          </div>
        </section>

        <!-- CATEGORY SECTION -->
        <section class="cc-section">
          <div class="cc-container">
            <div class="cc-section-header">
              <div>
                <span class="cc-section-overline">SHOP BY CATEGORY</span>
                <h2 class="cc-section-title">Explore Our Categories</h2>
              </div>
              <a href="#/products" class="cc-view-all-link">
                <span>View All Categories</span>
                <span>&rarr;</span>
              </a>
            </div>

            <div class="cc-category-grid">
              ${categories.map(cat => `
                <a href="#/category/${cat.slug}" class="cc-category-card">
                  <div class="cc-category-media">
                    <img src="${cat.category_image}" alt="${cat.category_name}" onerror="this.onerror=null; this.src='assets/images/category-jeans.jpg';">
                  </div>
                  <div class="cc-category-info">
                    <h3 class="cc-category-name">${cat.category_name}</h3>
                    <span class="cc-category-cta">Explore &rarr;</span>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </section>

        <!-- NEW ARRIVALS -->
        <section class="cc-section cc-section-light">
          <div class="cc-container">
            <div class="cc-section-header">
              <div>
                <span class="cc-section-overline">FRESH PRODUCTION RUNS</span>
                <h2 class="cc-section-title">New Arrivals</h2>
              </div>
              <a href="#/products" class="cc-view-all-link">
                <span>View Full Catalogue</span>
                <span>&rarr;</span>
              </a>
            </div>

            <div class="cc-product-grid">
              ${newArrivals.slice(0, 4).map(p => this.renderProductCard(p)).join('')}
            </div>
          </div>
        </section>

        <!-- BRAND INTRODUCTION -->
        <section class="cc-brand-intro-section">
          <div class="cc-container cc-brand-intro-wrap">
            <span class="cc-section-overline" style="color:var(--cc-text-muted);">THE CROSS COUNTRY HERITAGE</span>
            <h2 class="cc-brand-intro-headline">MORE THAN CLOTHING. A STANDARD OF STYLE.</h2>
            <p class="cc-brand-intro-text">
              CROSS COUNTRY® is an established B2B menswear manufacturing and distribution brand. Every piece in our collection—from rigid ring-spun selvedge denim to Old Money tailored linen trousers—is engineered for retail longevity, consistent sizing proportions, and maximum customer satisfaction in modern multi-brand clothing stores.
            </p>

            <div class="cc-stats-grid">
              <div>
                <div class="cc-stat-num">100%</div>
                <div class="cc-stat-label">Wholesale Only</div>
              </div>
              <div>
                <div class="cc-stat-num">1 SET</div>
                <div class="cc-stat-label">Low MOQ Test Orders</div>
              </div>
              <div>
                <div class="cc-stat-num">24-48H</div>
                <div class="cc-stat-label">Pan-India Dispatch</div>
              </div>
              <div>
                <div class="cc-stat-num">500+</div>
                <div class="cc-stat-label">Retail Store Partners</div>
              </div>
            </div>
          </div>
        </section>

        <!-- BEST SELLERS -->
        <section class="cc-section">
          <div class="cc-container">
            <div class="cc-section-header">
              <div>
                <span class="cc-section-overline">PROVEN RETAIL PERFORMERS</span>
                <h2 class="cc-section-title">Best Sellers</h2>
              </div>
              <a href="#/products" class="cc-view-all-link">
                <span>View All Best Sellers</span>
                <span>&rarr;</span>
              </a>
            </div>

            <div class="cc-product-grid">
              ${bestSellers.slice(0, 4).map(p => this.renderProductCard(p)).join('')}
            </div>
          </div>
        </section>

        <!-- WHOLESALE CALL TO ACTION -->
        <section class="cc-wholesale-section">
          <div class="cc-container cc-wholesale-box">
            <h2 class="cc-wholesale-title">YOUR NEXT BESTSELLER STARTS HERE.</h2>
            <p class="cc-wholesale-subtext">
              Explore our collections and connect with our dedicated wholesale distribution desk. Get instant pack pricing, size ratio details, and cargo dispatch estimates.
            </p>
            <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I would like to connect with your wholesale desk regarding dealership availability.')}" target="_blank" class="cc-btn-wa-large">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
              </svg>
              <span>ENQUIRE ON WHATSAPP</span>
            </a>
          </div>
        </section>
      `;
    }

    renderAllProductsPage() {
      const categories = store.getActiveCategories();
      let products = store.getActiveProducts();

      if (this.categoryFilter !== 'all') {
        products = products.filter(p => p.category_slug === this.categoryFilter);
      }

      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        products = products.filter(p =>
          p.product_name.toLowerCase().indexOf(q) !== -1 ||
          p.product_code.toLowerCase().indexOf(q) !== -1 ||
          p.fabric.toLowerCase().indexOf(q) !== -1
        );
      }

      if (this.sortOption === 'newest') {
        products = [...products].sort((a, b) => (b.is_new_arrival ? 1 : 0) - (a.is_new_arrival ? 1 : 0));
      } else if (this.sortOption === 'name-asc') {
        products = [...products].sort((a, b) => a.product_name.localeCompare(b.product_name));
      } else if (this.sortOption === 'code-asc') {
        products = [...products].sort((a, b) => a.product_code.localeCompare(b.product_code));
      }

      return `
        <div class="cc-container" style="padding-top:40px; padding-bottom:80px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>All Wholesale Products</span>
          </div>

          <div style="margin-bottom:32px;">
            <h1 style="font-family:var(--font-heading); font-size:2.4rem; text-transform:uppercase; margin-bottom:8px;">
              Wholesale Product Catalogue
            </h1>
            <p style="color:#777; font-size:1rem;">
              Showing verified production runs available for retailer bulk ordering. Packaged in assorted size sets.
            </p>
          </div>

          <!-- Filters & Search Toolbar -->
          <div style="background:#f5f5f5; border:1px solid #e5e5e5; border-radius:4px; padding:16px 20px; margin-bottom:36px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button onclick="window.app.setCategoryFilter('all')" style="padding:7px 14px; font-size:0.78rem; font-weight:700; text-transform:uppercase; border-radius:2px; ${this.categoryFilter === 'all' ? 'background:#171717; color:#fff;' : 'background:#fff; color:#171717; border:1px solid #ddd;'}">
                All (${store.getActiveProducts().length})
              </button>
              ${categories.map(c => `
                <button onclick="window.app.setCategoryFilter('${c.slug}')" style="padding:7px 14px; font-size:0.78rem; font-weight:700; text-transform:uppercase; border-radius:2px; ${this.categoryFilter === c.slug ? 'background:#171717; color:#fff;' : 'background:#fff; color:#171717; border:1px solid #ddd;'}">
                  ${c.category_name} (${store.getProductsByCategory(c.slug).length})
                </button>
              `).join('')}
            </div>

            <div style="display:flex; align-items:center; gap:12px;">
              <input type="text" placeholder="Filter by keyword..." value="${this.searchQuery}" oninput="window.app.setSearchQuery(this.value)" style="padding:8px 12px; border:1px solid #ccc; font-size:0.82rem; border-radius:2px; font-family:inherit;">
              <select onchange="window.app.setSortOption(this.value)" style="padding:8px 12px; border:1px solid #ccc; font-size:0.82rem; border-radius:2px; font-family:inherit; background:#fff;">
                <option value="featured" ${this.sortOption === 'featured' ? 'selected' : ''}>Featured</option>
                <option value="newest" ${this.sortOption === 'newest' ? 'selected' : ''}>New Arrivals</option>
                <option value="name-asc" ${this.sortOption === 'name-asc' ? 'selected' : ''}>Product Name A-Z</option>
                <option value="code-asc" ${this.sortOption === 'code-asc' ? 'selected' : ''}>Product Code A-Z</option>
              </select>
            </div>
          </div>

          ${products.length > 0 ? `
            <div class="cc-product-grid">
              ${products.map(p => this.renderProductCard(p)).join('')}
            </div>
          ` : `
            <div style="text-align:center; padding:80px 20px; background:#fafafa; border:1px solid #e5e5e5; border-radius:4px;">
              <h3 style="font-family:var(--font-heading); font-size:1.5rem; margin-bottom:8px;">No Products Found</h3>
              <p style="color:#777; margin-bottom:20px;">Try adjusting your search query or category filter.</p>
              <button onclick="window.app.resetFilters()" class="cc-btn-primary">Reset Filters</button>
            </div>
          `}
        </div>
      `;
    }

    setCategoryFilter(slug) {
      this.categoryFilter = slug;
      this.render();
    }

    setSearchQuery(query) {
      this.searchQuery = query;
      this.render();
    }

    setSortOption(sort) {
      this.sortOption = sort;
      this.render();
    }

    resetFilters() {
      this.categoryFilter = 'all';
      this.searchQuery = '';
      this.sortOption = 'featured';
      this.render();
    }

    renderCategoryPage(slug) {
      const category = store.getCategories().find(c => c.slug === slug);
      const products = store.getProductsByCategory(slug);

      if (!category) {
        return `
          <div class="cc-container" style="padding:100px 0; text-align:center;">
            <h2 style="font-family:var(--font-heading); font-size:2rem; margin-bottom:12px;">Category Not Found</h2>
            <p style="color:#777; margin-bottom:24px;">The requested product category does not exist.</p>
            <a href="#/products" class="cc-btn-primary">View All Products</a>
          </div>
        `;
      }

      return `
        <div class="cc-container" style="padding-top:40px; padding-bottom:80px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products">Collections</a>
            <span>/</span>
            <span>${category.category_name}</span>
          </div>

          <div style="background:var(--cc-light-grey); border:1px solid var(--cc-border-grey); border-radius:4px; padding:40px; margin-bottom:48px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:24px;">
            <div style="max-width:620px;">
              <span class="cc-section-overline">WHOLESALE CATEGORY</span>
              <h1 style="font-family:var(--font-heading); font-size:2.6rem; text-transform:uppercase; margin-bottom:12px;">
                ${category.category_name}
              </h1>
              <p style="color:#666; font-size:1.05rem; line-height:1.6;">
                ${category.description}
              </p>
            </div>
            <div>
              <span style="font-family:var(--font-heading); font-size:0.85rem; font-weight:700; text-transform:uppercase; background:#fff; border:1px solid #ccc; padding:10px 18px; border-radius:2px;">
                ${products.length} Designs in Collection
              </span>
            </div>
          </div>

          ${products.length > 0 ? `
            <div class="cc-product-grid">
              ${products.map(p => this.renderProductCard(p)).join('')}
            </div>
          ` : `
            <div style="text-align:center; padding:60px 20px; background:#fafafa; border:1px solid #e5e5e5; border-radius:4px;">
              <p style="color:#777;">New designs currently in production for this category. Contact our wholesale desk for upcoming catalog drops.</p>
            </div>
          `}
        </div>
      `;
    }

    renderProductDetailPage(slug) {
      const product = store.getProductBySlug(slug);

      if (!product) {
        return `
          <div class="cc-container" style="padding:100px 0; text-align:center;">
            <h2 style="font-family:var(--font-heading); font-size:2rem; margin-bottom:12px;">Product Not Found</h2>
            <p style="color:#777; margin-bottom:24px;">The requested wholesale product could not be located.</p>
            <a href="#/products" class="cc-btn-primary">Browse All Products</a>
          </div>
        `;
      }

      const images = (product.images && product.images.length > 0) ? product.images : ['assets/images/category-jeans.jpg'];
      const activeImg = images[this.activeGalleryIndex] || images[0];
      const related = store.getRelatedProducts(product.id, product.category_id, 4);

      return `
        <div class="cc-container cc-details-page">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/products">Collections</a>
            <span>/</span>
            <a href="#/category/${product.category_slug}">${product.category_name || product.category_slug}</a>
            <span>/</span>
            <span>${product.product_name}</span>
          </div>

          <div class="cc-details-grid">
            <div class="cc-gallery-col">
              <div class="cc-main-image-wrap" onclick="window.app.openLightbox('${activeImg}', '${product.product_name}')">
                <img id="ccMainDisplayImg" src="${activeImg}" alt="${product.product_name}" class="cc-main-image" onerror="this.onerror=null; this.src='assets/images/category-wide-leg.jpg';">
                <span class="cc-zoom-hint">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                  Click to Enlarge
                </span>
              </div>

              ${images.length > 1 ? `
                <div class="cc-thumbs-row">
                  ${images.map((img, idx) => `
                    <div class="cc-thumb-item ${idx === this.activeGalleryIndex ? 'active' : ''}" onclick="window.app.setActiveGallery(${idx})">
                      <img src="${img}" alt="Angle ${idx + 1}" onerror="this.onerror=null; this.src='assets/images/category-jeans.jpg';">
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="cc-info-col">
              <div class="cc-details-brand-row">
                <span class="cc-details-brand-name">CROSS COUNTRY® WHOLESALE</span>
                <span class="cc-code-pill">CODE: ${product.product_code}</span>
              </div>

              <h1 class="cc-details-title">${product.product_name}</h1>

              <div class="cc-details-badge-row">
                ${product.is_new_arrival ? '<span class="cc-badge cc-badge-new">New Arrival</span>' : ''}
                ${product.is_best_seller ? '<span class="cc-badge cc-badge-bestseller">Best Seller</span>' : ''}
                <span class="cc-badge cc-badge-wholesale">Wholesale Only</span>
                <span class="cc-badge" style="background:#e8f5e9; color:#2e7d32; font-weight:700;">${product.stock_status || 'In Stock'}</span>
              </div>

              <p class="cc-details-desc">
                ${product.description}
              </p>

              <div class="cc-picker-block">
                <div class="cc-picker-header">
                  <span>Select Colour Wash</span>
                  <span class="cc-picker-selected">${this.selectedColor}</span>
                </div>
                <div class="cc-colour-options">
                  ${(product.colours || []).map(c => `
                    <button type="button" class="cc-colour-btn ${this.selectedColor === c.name ? 'active' : ''}" onclick="window.app.setSelectedColor('${c.name}')">
                      <span class="cc-colour-btn-swatch" style="background-color:${c.hex};"></span>
                      <span>${c.name}</span>
                    </button>
                  `).join('')}
                </div>
              </div>

              <div class="cc-picker-block">
                <div class="cc-picker-header">
                  <span>Available Sizes (Assorted in 1 Set)</span>
                  <span class="cc-picker-selected">Assorted Ratio</span>
                </div>
                <div class="cc-size-options">
                  ${(product.sizes || []).map(s => `
                    <button type="button" class="cc-size-btn ${this.selectedSize === s ? 'active' : ''}" onclick="window.app.setSelectedSize('${s}')">
                      ${s}
                    </button>
                  `).join('')}
                </div>
                <div style="font-size:0.75rem; color:#777; margin-top:8px;">
                  * Standard wholesale orders are packed in assorted sets containing balanced ratios across sizes.
                </div>
              </div>

              <div class="cc-picker-block">
                <div class="cc-picker-header">
                  <span>Order Quantity in Sets</span>
                  <span class="cc-picker-selected">Minimum Order: ${product.moq}</span>
                </div>
                <div class="cc-qty-row">
                  <button type="button" class="cc-qty-btn" onclick="window.app.setQuantity(Math.max(1, window.app.selectedQuantity - 1))">-</button>
                  <div class="cc-qty-display">${this.selectedQuantity} Set(s)</div>
                  <button type="button" class="cc-qty-btn" onclick="window.app.setQuantity(window.app.selectedQuantity + 1)">+</button>
                </div>
              </div>

              <div class="cc-enquiry-box">
                <div class="cc-enquiry-note">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  <span>No retail checkout. Direct wholesale order confirmation via WhatsApp.</span>
                </div>

                <button type="button" class="cc-btn-enquire-wa" onclick="window.app.sendEnquiry()">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/>
                  </svg>
                  <span>ENQUIRE ON WHATSAPP &rarr;</span>
                </button>
              </div>

              <div style="border-top:1px solid #e5e5e5; padding-top:24px;">
                <h3 style="font-family:var(--font-heading); font-size:1.05rem; text-transform:uppercase; margin-bottom:16px;">
                  Technical Garment Specifications
                </h3>
                <table class="cc-specs-table">
                  <tbody>
                    <tr><th>Product Code</th><td>${product.product_code}</td></tr>
                    <tr><th>Fabric Composition</th><td>${product.fabric}</td></tr>
                    <tr><th>Garment Fit</th><td>${product.fit_type}</td></tr>
                    <tr><th>Minimum Order (MOQ)</th><td>${product.moq}</td></tr>
                    <tr><th>Available Sizing</th><td>${Array.isArray(product.sizes) ? product.sizes.join(', ') : product.sizes}</td></tr>
                    <tr><th>Packaging Standard</th><td>Individual Polybagged &amp; Master Set Bundled</td></tr>
                    <tr><th>Dispatch Time</th><td>Same Day / 24-48 Hours from Central Warehouse</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          ${related.length > 0 ? `
            <div style="margin-top:90px; border-top:1px solid #e5e5e5; padding-top:60px;">
              <div class="cc-section-header">
                <div>
                  <span class="cc-section-overline">SIMILAR COLLECTIONS</span>
                  <h2 class="cc-section-title">Related Wholesale Products</h2>
                </div>
                <a href="#/category/${product.category_slug}" class="cc-view-all-link">
                  <span>View More in Category</span>
                  <span>&rarr;</span>
                </a>
              </div>
              <div class="cc-product-grid">
                ${related.map(p => this.renderProductCard(p)).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    setActiveGallery(idx) {
      this.activeGalleryIndex = idx;
      this.render();
    }

    setSelectedColor(name) {
      this.selectedColor = name;
      this.render();
    }

    setSelectedSize(size) {
      this.selectedSize = size;
      this.render();
    }

    setQuantity(qty) {
      this.selectedQuantity = qty;
      this.render();
    }

    renderAboutPage() {
      return `
        <div class="cc-container" style="padding-top:50px; padding-bottom:90px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>About Us</span>
          </div>

          <div style="max-width:820px; margin:0 auto 60px; text-align:center;">
            <span class="cc-section-overline">ABOUT CROSS COUNTRY®</span>
            <h1 style="font-family:var(--font-heading); font-size:3rem; text-transform:uppercase; margin-bottom:20px;">
              Built For Everyday Style.
            </h1>
            <p style="font-size:1.15rem; color:#666; line-height:1.8;">
              CROSS COUNTRY® is an international wholesale clothing brand engineered specifically for multi-brand retail shops, fashion boutiques, and wholesale distributors seeking enduring quality and reliable stock replenishment.
            </p>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; margin-bottom:80px;">
            <div>
              <h2 style="font-family:var(--font-heading); font-size:1.8rem; text-transform:uppercase; margin-bottom:16px;">
                Garment Engineering &amp; Fabric Precision
              </h2>
              <p style="color:#666; line-height:1.7; margin-bottom:16px;">
                From high-density 12.5oz rigid denim to structured 240 GSM linen blends, our design studio focuses on fabric durability, seam integrity, and authentic washing techniques. Every garment is rigorously tested for shrinkage and color fastness before bulk production runs.
              </p>
              <p style="color:#666; line-height:1.7;">
                Unlike consumer-oriented fast fashion brands, CROSS COUNTRY® designs with retailer margins and repeat end-customer satisfaction at the center of every cut.
              </p>
            </div>
            <div>
              <img src="assets/images/banner-2.jpg" alt="Cross Country Craftsmanship" style="border-radius:4px; box-shadow:var(--shadow-card); width:100%;" onerror="this.onerror=null; this.src='assets/images/category-straight-fit.jpg';">
            </div>
          </div>

          <div style="background:#f5f5f5; border:1px solid #e5e5e5; border-radius:4px; padding:60px 40px; text-align:center;">
            <h3 style="font-family:var(--font-heading); font-size:1.8rem; text-transform:uppercase; margin-bottom:12px;">
              Become a Registered Retail Partner
            </h3>
            <p style="color:#666; max-width:600px; margin:0 auto 24px;">
              Connect with our wholesale distribution manager to review current wholesale price lists, test sample packs, and territory exclusivity arrangements.
            </p>
            <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I would like to explore retailer partnership opportunities.')}" target="_blank" class="cc-btn-primary">
              <span>START WHOLESALE ENQUIRY</span>
              <span>&rarr;</span>
            </a>
          </div>
        </div>
      `;
    }

    renderWholesalePage() {
      return `
        <div class="cc-container" style="padding-top:50px; padding-bottom:90px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>Wholesale Information</span>
          </div>

          <div style="max-width:820px; margin:0 auto 60px; text-align:center;">
            <span class="cc-section-overline">COMMERCIAL TERMS &amp; ORDERING</span>
            <h1 style="font-family:var(--font-heading); font-size:3rem; text-transform:uppercase; margin-bottom:20px;">
              Wholesale Ordering Guide
            </h1>
            <p style="font-size:1.15rem; color:#666; line-height:1.8;">
              Everything retailer partners need to know about packaging, minimum order quantities (MOQ), payment terms, and pan-India dispatch logistics.
            </p>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:28px; margin-bottom:70px;">
            <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:32px;">
              <div style="font-family:var(--font-heading); font-size:1.8rem; font-weight:800; color:#171717; margin-bottom:10px;">01</div>
              <h3 style="font-family:var(--font-heading); font-size:1.2rem; text-transform:uppercase; margin-bottom:12px;">Minimum Order Quantity</h3>
              <p style="color:#666; font-size:0.9rem; line-height:1.7;">
                To make trial orders seamless for new boutiques, our MOQ starts at just <strong>1 Set (5 to 6 Pcs)</strong> per design. Bulk volume tiers receive additional tiered wholesale margins.
              </p>
            </div>

            <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:32px;">
              <div style="font-family:var(--font-heading); font-size:1.8rem; font-weight:800; color:#171717; margin-bottom:10px;">02</div>
              <h3 style="font-family:var(--font-heading); font-size:1.2rem; text-transform:uppercase; margin-bottom:12px;">Assorted Sizing Packs</h3>
              <p style="color:#666; font-size:0.9rem; line-height:1.7;">
                Each master set includes pre-packaged assorted sizing (e.g. 28, 30, 32, 34 or 30, 32, 34, 36) in standard commercial retail ratios, ensuring balanced inventory turnover.
              </p>
            </div>

            <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:32px;">
              <div style="font-family:var(--font-heading); font-size:1.8rem; font-weight:800; color:#171717; margin-bottom:10px;">03</div>
              <h3 style="font-family:var(--font-heading); font-size:1.2rem; text-transform:uppercase; margin-bottom:12px;">Fast Cargo Dispatch</h3>
              <p style="color:#666; font-size:0.9rem; line-height:1.7;">
                In-stock items ship within 24 to 48 business hours via trusted surface cargo, express air, and road transport logistics networks across all major Indian commercial hubs.
              </p>
            </div>
          </div>

          <div style="background:#171717; color:#fff; border-radius:4px; padding:50px; text-align:center;">
            <h2 style="font-family:var(--font-heading); font-size:2.2rem; text-transform:uppercase; margin-bottom:14px; color:#fff;">
              Ready to Order for Your Store?
            </h2>
            <p style="color:#bbb; max-width:640px; margin:0 auto 28px; line-height:1.7;">
              Connect directly with our WhatsApp wholesale team to receive wholesale catalog spreadsheets, sample pack booking, and invoice generation.
            </p>
            <a href="https://wa.me/918590853704?text=${encodeURIComponent('Hello Cross Country Team, I would like to place a wholesale order. Please share the current price sheet.')}" target="_blank" class="cc-btn-wa-large">
              <span>CONTACT WHOLESALE DESK (+91 85908 53704)</span>
            </a>
          </div>
        </div>
      `;
    }

    renderContactPage() {
      return `
        <div class="cc-container" style="padding-top:50px; padding-bottom:90px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>Contact Us</span>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:60px;">
            <div>
              <span class="cc-section-overline">GET IN TOUCH</span>
              <h1 style="font-family:var(--font-heading); font-size:2.8rem; text-transform:uppercase; margin-bottom:20px;">
                Wholesale Distribution Desk
              </h1>
              <p style="color:#666; font-size:1.05rem; line-height:1.7; margin-bottom:32px;">
                For bulk dealership bookings, order dispatches, export inquiries, and showroom visits, connect with our commercial team.
              </p>

              <div style="display:flex; flex-direction:column; gap:20px;">
                <div style="display:flex; align-items:flex-start; gap:16px;">
                  <div style="width:40px; height:40px; background:#f5f5f5; border:1px solid #e5e5e5; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c.969.541 1.807.828 2.806.828 3.182 0 5.768-2.587 5.768-5.767 0-3.18-2.586-5.766-5.768-5.766zm3.385 8.163c-.144.405-.837.774-1.17.825-.311.048-.71.077-2.072-.486-1.635-.678-2.686-2.348-2.768-2.457-.082-.109-.661-.88-.661-1.677 0-.797.419-1.189.569-1.352.15-.163.328-.204.437-.204.109 0 .219.001.315.006.101.005.236-.039.369.28.144.348.492 1.2.535 1.288.043.088.072.191.014.307-.058.116-.087.189-.174.29-.087.101-.183.226-.262.304-.087.086-.177.179-.076.353.101.174.45 1.054 1.34 1.848.71.633 1.309.829 1.493.916.184.087.291.073.399-.051.109-.124.465-.541.589-.726.124-.185.247-.154.415-.093.167.062 1.062.5 1.244.591.182.091.304.135.348.212.044.077.044.448-.1 1.025z"/></svg>
                  </div>
                  <div>
                    <h4 style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase;">WhatsApp Wholesale Hotline</h4>
                    <p style="color:#666; font-size:0.9rem;"><a href="https://wa.me/918590853704" target="_blank" style="text-decoration:underline; font-weight:700;">+91 85908 53704</a></p>
                  </div>
                </div>

                <div style="display:flex; align-items:flex-start; gap:16px;">
                  <div style="width:40px; height:40px; background:#f5f5f5; border:1px solid #e5e5e5; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div>
                    <h4 style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase;">Commercial Email</h4>
                    <p style="color:#666; font-size:0.9rem;"><a href="mailto:wholesale@crosscountryclothing.com">wholesale@crosscountryclothing.com</a></p>
                  </div>
                </div>

                <div style="display:flex; align-items:flex-start; gap:16px;">
                  <div style="width:40px; height:40px; background:#f5f5f5; border:1px solid #e5e5e5; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <h4 style="font-family:var(--font-heading); font-size:0.9rem; text-transform:uppercase;">Business Hours</h4>
                    <p style="color:#666; font-size:0.9rem;">Monday – Saturday: 9:30 AM to 7:30 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:40px; box-shadow:var(--shadow-card);">
              <h3 style="font-family:var(--font-heading); font-size:1.3rem; text-transform:uppercase; margin-bottom:8px;">
                Send Wholesale Inquiry
              </h3>
              <p style="color:#777; font-size:0.85rem; margin-bottom:24px;">
                Fill in your retail store details and submit directly via WhatsApp.
              </p>

              <form onsubmit="window.app.handleContactSubmit(event)">
                <div style="margin-bottom:16px;">
                  <label style="display:block; font-size:0.78rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Store / Business Name *</label>
                  <input type="text" id="contactStoreName" required placeholder="e.g. Metro Fashion Boutique" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                  <div>
                    <label style="display:block; font-size:0.78rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Contact Person *</label>
                    <input type="text" id="contactPerson" required placeholder="Your Name" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
                  </div>
                  <div>
                    <label style="display:block; font-size:0.78rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">City / State *</label>
                    <input type="text" id="contactCity" required placeholder="e.g. Mumbai, Maharashtra" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
                  </div>
                </div>

                <div style="margin-bottom:16px;">
                  <label style="display:block; font-size:0.78rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Interested Collections</label>
                  <input type="text" id="contactInterest" placeholder="e.g. Wide Leg Jeans, Old Money Linen, Cargos" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
                </div>

                <div style="margin-bottom:24px;">
                  <label style="display:block; font-size:0.78rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Requirement Message</label>
                  <textarea id="contactMessage" rows="3" placeholder="Please share current MOQ, wholesale price list, and sample set options." style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;"></textarea>
                </div>

                <button type="submit" class="cc-btn-primary" style="width:100%; justify-content:center;">
                  <span>SUBMIT VIA WHATSAPP</span>
                  <span>&rarr;</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    handleContactSubmit(event) {
      event.preventDefault();
      const storeName = (document.getElementById('contactStoreName') && document.getElementById('contactStoreName').value) || 'Retailer';
      const person = (document.getElementById('contactPerson') && document.getElementById('contactPerson').value) || 'Buyer';
      const city = (document.getElementById('contactCity') && document.getElementById('contactCity').value) || 'India';
      const interest = (document.getElementById('contactInterest') && document.getElementById('contactInterest').value) || 'General Collection';
      const msg = (document.getElementById('contactMessage') && document.getElementById('contactMessage').value) || 'Please share catalogue and wholesale rates.';

      const text = "Hello Cross Country Team,\n\nI would like to enquire about wholesale collections for our store.\n\nStore Name: " + storeName + "\nContact Person: " + person + "\nLocation: " + city + "\nInterested In: " + interest + "\n\nMessage: " + msg + "\n\nThank you.";
      const url = "https://wa.me/918590853704?text=" + encodeURIComponent(text);
      window.open(url, '_blank');
    }

    renderPrivacyPage() {
      return `
        <div class="cc-container" style="padding-top:50px; padding-bottom:90px; max-width:860px;">
          <div class="cc-breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>Privacy &amp; Trade Terms</span>
          </div>

          <h1 style="font-family:var(--font-heading); font-size:2.5rem; text-transform:uppercase; margin-bottom:24px;">
            Privacy Policy &amp; Wholesale Terms
          </h1>

          <div style="color:#555; line-height:1.8; font-size:0.95rem; display:flex; flex-direction:column; gap:24px;">
            <section>
              <h2 style="font-family:var(--font-heading); font-size:1.2rem; color:#171717; margin-bottom:8px;">1. Commercial Scope</h2>
              <p>
                CROSS COUNTRY® operates strictly as a business-to-business (B2B) wholesale apparel manufacturing and distribution organization. This website serves as a trade catalogue for verified retail clothing store owners, distributors, and registered resellers.
              </p>
            </section>

            <section>
              <h2 style="font-family:var(--font-heading); font-size:1.2rem; color:#171717; margin-bottom:8px;">2. Confidentiality of Wholesale Pricing</h2>
              <p>
                To protect the commercial margins and retail pricing power of our retail partners, wholesale prices are strictly confidential and shared only upon direct verified commercial communication through our official WhatsApp wholesale desk (+91 85908 53704).
              </p>
            </section>

            <section>
              <h2 style="font-family:var(--font-heading); font-size:1.2rem; color:#171717; margin-bottom:8px;">3. Data Collection &amp; Use</h2>
              <p>
                Information provided via enquiries (including business names, delivery locations, and contact phone numbers) is used solely for order processing, logistics coordination, and sending inventory updates. We do not sell or trade partner information to third parties.
              </p>
            </section>

            <section>
              <h2 style="font-family:var(--font-heading); font-size:1.2rem; color:#171717; margin-bottom:8px;">4. Packaging &amp; Inspection</h2>
              <p>
                All products undergo rigorous pre-shipment quality control. In the unlikely event of factory stitching defects or transit damage, notification must be submitted with photographic evidence to our wholesale desk within 48 hours of cargo receipt.
              </p>
            </section>
          </div>
        </div>
      `;
    }

    renderAdminLogin() {
      return `
        <div class="cc-container" style="padding:100px 0; max-width:440px;">
          <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:36px; box-shadow:var(--shadow-card);">
            <div style="text-align:center; margin-bottom:28px;">
              <span class="cc-section-overline">PROTECTED ACCESS</span>
              <h2 style="font-family:var(--font-heading); font-size:1.6rem; text-transform:uppercase;">Admin Portal</h2>
              <p style="color:#777; font-size:0.85rem; margin-top:4px;">Sign in to manage products, categories, and inventory</p>
            </div>

            <form onsubmit="window.app.handleAdminLogin(event)">
              <div style="margin-bottom:16px;">
                <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Admin Email</label>
                <input type="email" id="adminEmail" required value="admin@crosscountry.com" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
              </div>

              <div style="margin-bottom:24px;">
                <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:6px;">Password</label>
                <input type="password" id="adminPass" required value="CrossCountry@2026" style="width:100%; padding:12px; border:1px solid #ccc; font-size:0.9rem; border-radius:2px; font-family:inherit;">
              </div>

              <button type="submit" class="cc-btn-primary" style="width:100%; justify-content:center;">
                <span>SIGN IN TO DASHBOARD</span>
                <span>&rarr;</span>
              </button>
            </form>

            <div style="margin-top:20px; font-size:0.75rem; color:#888; text-align:center;">
              Default Credentials: <strong>admin@crosscountry.com</strong> / <strong>CrossCountry@2026</strong>
            </div>
          </div>
        </div>
      `;
    }

    handleAdminLogin(e) {
      e.preventDefault();
      const email = document.getElementById('adminEmail') && document.getElementById('adminEmail').value;
      const pass = document.getElementById('adminPass') && document.getElementById('adminPass').value;
      const res = store.adminLogin(email, pass);
      if (res.success) {
        this.showToast('Admin authenticated successfully.');
        this.navigateTo('#/admin');
      } else {
        alert(res.message);
      }
    }

    handleAdminLogout() {
      store.adminLogout();
      this.showToast('Logged out of Admin Portal.');
      this.navigateTo('#/admin/login');
    }

    renderAdminDashboard() {
      if (!store.isAdminLoggedIn()) {
        this.navigateTo('#/admin/login');
        return '';
      }

      const products = store.getProducts();
      const categories = store.getCategories();
      const activeCount = products.filter(p => p.is_active).length;
      const outOfStockCount = products.filter(p => p.stock_status === 'Out of Stock').length;
      const newArrivalsCount = products.filter(p => p.is_new_arrival).length;

      return `
        <div class="cc-admin-wrap">
          <div class="cc-container">
            <div class="cc-admin-header">
              <div>
                <span class="cc-section-overline">CROSS COUNTRY® PORTAL</span>
                <h1 style="font-family:var(--font-heading); font-size:2rem; text-transform:uppercase;">
                  B2B Management Dashboard
                </h1>
              </div>
              <div style="display:flex; gap:12px;">
                <button onclick="window.app.openAddProductModal()" class="cc-btn-primary">
                  <span>+ ADD NEW PRODUCT</span>
                </button>
                <button onclick="window.app.handleAdminLogout()" class="cc-btn-secondary">
                  <span>LOGOUT</span>
                </button>
              </div>
            </div>

            <div class="cc-admin-stats-grid">
              <div class="cc-admin-stat-card">
                <span class="cc-admin-stat-val">${products.length}</span>
                <span class="cc-admin-stat-title">Total Products</span>
              </div>
              <div class="cc-admin-stat-card">
                <span class="cc-admin-stat-val">${categories.length}</span>
                <span class="cc-admin-stat-title">Total Categories</span>
              </div>
              <div class="cc-admin-stat-card">
                <span class="cc-admin-stat-val" style="color:#2e7d32;">${activeCount}</span>
                <span class="cc-admin-stat-title">Active Products</span>
              </div>
              <div class="cc-admin-stat-card">
                <span class="cc-admin-stat-val" style="color:#c62828;">${outOfStockCount}</span>
                <span class="cc-admin-stat-title">Out of Stock</span>
              </div>
              <div class="cc-admin-stat-card">
                <span class="cc-admin-stat-val" style="color:#1565c0;">${newArrivalsCount}</span>
                <span class="cc-admin-stat-title">New Arrivals</span>
              </div>
            </div>

            <div style="background:#fff; border:1px solid #e5e5e5; border-radius:4px; padding:18px 24px; margin-bottom:32px; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong>Backend Sync Status:</strong>
                <span style="color:#2e7d32; font-weight:700; margin-left:8px;">● Reactive Store Active (LocalStorage + Supabase Schema Ready)</span>
                <div style="font-size:0.75rem; color:#777; margin-top:4px;">
                  All product edits, image links, stock toggles, and new arrivals persist automatically.
                </div>
              </div>
              <button onclick="window.app.resetStoreToDefault()" class="cc-btn-secondary" style="font-size:0.72rem; padding:8px 14px;">
                RESET DEMO DATA
              </button>
            </div>

            <div class="cc-admin-panel">
              <div style="padding:20px 24px; border-bottom:1px solid #e5e5e5; display:flex; justify-content:space-between; align-items:center;">
                <h3 style="font-family:var(--font-heading); font-size:1.1rem; text-transform:uppercase;">
                  Wholesale Product Inventory (${products.length})
                </h3>
              </div>

              <div style="overflow-x:auto;">
                <table class="cc-admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product &amp; Code</th>
                      <th>Category</th>
                      <th>Fabric &amp; Fit</th>
                      <th>MOQ</th>
                      <th>Status</th>
                      <th>Badges</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${products.map(p => `
                      <tr>
                        <td>
                          <img src="${(p.images && p.images[0]) || 'assets/images/category-jeans.jpg'}" alt="${p.product_name}" class="cc-admin-img-thumb" onerror="this.onerror=null; this.src='assets/images/category-jeans.jpg';">
                        </td>
                        <td>
                          <div style="font-weight:700; color:#171717;">${p.product_name}</div>
                          <div style="font-size:0.75rem; color:#777;">Code: <strong>${p.product_code}</strong></div>
                        </td>
                        <td>${p.category_name || p.category_slug}</td>
                        <td>
                          <div style="font-size:0.78rem;">${p.fabric}</div>
                          <div style="font-size:0.72rem; color:#777;">${p.fit_type}</div>
                        </td>
                        <td><strong>${p.moq}</strong></td>
                        <td>
                          <button onclick="window.app.toggleProductActive('${p.id}')" style="padding:4px 8px; font-size:0.7rem; font-weight:700; border-radius:2px; ${p.is_active ? 'background:#e8f5e9; color:#2e7d32;' : 'background:#ffebee; color:#c62828;'}">
                            ${p.is_active ? 'PUBLISHED' : 'UNPUBLISHED'}
                          </button>
                        </td>
                        <td>
                          <div style="display:flex; gap:4px; flex-wrap:wrap;">
                            ${p.is_new_arrival ? '<span style="font-size:0.65rem; background:#111; color:#fff; padding:2px 5px; border-radius:2px;">NEW</span>' : ''}
                            ${p.is_best_seller ? '<span style="font-size:0.65rem; background:#b39257; color:#fff; padding:2px 5px; border-radius:2px;">BEST</span>' : ''}
                          </div>
                        </td>
                        <td>
                          <div style="display:flex; gap:8px;">
                            <button onclick="window.app.openEditProductModal('${p.id}')" style="font-size:0.75rem; font-weight:700; color:#171717; text-decoration:underline;">Edit</button>
                            <button onclick="window.app.deleteProduct('${p.id}')" style="font-size:0.75rem; font-weight:700; color:#c62828; text-decoration:underline;">Delete</button>
                          </div>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <!-- Add/Edit Product Modal -->
        <div id="ccAdminProductModal" class="cc-modal-backdrop" style="display:none;" onclick="if(event.target === this) window.app.closeAdminModal()">
          <div class="cc-modal-card" style="max-width:700px;">
            <button class="cc-modal-close-btn" onclick="window.app.closeAdminModal()">&times;</button>
            <h2 id="ccAdminModalTitle" style="font-family:var(--font-heading); font-size:1.4rem; text-transform:uppercase; margin-bottom:20px;">Add Product</h2>

            <form id="ccAdminProductForm" onsubmit="window.app.handleSaveProduct(event)">
              <input type="hidden" id="adminProdId" value="">

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Product Name *</label>
                  <input type="text" id="adminProdName" required placeholder="e.g. Wide Leg Vintage Denim" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Product Code *</label>
                  <input type="text" id="adminProdCode" required placeholder="e.g. WIDE" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Category *</label>
                  <select id="adminProdCategory" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px; background:#fff;">
                    ${categories.map(c => `<option value="${c.id}" data-slug="${c.slug}">${c.category_name}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">MOQ Pack *</label>
                  <input type="text" id="adminProdMoq" required value="1 Set (6 Pcs)" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Fabric Details *</label>
                  <input type="text" id="adminProdFabric" required placeholder="e.g. 12.5oz Rigid Cotton Denim" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Fit Type *</label>
                  <input type="text" id="adminProdFit" required placeholder="e.g. Wide Leg Relaxed Fit" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
              </div>

              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Available Sizes (Comma separated)</label>
                  <input type="text" id="adminProdSizes" required value="28, 30, 32, 34" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px;">
                </div>
                <div>
                  <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Stock Status</label>
                  <select id="adminProdStock" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px; background:#fff;">
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Pre-Order">Pre-Order</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div style="margin-bottom:16px;">
                <label style="display:block; font-size:0.75rem; font-weight:700; text-transform:uppercase; margin-bottom:4px;">Description</label>
                <textarea id="adminProdDesc" rows="3" style="width:100%; padding:10px; border:1px solid #ccc; font-size:0.85rem; border-radius:2px; font-family:inherit;"></textarea>
              </div>

              <div style="display:flex; gap:24px; margin-bottom:24px;">
                <label style="display:flex; align-items:center; gap:8px; font-size:0.82rem; font-weight:700; cursor:pointer;">
                  <input type="checkbox" id="adminProdNewArrival">
                  <span>Mark as New Arrival</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; font-size:0.82rem; font-weight:700; cursor:pointer;">
                  <input type="checkbox" id="adminProdBestSeller">
                  <span>Mark as Best Seller</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; font-size:0.82rem; font-weight:700; cursor:pointer;">
                  <input type="checkbox" id="adminProdActive" checked>
                  <span>Active / Published</span>
                </label>
              </div>

              <div style="display:flex; justify-content:flex-end; gap:12px;">
                <button type="button" onclick="window.app.closeAdminModal()" class="cc-btn-secondary">Cancel</button>
                <button type="submit" class="cc-btn-primary">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    openAddProductModal() {
      const modal = document.getElementById('ccAdminProductModal');
      const title = document.getElementById('ccAdminModalTitle');
      const form = document.getElementById('ccAdminProductForm');
      if (!modal) return;

      if (title) title.textContent = 'Add New Product';
      if (form) form.reset();
      document.getElementById('adminProdId').value = '';
      modal.style.display = 'flex';
    }

    openEditProductModal(id) {
      const modal = document.getElementById('ccAdminProductModal');
      const title = document.getElementById('ccAdminModalTitle');
      const p = store.getProducts().find(item => item.id === id);
      if (!modal || !p) return;

      if (title) title.textContent = 'Edit Product: ' + p.product_name;
      document.getElementById('adminProdId').value = p.id;
      document.getElementById('adminProdName').value = p.product_name;
      document.getElementById('adminProdCode').value = p.product_code;
      document.getElementById('adminProdCategory').value = p.category_id;
      document.getElementById('adminProdMoq').value = p.moq;
      document.getElementById('adminProdFabric').value = p.fabric;
      document.getElementById('adminProdFit').value = p.fit_type;
      document.getElementById('adminProdSizes').value = Array.isArray(p.sizes) ? p.sizes.join(', ') : p.sizes;
      document.getElementById('adminProdStock').value = p.stock_status || 'In Stock';
      document.getElementById('adminProdDesc').value = p.description || '';
      document.getElementById('adminProdNewArrival').checked = Boolean(p.is_new_arrival);
      document.getElementById('adminProdBestSeller').checked = Boolean(p.is_best_seller);
      document.getElementById('adminProdActive').checked = Boolean(p.is_active);

      modal.style.display = 'flex';
    }

    closeAdminModal() {
      const modal = document.getElementById('ccAdminProductModal');
      if (modal) modal.style.display = 'none';
    }

    handleSaveProduct(e) {
      e.preventDefault();
      const id = document.getElementById('adminProdId').value;
      const catSelect = document.getElementById('adminProdCategory');
      const selectedOption = catSelect.options[catSelect.selectedIndex];

      const data = {
        product_name: document.getElementById('adminProdName').value.trim(),
        product_code: document.getElementById('adminProdCode').value.trim().toUpperCase(),
        category_id: catSelect.value,
        category_name: selectedOption.textContent,
        category_slug: selectedOption.getAttribute('data-slug') || 'jeans',
        moq: document.getElementById('adminProdMoq').value.trim(),
        fabric: document.getElementById('adminProdFabric').value.trim(),
        fit_type: document.getElementById('adminProdFit').value.trim(),
        sizes: document.getElementById('adminProdSizes').value.split(',').map(s => s.trim()).filter(Boolean),
        stock_status: document.getElementById('adminProdStock').value,
        description: document.getElementById('adminProdDesc').value.trim(),
        is_new_arrival: document.getElementById('adminProdNewArrival').checked,
        is_best_seller: document.getElementById('adminProdBestSeller').checked,
        is_active: document.getElementById('adminProdActive').checked,
        colours: [
          { name: 'Classic Black', hex: '#111111' },
          { name: 'Standard Wash', hex: '#4a6984' }
        ]
      };

      if (id) {
        store.updateProduct(id, data);
        this.showToast('Product updated successfully.');
      } else {
        store.addProduct(data);
        this.showToast('Product created successfully.');
      }

      this.closeAdminModal();
      this.render();
    }

    toggleProductActive(id) {
      const p = store.getProducts().find(item => item.id === id);
      if (p) {
        store.updateProduct(id, { is_active: !p.is_active });
        this.showToast('Product ' + (p.is_active ? 'unpublished' : 'published') + '.');
      }
    }

    deleteProduct(id) {
      if (confirm('Are you sure you want to delete this product from the wholesale catalogue?')) {
        store.deleteProduct(id);
        this.showToast('Product deleted.');
      }
    }

    resetStoreToDefault() {
      if (confirm('Reset catalogue data to original factory defaults?')) {
        store.resetToDefault();
        this.showToast('Catalogue reset to defaults.');
      }
    }
  }

  // Auto-boot on load
  document.addEventListener('DOMContentLoaded', function() {
    window.app = new App();
    window.app.init();
  });

  // If already loaded
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    if (!window.app) {
      window.app = new App();
      window.app.init();
    }
  }
})();
