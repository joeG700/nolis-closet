-- ============================================================================
-- NOLI'S CLOSET — one-time cleanup for the dresses-only shop
--
-- Run this once in Supabase → SQL Editor after the updated site is deployed.
-- The original schema seeded six non-dress items. This removes them, leaving
-- the six dresses, plus your enquiries and subscribers untouched.
--
-- Prefer to keep them? Open admin.html, edit each non-dress item and use
-- Archive instead of running this file.
-- ============================================================================

delete from public.products
where category in ('sets', 'daytime', 'accessories');
