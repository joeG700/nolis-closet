-- ============================================================================
-- NOLI'S CLOSET — one-time catalogue migration
-- Run this once in Supabase → SQL Editor after the updated site is deployed.
--
-- 1. Removes the six non-dress items from the original seed.
-- 2. Replaces the fabric-focused product copy with the current site copy.
-- 3. Clears the fabric and care fields, which the shop no longer displays.
--
-- Safe to re-run. Dresses, enquiries and subscribers are never lost.
-- ============================================================================

delete from public.products
where category in ('sets', 'daytime', 'accessories');

update public.products
set fabric = '', care = ''
where slug in ('amara', 'solene', 'adjoa', 'esi', 'naa', 'vivian');

update public.products set name = 'Amara Draped Midi' where slug = 'amara';
update public.products set name = 'Solène Column Gown' where slug = 'solene';
update public.products set name = 'Esi Midi Dress' where slug = 'esi';
update public.products set name = 'Naa Mini Dress' where slug = 'naa';

update public.products set description = 'A quiet showstopper. A softly draped cowl neck falls into a gathered waist that moves beautifully from dinner to dancing. The kind of dress that photographs like a dream.'
where slug = 'amara';

update public.products set description = 'Liquid gold, made for the entrance. A clean column silhouette with delicate straps and a softly scooped neckline catches every light. The kind of dress that needs nothing more than you.'
where slug = 'solene';

update public.products set description = 'Softly structured pleats fall from a self-tie sash into a sweeping maxi hem. The Adjoa is our answer to the wedding-guest dress code — elegant, easy to move in, and impossible to forget.'
where slug = 'adjoa';

update public.products set
  description = 'Romance, refined. A fitted bodice, sheer sleeves that end at the wrist and a beautifully detailed finish. Esi works for the bride''s mother, the rehearsal dinner, or any occasion that calls for a little grace.',
  fit = 'Fitted bodice with a flexible stretch. Model is 5''9" and wears a size S.'
where slug = 'esi';

update public.products set description = 'After-dark glamour with a sculpted waist and a hem that means business. Naa is made for birthday dinners, concerts and the last dance.'
where slug = 'naa';

update public.products set description = 'A bias-cut slip that skims rather than clings, in a deep wine shade that flatters every skin tone. Layer it under a jacket by day, or wear it alone with a heel after six.'
where slug = 'vivian';
