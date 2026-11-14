-- Migration 0013: the client's Fragrance menu, Couture under Fashion, and the
-- candles' move to Home & Living
--
-- 1. FRAGRANCE becomes the client's five product headings (Oct 29): Niche
--    Perfumes, Luxury Eau de Parfum, Perfume Oils, Bath & Body Fragrance, and
--    Arabic & Oriental Perfumes. They replace Perfume and Home Fragrance.
--
--    The client's other three — Bespoke Perfume Creation, Fragrance Discovery
--    Workshops and Private Scent Consultations — are booked, not bought. They
--    are sections of the website's new /fragrance-experiences page and follow
--    the five in the menu from the website's code, so they are not in here.
--
-- 2. CANDLES & HOME SCENTS becomes a real Home & Living heading, the tenth of
--    the client's ten. Until now it was a link across to Fragrance → Home
--    Fragrance; the client's Fragrance menu leaves home fragrance out, so the
--    candle and the reed diffuser move to Home & Living — collection and
--    heading both. Luxury Wellness keeps its link to them, now pointing here.
--
-- 3. FASHION & ACCESSORIES gains Couture & Custom Apparel, after Clothing,
--    Bags, and Scarves & Hats. It opens empty, and shows in the menu with a
--    "Coming soon" tile until pieces are filed under it in the dashboard
--    (Products → Sub-category). So do Perfume Oils and Bath & Body Fragrance.
--
-- 4. The Fragrance and Home & Living descriptions follow the candles, unless
--    they have been rewritten in the dashboard.
--
-- Hospitality & Trade, now listed under Fine Bedlinen & Sleep Luxury and in the
-- header's top bar, is a page link in the website's code: nothing to do here.
--
-- RUN THIS BEFORE DEPLOYING THE CODE THAT NEEDS IT: the new headings' tile
-- photographs ship with that deploy, so for the minutes between the two the
-- live menu shows the new names over blank tiles. Pages the site prerendered
-- refresh on the next deploy or the next save in the dashboard.
--
-- Generated from src/lib/seed-subcategories.ts, the demo catalogue's copy of
-- the same lists. Safe to run again.

BEGIN;

-- Stop with a clear message, before anything is written, if 0011 or 0012 has
-- not been run on this database.
DO $$
BEGIN
  IF to_regclass('public.subcategories') IS NULL THEN
    RAISE EXCEPTION 'There is no subcategories table. Run migrations 0011 and 0012 first. Nothing was changed.';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.subcategories WHERE slug = 'kitchen-dining') THEN
    RAISE EXCEPTION 'The Home & Living headings are missing. Run migration 0012 first. Nothing was changed.';
  END IF;
END $$;

-- 1. The new headings ----------------------------------------------------------

INSERT INTO public.subcategories (slug, category_slug, name, description, image, sort_order, show_in_nav)
VALUES
  ('niche-perfumes', 'fragrances', 'Niche Perfumes', 'Rare, characterful compositions for those who would rather not smell like everyone else — begin with the discovery set.', '/images/subcategories/niche-perfumes.webp', 1, true),
  ('luxury-eau-de-parfum', 'fragrances', 'Luxury Eau de Parfum', 'Eaux de parfum at full concentration, made to carry from the first coffee to the last light.', '/images/subcategories/luxury-eau-de-parfum.webp', 2, true),
  ('perfume-oils', 'fragrances', 'Perfume Oils', 'Alcohol-free perfume oils that sit close to the skin and deepen as they warm — a drop at the pulse is enough.', '/images/subcategories/perfume-oils.webp', 3, true),
  ('bath-body-fragrance', 'fragrances', 'Bath & Body Fragrance', 'Scented oils, washes and mists — fragrance layered from the bath outward.', '/images/subcategories/bath-body-fragrance.webp', 4, true),
  ('arabic-oriental-perfumes', 'fragrances', 'Arabic & Oriental Perfumes', 'Oud, amber, rose and saffron — the deep, lingering perfumery of Arabia and the East.', '/images/subcategories/arabic-oriental-perfumes.webp', 5, true),
  ('candles-home-scents', 'home-living', 'Candles & Home Scents', 'Reed diffusers and candles that scent a room slowly, never all at once.', '/images/subcategories/candles-home-scents.webp', 10, true),
  ('couture-custom-apparel', 'fashion', 'Couture & Custom Apparel', 'One-of-a-kind and made-to-measure pieces, finished by hand and cut for you and your occasion.', '/images/subcategories/couture-custom-apparel.webp', 4, true)
