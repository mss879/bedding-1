-- Migration 0012: the client's Home & Living and Luxury Wellness menus
--
-- 1. HOME & LIVING becomes the client's ten headings (Oct 28): Kitchen &
--    Dining, Art & Accessories, Outdoor Living, Seasonal Décor, Designer
--    Lighting Extensions, Decorative Accessories, Bathroom Luxury Décor, Luxury
--    Rugs & Textiles, Designer Furniture – Handcrafted, and Candles & Home
--    Scents. It replaces Tableware & Objects, Furniture & Lighting and Throws &
--    Textiles.
--
-- 2. LUXURY WELLNESS becomes the client's seven: Luxury Skincare, Aromatherapy
--    & Essential Oils, Spa & Bath Rituals, Wellness Apparel, Holistic
--    Wellness, Luxury Hair & Body Care, and Candles & Home Scents — with
--    Wellness Vouchers & Spa Discounts kept after them. It replaces Bath & Body
--    Rituals and Sleep Rituals.
--
--    Candles & Home Scents is in neither list below: the candle and the
--    diffuser are filed under Fragrance → Home Fragrance, and a piece belongs
--    to one collection, so both menus link across to that shelf. That link is
--    in the website's code, not the database.
--
-- 3. EVERY PIECE REFILED. Each piece in the five retired headings moves to its
--    new one, and the five are then removed. Anything else the dashboard filed
--    under a retired heading follows its nearest replacement, so nothing is
--    left unfiled.
--
-- Headings with nothing in them yet (Outdoor Living, Seasonal Décor, Bathroom
-- Luxury Décor, Aromatherapy & Essential Oils) still show in the menu, and
-- their shelves say new pieces are on their way; add pieces to them in the
-- dashboard (Products → Sub-category).
--
-- RUN THIS BEFORE DEPLOYING THE CODE THAT NEEDS IT: the new headings' tile
-- photographs ship with that deploy, so for the minutes between the two the
-- live menu shows the new names over blank tiles. Pages the site prerendered
-- refresh on the next deploy or the next save in the dashboard.
--
-- Generated from src/lib/seed-subcategories.ts, the demo catalogue's copy of
-- the same lists. Safe to run again.

BEGIN;

-- 1. The new headings ----------------------------------------------------------

INSERT INTO public.subcategories (slug, category_slug, name, description, image, sort_order, show_in_nav)
VALUES
  ('kitchen-dining', 'home-living', 'Kitchen & Dining', 'Hand-thrown stoneware and linen for a table laid slowly, and lingered at.', '/images/subcategories/kitchen-dining.webp', 1, true),
  ('art-accessories', 'home-living', 'Art & Accessories', 'Wheel-thrown vessels and quiet objects, chosen the way one chooses a painting.', '/images/subcategories/art-accessories.webp', 2, true),
  ('outdoor-living', 'home-living', 'Outdoor Living', 'Daybeds, lanterns and sheer linen for the terrace, the veranda and the long evening.', '/images/subcategories/outdoor-living.webp', 3, true),
  ('seasonal-decor', 'home-living', 'Seasonal Décor', 'Pieces for the festive table and the gifting season, kept in the maison''s ivory and gold.', '/images/subcategories/seasonal-decor.webp', 4, true),
  ('designer-lighting', 'home-living', 'Designer Lighting Extensions', 'Hand-woven rattan and brushed brass — light turned into texture.', '/images/subcategories/designer-lighting.webp', 5, true),
  ('decorative-accessories', 'home-living', 'Decorative Accessories', 'Travertine trays and brass details — the finishing pieces of a considered room.', '/images/subcategories/decorative-accessories.webp', 6, true),
  ('bathroom-luxury-decor', 'home-living', 'Bathroom Luxury Décor', 'Stone, glass and waffle cotton for a bathroom that feels like a private spa.', '/images/subcategories/bathroom-luxury-decor.webp', 7, true),
  ('luxury-rugs-textiles', 'home-living', 'Luxury Rugs & Textiles', 'Handloom cotton for the sofa, the reading chair and cooler evenings.', '/images/subcategories/luxury-rugs-textiles.webp', 8, true),
  ('designer-furniture-handcrafted', 'home-living', 'Designer Furniture – Handcrafted', 'Solid teak and hand-cut joinery — pieces that warm with age.', '/images/subcategories/designer-furniture-handcrafted.webp', 9, true),
  ('luxury-skincare', 'wellness', 'Luxury Skincare', 'Rose quartz, facial oils and the slow, considered rituals of a well-kept complexion.', '/images/subcategories/luxury-skincare.webp', 1, true),
  ('aromatherapy-essential-oils', 'wellness', 'Aromatherapy & Essential Oils', 'Pure botanical oils and blends, distilled to calm a room, a pulse point or a long day.', '/images/subcategories/aromatherapy-essential-oils.webp', 2, true),
  ('spa-bath-rituals', 'wellness', 'Spa & Bath Rituals', 'Bath salts, soaks and petals — the spa''s unhurried hour, drawn at home.', '/images/subcategories/spa-bath-rituals.webp', 3, true),
  ('wellness-apparel', 'wellness', 'Wellness Apparel', 'Waffle robes and silk eye masks, cut for the hours given over to rest.', '/images/subcategories/wellness-apparel.webp', 4, true),
  ('holistic-wellness', 'wellness', 'Holistic Wellness', 'Ayurvedic teas and silk sleep sets for darker, deeper nights — at home or on a long-haul flight.', '/images/subcategories/holistic-wellness.webp', 5, true),
  ('luxury-hair-body-care', 'wellness', 'Luxury Hair & Body Care', 'Golden body oils and gentle care for skin and hair, from crown to heel.', '/images/subcategories/luxury-hair-body-care.webp', 6, true)
