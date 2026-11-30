// ==============================================================================
// CROSS COUNTRY® - B2B WHOLESALE SYSTEM TYPES
// ==============================================================================

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Category {
  id: string;
  category_name: string;
  slug: string;
  description: string;
  category_image: string;
  is_active: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  display_order: number;
  is_primary: boolean;
}

export interface Product {
  id: string;
  product_name: string;
  slug: string;
  product_code: string;
  category_id: string;
  category_slug?: string;
  category_name?: string;
  description: string;
  fabric: string;
  fit_type: string;
  sizes: string[];
  colours: ColorOption[];
  moq: string;
  stock_status: 'In Stock' | 'Low Stock' | 'Pre-Order' | 'Out of Stock';
  is_new_arrival: boolean;
  is_best_seller: boolean;
  is_active: boolean;
  images?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface WholesaleEnquiry {
  productName: string;
  productCode: string;
  category: string;
  selectedColour: string;
  selectedSizes: string[];
  quantity: string | number;
  fabric: string;
  fit: string;
  productUrl: string;
}

export interface AdminStats {
  totalProducts: number;
  totalCategories: number;
  activeProducts: number;
  outOfStockProducts: number;
  newArrivals: number;
}
