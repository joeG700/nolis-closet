-- ============================================================================
-- NOLI'S CLOSET — Supabase schema
-- Run this whole file once in the Supabase dashboard: SQL Editor > New query.
-- It creates the product catalogue, newsletter and enquiry tables, the public
-- product-photo bucket, row-level security, and the starting collection.
-- Safe to run again: existing products are kept, not duplicated.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. Admin check
--    Only this email may change shop data. Change it here AND in
--    supabase-config.js (adminEmails) AND on the server side if you add more.
-- ----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((select auth.jwt() ->> 'email'), '') = 'joeghartey419@gmail.com'
$$;

grant execute on function public.is_admin() to anon, authenticated;

-- ----------------------------------------------------------------------------
-- 2. Products
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id               uuid primary key default gen_random_uuid(),
  slug             text unique not null,
  name             text not null,
  category         text not null,
  price            numeric(10, 2) not null check (price >= 0),
  compare_at_price numeric(10, 2) check (compare_at_price is null or compare_at_price >= 0),
  image_url        text not null default '',
  description      text not null default '',
  fabric           text not null default '',
  care             text not null default '',
  fit              text not null default '',
  badge            text not null default '',
  featured         boolean not null default false,
  colors           jsonb not null default '[]'::jsonb,
  sizes            jsonb not null default '[]'::jsonb,
  sort_order       integer not null default 0,
  active           boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table public.products enable row level security;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

drop policy if exists "Public read active products" on public.products;
create policy "Public read active products"
  on public.products for select
  to anon, authenticated
  using (active or public.is_admin());