ON CONFLICT (slug) DO UPDATE SET
  category_slug = EXCLUDED.category_slug,
  name          = EXCLUDED.name,
  description   = EXCLUDED.description,
  image         = EXCLUDED.image,
  sort_order    = EXCLUDED.sort_order;

-- The spa vouchers follow the client's six.
UPDATE public.subcategories SET sort_order = 7 WHERE slug = 'spa-vouchers';

-- 2. Refile the pieces ---------------------------------------------------------
-- Only pieces still unfiled or in a retired heading move; anything the
-- dashboard has filed under a current heading stays where it is.

UPDATE public.products AS p SET subcategory_slug = m.sub
  FROM (VALUES
    ('glazed-stoneware-dinner-set', 'kitchen-dining'),
    ('hand-thrown-ceramic-vase', 'art-accessories'),
    ('rattan-pendant-light', 'designer-lighting'),
    ('travertine-brass-tray', 'decorative-accessories'),
    ('handloom-cotton-throw', 'luxury-rugs-textiles'),
    ('teak-bedside-table', 'designer-furniture-handcrafted')
  ) AS m(slug, sub)
 WHERE p.slug = m.slug
   AND p.category_slug = 'home-living'
   AND (p.subcategory_slug IS NULL
        OR p.subcategory_slug IN ('tableware-objects', 'furniture-lighting', 'throws-textiles'));

UPDATE public.products AS p SET subcategory_slug = m.sub
  FROM (VALUES
    ('rose-quartz-facial-ritual-set', 'luxury-skincare'),
    ('ceylon-bath-soak-ritual-set', 'spa-bath-rituals'),
    ('waffle-linen-spa-robe', 'wellness-apparel'),
    ('3d-contour-silk-sleep-mask', 'wellness-apparel'),
    ('linen-eye-mask', 'wellness-apparel'),
    ('ayurvedic-tea-ritual-box', 'holistic-wellness'),
    ('silk-sleep-ritual-set', 'holistic-wellness'),
    ('40-momme-silk-sleep-set', 'holistic-wellness'),
    ('mulberry-silk-travel-set', 'holistic-wellness'),
    ('frangipani-body-oil', 'luxury-hair-body-care')
  ) AS m(slug, sub)
 WHERE p.slug = m.slug
   AND p.category_slug = 'wellness'
   AND (p.subcategory_slug IS NULL
        OR p.subcategory_slug IN ('bath-body-rituals', 'sleep-rituals'));

-- Anything else still in a retired heading — added in the dashboard — follows
-- its nearest replacement.
UPDATE public.products AS p SET subcategory_slug = m.sub
  FROM (VALUES
    ('tableware-objects', 'kitchen-dining'),
    ('furniture-lighting', 'designer-furniture-handcrafted'),
    ('throws-textiles', 'luxury-rugs-textiles'),
    ('bath-body-rituals', 'spa-bath-rituals'),
    ('sleep-rituals', 'holistic-wellness')
  ) AS m(old, sub)
 WHERE p.subcategory_slug = m.old;

-- 3. Retire the old headings ---------------------------------------------------

DELETE FROM public.subcategories
 WHERE slug IN ('tableware-objects', 'furniture-lighting', 'throws-textiles', 'bath-body-rituals', 'sleep-rituals');

COMMIT;

-- What the SQL editor shows when this finishes: both menus, in order, with the
-- pieces in each.
SELECT c.name AS collection, s.name AS sub_category, count(p.id) AS pieces
  FROM public.subcategories s
  JOIN public.categories c ON c.slug = s.category_slug
  LEFT JOIN public.products p ON p.subcategory_slug = s.slug AND p.category_slug = s.category_slug
 WHERE s.category_slug IN ('home-living', 'wellness')
 GROUP BY c.sort_order, c.name, s.sort_order, s.name
 ORDER BY c.sort_order, s.sort_order;