ON CONFLICT (slug) DO UPDATE SET
  category_slug = EXCLUDED.category_slug,
  name          = EXCLUDED.name,
  description   = EXCLUDED.description,
  image         = EXCLUDED.image,
  sort_order    = EXCLUDED.sort_order;

-- 2. Refile the pieces ---------------------------------------------------------
-- Only pieces still unfiled or under Perfume move; anything the dashboard has
-- filed under a current heading stays where it is.

UPDATE public.products AS p SET subcategory_slug = m.sub
  FROM (VALUES
    ('discovery-set-five-scents', 'niche-perfumes'),
    ('enivrant-no-1-eau-de-parfum', 'luxury-eau-de-parfum'),
    ('jasmine-nocturne-eau-de-parfum', 'luxury-eau-de-parfum'),
    ('oud-rose-solid-perfume', 'arabic-oriental-perfumes')
  ) AS m(slug, sub)
 WHERE p.slug = m.slug
   AND p.category_slug = 'fragrances'
   AND (p.subcategory_slug IS NULL OR p.subcategory_slug = 'perfume');

-- Anything else under Perfume — added in the dashboard — is an eau de parfum.
UPDATE public.products SET subcategory_slug = 'luxury-eau-de-parfum'
 WHERE subcategory_slug = 'perfume';

-- Everything under Home Fragrance (the candle, the diffuser and anything the
-- dashboard added) moves to Home & Living with its heading; so do the two
-- pieces if they were never filed.
UPDATE public.products SET category_slug = 'home-living', subcategory_slug = 'candles-home-scents'
 WHERE subcategory_slug = 'home-fragrance'
    OR (slug IN ('ceylon-tea-vetiver-reed-diffuser', 'sandalwood-sea-salt-candle')
        AND category_slug = 'fragrances'
        AND subcategory_slug IS NULL);

-- 3. Retire the old headings ---------------------------------------------------

DELETE FROM public.subcategories WHERE slug IN ('perfume', 'home-fragrance');

-- 4. The two collection descriptions that named the candles ---------------------
-- Only where they still read as 0007 wrote them: a description edited in the
-- dashboard is left alone.

UPDATE public.categories SET description = 'Eaux de parfum, perfume oils and oud, built on jasmine, Ceylon tea and sandalwood — with bespoke perfume by appointment.'
 WHERE slug = 'fragrances' AND description = 'Eaux de parfum, diffusers and candles composed around jasmine, Ceylon tea, oud and sandalwood.';

UPDATE public.categories SET description = 'Hand-thrown stoneware, rattan light, solid teak, travertine and candlelight — quiet luxury for every room.'
 WHERE slug = 'home-living' AND description = 'Hand-thrown stoneware, rattan light, solid teak and travertine — quiet luxury for every room.';

COMMIT;

-- What the SQL editor shows when this finishes: the three menus, in order, with
-- the pieces in each.
SELECT c.name AS collection, s.name AS sub_category, count(p.id) AS pieces
  FROM public.subcategories s
  JOIN public.categories c ON c.slug = s.category_slug
  LEFT JOIN public.products p ON p.subcategory_slug = s.slug AND p.category_slug = s.category_slug
 WHERE s.category_slug IN ('fragrances', 'home-living', 'fashion')
 GROUP BY c.sort_order, c.name, s.sort_order, s.name
 ORDER BY c.sort_order, s.sort_order;