drop policy if exists "Admin insert products" on public.products;
create policy "Admin insert products"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admin update products" on public.products;
create policy "Admin update products"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin delete products" on public.products;
create policy "Admin delete products"
  on public.products for delete
  to authenticated
  using (public.is_admin());

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Newsletter subscribers
-- ----------------------------------------------------------------------------
create table if not exists public.subscribers (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  source     text not null default 'website',
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;
grant insert on public.subscribers to anon, authenticated;
grant select, delete on public.subscribers to authenticated;

drop policy if exists "Anyone can join the Closet List" on public.subscribers;
create policy "Anyone can join the Closet List"
  on public.subscribers for insert
  to anon, authenticated
  with check (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$');

drop policy if exists "Admin reads subscribers" on public.subscribers;
create policy "Admin reads subscribers"
  on public.subscribers for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin deletes subscribers" on public.subscribers;
create policy "Admin deletes subscribers"
  on public.subscribers for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. Contact / styling enquiries
-- ----------------------------------------------------------------------------
create table if not exists public.enquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 120),
  contact    text not null check (char_length(contact) between 3 and 200),
  occasion   text not null default '',
  message    text not null check (char_length(message) between 1 and 2000),
  handled    boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;

drop policy if exists "Anyone can send an enquiry" on public.enquiries;
create policy "Anyone can send an enquiry"
  on public.enquiries for insert
  to anon, authenticated
  with check (
    char_length(name) between 1 and 120
    and char_length(contact) between 3 and 200
    and char_length(message) between 1 and 2000
  );

drop policy if exists "Admin reads enquiries" on public.enquiries;
create policy "Admin reads enquiries"
  on public.enquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admin updates enquiries" on public.enquiries;
create policy "Admin updates enquiries"
  on public.enquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes enquiries" on public.enquiries;
create policy "Admin deletes enquiries"
  on public.enquiries for delete
  to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 5. Product photography bucket
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public read product images" on storage.objects;
create policy "Public read product images"
  on storage.objects for select
  to public
  using (bucket_id = 'product-images');

drop policy if exists "Admin upload product images" on storage.objects;
create policy "Admin upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admin update product images" on storage.objects;
create policy "Admin update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admin delete product images" on storage.objects;
create policy "Admin delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

-- ----------------------------------------------------------------------------
-- 6. Starting collection (the 12 pieces shipped with the site)
-- ----------------------------------------------------------------------------
insert into public.products
  (slug, name, category, price, compare_at_price, image_url, badge, featured,
   colors, sizes, description, fabric, care, fit, sort_order)
values
  (
    'amara', 'Amara Draped Satin Midi', 'dresses', 890, null,
    'assets/images/dress-chocolate.jpg', 'Bestseller', true,
    '[{"name":"Chocolate","hex":"#4b2f24"},{"name":"Espresso","hex":"#2a1c16"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'A quiet showstopper. The Amara falls in liquid folds from a softly draped cowl neck, with a gathered waist that moves beautifully from dinner to dancing. Cut from heavyweight satin with a subtle sheen that photographs like a dream.',
    'Heavyweight satin — 97% polyester, 3% elastane. Fully lined.',
    'Dry clean recommended. Cool iron on the reverse.',
    'True to size with a relaxed drape. Model is 5''9" and wears a size S.',
    1
  ),
  (
    'solene', 'Solène Sequin Column Gown', 'occasion', 1450, null,
    'assets/images/dress-champagne.jpg', 'New in', true,
    '[{"name":"Champagne","hex":"#d9bd94"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'Liquid gold, made for the entrance. Hand-set sequins catch every light along a clean column silhouette, with delicate straps and a softly scooped neckline. The kind of dress that needs nothing more than you.',
    'Hand-embellished sequin mesh over stretch lining. Fully lined.',
    'Dry clean only. Store flat in the dust bag provided.',
    'Close fit with stretch. Size up if between sizes. Model is 5''9" and wears a size S.',
    2
  ),
  (
    'adjoa', 'Adjoa Pleated Maxi', 'dresses', 780, null,
    'assets/images/dress-rose.jpg', '', false,
    '[{"name":"Dusty rose","hex":"#c9a296"},{"name":"Sand","hex":"#d8c3a7"}]'::jsonb,
    '["XS","S","M","L","XL","XXL"]'::jsonb,
    'Softly structured pleats fall from a self-tie sash into a sweeping maxi hem. The Adjoa is our answer to the wedding-guest dress code — elegant, easy to move in, and impossible to forget.',
    'Pleated crepe — 100% polyester. Fully lined.',
    'Dry clean recommended. Do not tumble dry.',
    'Relaxed through the hip with an adjustable waist tie. Model is 5''9" and wears a size S.',
    3
  ),
  (
    'esi', 'Esi Lace Midi Dress', 'bridal', 960, null,
    'assets/images/dress-ivory.jpg', 'Bestseller', true,
    '[{"name":"Ivory","hex":"#efe6d5"},{"name":"Blush","hex":"#e2c6ba"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'Romance, refined. Scalloped floral lace, a fitted bodice and sheer sleeves that end at the wrist. Esi works for the bride''s mother, the rehearsal dinner, or any occasion that calls for a little grace.',
    'Stretch floral lace with satin lining. Sheer sleeves.',
    'Dry clean only. Handle with care around jewellery.',
    'Fitted bodice with a flexible lace. Model is 5''9" and wears a size S.',
    4
  ),
  (
    'naa', 'Naa Sequin Mini', 'occasion', 1180, null,
    'assets/images/dress-black.jpg', 'New in', false,
    '[{"name":"Black","hex":"#1c1a19"}]'::jsonb,
    '["XS","S","M","L"]'::jsonb,
    'After-dark glamour with a sculpted waist and a hem that means business. Naa is fully sequinned, fully lined, and made for birthday dinners, concerts and the last dance.',
    'Sequin mesh with stretch lining. Fully lined.',
    'Dry clean only. Store flat.',
    'Close fit. Model is 5''9" and wears a size S.',
    5
  ),
  (
    'serwaa', 'Serwaa Tailored Set', 'sets', 840, null,
    'assets/images/set-cream.jpg', 'New in', true,
    '[{"name":"Cream","hex":"#eee1cd"},{"name":"Espresso","hex":"#3c2b23"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'The effortless route to looking put together. A softly structured cropped blazer and high-waist wide-leg trousers, cut in a fluid suiting fabric that travels well and dresses up with heels.',
    'Fluid suiting — 70% viscose, 30% linen blend.',
    'Dry clean recommended. Steam to refresh.',
    'Relaxed tailored fit. Model is 5''9" and wears a size S.',
    6
  ),
  (
    'aurelia', 'Aurelia Sculpt Earrings', 'accessories', 260, null,
    'assets/images/accessories.jpg', 'Bestseller', false,
    '[{"name":"Gold","hex":"#b08d57"}]'::jsonb,
    '["One size"]'::jsonb,
    'Sculptural, light-catching and surprisingly weightless. The Aurelia earrings finish an evening look without competing with it. 18k gold plating over brass, nickel free.',
    '18k gold-plated brass. Nickel free.',
    'Keep away from perfume and water. Wipe with the cloth provided.',
    'Drop 4.5 cm. Butterfly fastening.',
    7
  ),
  (
    'vivian', 'Vivian Bias Slip', 'dresses', 720, 850,
    'assets/images/dress-burgundy.jpg', 'Last pieces', false,
    '[{"name":"Wine","hex":"#5d2430"}]'::jsonb,
    '["S","M","L","XL"]'::jsonb,
    'A bias-cut slip that skims rather than clings, in a deep wine satin that flatters every skin tone. Layer it under knitwear by day, or wear it alone with a heel after six.',
    'Bias-cut satin — 100% polyester. Fully lined.',
    'Hand wash cold or dry clean. Cool iron on the reverse.',
    'Skimming bias fit. Model is 5''9" and wears a size S.',
    8
  ),
  (
    'abena', 'Abena Knit Co-ord', 'sets', 760, null,
    'assets/images/set-sand.jpg', '', false,
    '[{"name":"Sand","hex":"#cdb79c"},{"name":"Cocoa","hex":"#6b5142"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'Soft ribbed knit, a cropped top and a column midi skirt — the set that makes getting dressed feel like a day off. Wear together or separately with everything you already own.',
    'Ribbed knit — 62% viscose, 33% nylon, 5% elastane.',
    'Hand wash cold. Dry flat. Do not tumble dry.',
    'Body-skimming stretch. Model is 5''9" and wears a size S.',
    9
  ),
  (
    'efua', 'Efua Satin Blouse', 'daytime', 540, null,
    'assets/images/top-blush.jpg', 'New in', false,
    '[{"name":"Blush","hex":"#dfbdb2"},{"name":"Ivory","hex":"#f1e8d8"}]'::jsonb,
    '["XS","S","M","L","XL"]'::jsonb,
    'A fluid satin blouse with a soft collar and a cuff you can roll. Tuck it into tailoring for work, or leave it loose over denim at the weekend — it does both beautifully.',
    'Satin-back crepe — 100% polyester.',
    'Hand wash cold or dry clean. Cool iron on the reverse.',
    'Relaxed fit. Model is 5''9" and wears a size S.',
    10
  ),
  (
    'nia', 'Nia Gold Hoop Set', 'accessories', 180, null,
    'assets/images/earrings-hoops.jpg', 'New in', false,
    '[{"name":"Gold","hex":"#b08d57"}]'::jsonb,
    '["One size"]'::jsonb,
    'Two pairs, one box. Sculptural hoops in a polished gold finish — a slim pair for daytime and a bolder pair for the evening. Light enough to forget you are wearing them.',
    '18k gold-plated brass. Nickel free.',
    'Keep away from perfume and water. Wipe with the cloth provided.',
    'Hoops measure 2.5 cm and 4 cm. Butterfly and hinge fastenings.',
    11
  ),
  (
    'ama', 'Ama Mini Shoulder Bag', 'accessories', 420, null,
    'assets/images/bag-cream.jpg', 'New in', false,
    '[{"name":"Cream","hex":"#e9ddc9"},{"name":"Tan","hex":"#b08a63"}]'::jsonb,
    '["One size"]'::jsonb,
    'Small enough to feel elegant, roomy enough for the essentials. The Ama is cut from structured vegan leather with a slim gold chain that tucks inside for a clutch moment.',
    'Structured vegan leather with recycled lining. Gold-tone hardware.',
    'Wipe with a soft dry cloth. Store in the dust bag.',
    '20 × 12 × 6 cm. Chain drop 52 cm, removable.',
    12
  )
on conflict (slug) do nothing;
