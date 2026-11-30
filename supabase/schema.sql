-- ==============================================================================
-- CROSS COUNTRY® - B2B WHOLESALE DATABASE SCHEMA (SUPABASE)
-- Brand: CROSS COUNTRY® (Men's Clothing Wholesale & Distribution)
-- WhatsApp Hotline: +91 8590853704
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. CATEGORIES TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.categories (
    id uuid primary key default uuid_generate_v4(),
    category_name text not null,
    slug text not null unique,
    description text,
    category_image text,
    is_active boolean not null default true,
    display_order integer not null default 0,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- Index on category slug & order
create index if not exists idx_categories_slug on public.categories(slug);
create index if not exists idx_categories_display_order on public.categories(display_order);

-- ------------------------------------------------------------------------------
-- 2. PRODUCTS TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.products (
    id uuid primary key default uuid_generate_v4(),
    product_name text not null,
    slug text not null unique,
    product_code text not null,
    category_id uuid references public.categories(id) on delete set null,
    description text,
    fabric text not null,
    fit_type text not null,
    sizes jsonb not null default '[]'::jsonb,
    colours jsonb not null default '[]'::jsonb,
    moq text not null default '1 Set (6 Pcs)',
    stock_status text not null default 'In Stock',
    is_new_arrival boolean not null default false,
    is_best_seller boolean not null default false,
    is_active boolean not null default true,
    created_at timestamp with time zone default now(),
    updated_at timestamp with time zone default now()
);

-- Indexes for performance
create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_category on public.products(category_id);
create index if not exists idx_products_code on public.products(product_code);
create index if not exists idx_products_active on public.products(is_active);
create index if not exists idx_products_new_arrival on public.products(is_new_arrival);
create index if not exists idx_products_best_seller on public.products(is_best_seller);

-- ------------------------------------------------------------------------------
-- 3. PRODUCT IMAGES TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.product_images (
    id uuid primary key default uuid_generate_v4(),
    product_id uuid not null references public.products(id) on delete cascade,
    image_url text not null,
    display_order integer not null default 0,
    is_primary boolean not null default false,
    created_at timestamp with time zone default now()
);

-- Index for product images
create index if not exists idx_product_images_product_id on public.product_images(product_id);
create index if not exists idx_product_images_order on public.product_images(display_order);

-- ------------------------------------------------------------------------------
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;

-- Categories: Public read active only; Authenticated admin can do all
drop policy if exists "Public active categories read" on public.categories;
create policy "Public active categories read" on public.categories
    for select using (is_active = true);

drop policy if exists "Admin full categories access" on public.categories;
create policy "Admin full categories access" on public.categories
    for all to authenticated using (true) with check (true);

-- Products: Public read active only; Authenticated admin can do all
drop policy if exists "Public active products read" on public.products;
create policy "Public active products read" on public.products
    for select using (is_active = true);

drop policy if exists "Admin full products access" on public.products;
create policy "Admin full products access" on public.products
    for all to authenticated using (true) with check (true);

-- Product Images: Public read; Authenticated admin can do all
drop policy if exists "Public product images read" on public.product_images;
create policy "Public product images read" on public.product_images
    for select using (true);

drop policy if exists "Admin full product images access" on public.product_images;
create policy "Admin full product images access" on public.product_images
    for all to authenticated using (true) with check (true);

-- ------------------------------------------------------------------------------
-- 5. INITIAL SEED DATA (CATEGORIES & PRODUCTS)
-- ------------------------------------------------------------------------------

-- Insert Categories
insert into public.categories (id, category_name, slug, description, category_image, is_active, display_order)
values
  ('11111111-1111-1111-1111-111111111101', 'Jeans Pants', 'jeans', 'Heavyweight authentic denim in wide leg, straight fit, and relaxed cuts.', 'assets/images/category-jeans.jpg', true, 1),
  ('11111111-1111-1111-1111-111111111102', 'Cargo Pants', 'cargo-pants', 'Military-grade cotton twill utility cargos with reinforced pockets.', 'assets/images/category-cotton-pants.jpg', true, 2),
  ('11111111-1111-1111-1111-111111111103', 'Linen Pants', 'linen-pants', 'Luxury European linen Old Money tailored trousers & breathable weaves.', 'assets/images/category-linen-pants.jpg', true, 3),
  ('11111111-1111-1111-1111-111111111104', 'Cotton Pants', 'cotton-pants', 'Premium combed cotton chinos, formal trousers, and everyday casuals.', 'assets/images/category-cotton-pants.jpg', true, 4),
  ('11111111-1111-1111-1111-111111111105', 'Shorts', 'shorts', 'Casual bermuda, sweat shorts, and summer linen essential shorts.', 'assets/images/category-shorts.jpg', true, 5),
  ('11111111-1111-1111-1111-111111111106', 'Track Pants', 'track-pants', 'Heavy interlock knit streetwear joggers and athletic tracks.', 'assets/images/category-tracks.jpg', true, 6)
on conflict (slug) do nothing;

-- Insert Products
insert into public.products (
  id, product_name, slug, product_code, category_id, description, fabric, fit_type, sizes, colours, moq, stock_status, is_new_arrival, is_best_seller, is_active
) values
  (
    '22222222-2222-2222-2222-222222222201',
    'CROSS COUNTRY Wide Leg Denim',
    'wide-leg-denim',
    'WIDE',
    '11111111-1111-1111-1111-111111111101',
    'Flagship CROSS COUNTRY wide leg denim engineered with 12.5oz vintage washed cotton denim. Features relaxed wide cut from thigh to hem with custom hardware and signature back yoke detailing.',
    '12.5oz Rigid Cotton Denim (100% Cotton)',
    'Wide Leg Relaxed Fit',
    '["28", "30", "32", "34"]'::jsonb,
    '[{"name": "Tint Wash", "hex": "#7f9183"}, {"name": "Jet Black", "hex": "#1a1a1a"}, {"name": "Light Blue", "hex": "#8baac4"}, {"name": "Dark Indigo", "hex": "#2c3e50"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    true,
    true,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    'CROSS COUNTRY Old Money Tailored Trouser',
    'old-money-tailored-trouser',
    'OLD',
    '11111111-1111-1111-1111-111111111103',
    'Premium aesthetic tailored Old Money trousers crafted from structured 240 GSM linen-cotton blend. Features pleated front, tailored waistband with side adjusters, and a clean taper.',
    '240 GSM Pure Linen / Long-Staple Cotton Blend',
    'Old Money Tailored Fit',
    '["30", "32", "34", "36"]'::jsonb,
    '[{"name": "Jet Black", "hex": "#111111"}, {"name": "Sand Beige", "hex": "#d4c5b1"}, {"name": "Ivory White", "hex": "#f5f3ee"}, {"name": "Olive Khaki", "hex": "#556b2f"}]'::jsonb,
    '1 Set (5 Pcs)',
    'In Stock',
    true,
    true,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    'Straight Fit Classic Selvedge Denim',
    'straight-fit-classic-denim',
    'STR-01',
    '11111111-1111-1111-1111-111111111101',
    'Timeless straight leg jeans crafted with 13oz comfort stretch ring-spun denim. Built for daily retail best-selling consistency.',
    '13oz Comfort Ring-Spun Denim (99% Cotton, 1% Elastane)',
    'Straight Fit',
    '["30", "32", "34", "36"]'::jsonb,
    '[{"name": "Mid Blue Wash", "hex": "#4a6984"}, {"name": "Raw Indigo", "hex": "#1b2a47"}, {"name": "Washed Black", "hex": "#2b2b2b"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    false,
    true,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222204',
    'Tactical 6-Pocket Utility Cargo',
    'tactical-6-pocket-cargo',
    'CRG-06',
    '11111111-1111-1111-1111-111111111102',
    'Rugged 280 GSM cotton twill combat cargos with dual bellow side pockets, ankle cinch ties, and reinforced seat panel.',
    '280 GSM Heavy Cotton Twill (100% Combed Cotton)',
    'Relaxed Tapered Cargo',
    '["30", "32", "34", "36"]'::jsonb,
    '[{"name": "Military Olive", "hex": "#4b5320"}, {"name": "Slate Grey", "hex": "#50545a"}, {"name": "Desert Khaki", "hex": "#c3b091"}, {"name": "Pitch Black", "hex": "#151515"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    true,
    false,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222205',
    'Executive Stretch Cotton Chino',
    'executive-stretch-cotton-chino',
    'CHN-03',
    '11111111-1111-1111-1111-111111111104',
    'Refined flat-front chinos crafted from mercerized stretch twill. Perfect balance of corporate smartness and everyday comfort.',
    '220 GSM Combed Cotton Twill (97% Cotton, 3% Spandex)',
    'Slim Straight Chino',
    '["30", "32", "34", "36"]'::jsonb,
    '[{"name": "Classic Khaki", "hex": "#c2a649"}, {"name": "Deep Navy", "hex": "#1e2b37"}, {"name": "Charcoal Grey", "hex": "#3d4246"}, {"name": "Stone Beige", "hex": "#d8cfc4"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    false,
    true,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222206',
    'Heavyweight French Terry Sweat Shorts',
    'heavyweight-sweat-shorts',
    'SHR-04',
    '11111111-1111-1111-1111-111111111105',
    'Premium 340 GSM French Terry loopback cotton shorts with ribbed waistband, custom flat drawcords, and deep zip pockets.',
    '340 GSM 100% Combed Loopback Cotton',
    'Athletic Relaxed Short',
    '["M", "L", "XL", "XXL"]'::jsonb,
    '[{"name": "Heather Grey", "hex": "#a8a8a8"}, {"name": "Pitch Black", "hex": "#111111"}, {"name": "Vintage Olive", "hex": "#556b2f"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    true,
    false,
    true
  ),
  (
    '22222222-2222-2222-2222-222222222207',
    'Signature Streetwear Ribbed Track Pant',
    'signature-streetwear-track-pant',
    'TRK-08',
    '11111111-1111-1111-1111-111111111106',
    'High-density cotton-polyester double knit track pants with panelled side stripes, concealed ankle zips, and tailored cuffs.',
    '320 GSM Double-Knit Cotton Interlock (80% Cotton, 20% Poly)',
    'Modern Tapered Jogger',
    '["M", "L", "XL", "XXL"]'::jsonb,
    '[{"name": "Pitch Black", "hex": "#111111"}, {"name": "Charcoal Melange", "hex": "#3a3d40"}, {"name": "Midnight Navy", "hex": "#1a2238"}]'::jsonb,
    '1 Set (6 Pcs)',
    'In Stock',
    false,
    true,
    true
  )
on conflict (slug) do nothing;

-- Insert Images
insert into public.product_images (product_id, image_url, display_order, is_primary)
values
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-1.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-2.jpg', 2, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-3.jpg', 3, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-4.jpg', 4, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-5.jpg', 5, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-6.jpg', 6, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-7.jpg', 7, false),
  ('22222222-2222-2222-2222-222222222201', 'assets/images/wide-leg-photo-8.jpg', 8, false),
  ('22222222-2222-2222-2222-222222222202', 'assets/images/old-money-card.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222202', 'assets/images/old-money-alt.jpg', 2, false),
  ('22222222-2222-2222-2222-222222222203', 'assets/images/category-straight-fit.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222204', 'assets/images/category-cotton-pants.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222205', 'assets/images/category-cotton-pants.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222206', 'assets/images/category-shorts.jpg', 1, true),
  ('22222222-2222-2222-2222-222222222207', 'assets/images/category-tracks.jpg', 1, true);
