# Supabase setup

Noli's Closet is a static site. Supabase gives it a live backend without a server:

| What | Where it lives | Who can see it |
| --- | --- | --- |
| Product catalogue | `products` table | Everyone (active items); admin sees archived too |
| Product photography | `product-images` storage bucket | Everyone (public read); admin uploads |
| Closet List sign-ups | `subscribers` table | Admin only |
| Contact enquiries | `enquiries` table | Admin only |

The storefront reads products straight from Supabase. `admin.html` is the private
shop manager where you add, edit, photo-shoot, archive and delete dresses — no code
changes needed for new arrivals.

## 1. Create the project

1. Sign in at [supabase.com/dashboard](https://supabase.com/dashboard) and create a
   Free project (a region close to Ghana — Europe West or South Africa — keeps it
   fast). Save the database password somewhere private.
2. Open **SQL Editor → New query**. Paste the whole of `supabase-schema.sql` and
   click **Run**. This creates the three tables, the photo bucket, the security
   rules and the starting six dresses.
3. Open **Project Settings → API** and copy:
   - **Project URL** (looks like `https://xxxxxxxx.supabase.co`)
   - **Publishable key** (or the legacy **anon** key)

## 2. Connect the website

Open `supabase-config.js` and fill in the two values:

```js
window.SUPABASE_CONFIG = {
  url: "https://xxxxxxxx.supabase.co",
  anonKey: "sb_publishable_...",
  adminEmails: ["joeghartey419@gmail.com"],
};
```

- The publishable/anon key is designed for browsers. Never paste a
  `service_role` or secret key into this file.
- `adminEmails` is the sign-in gate in the admin page. The real protection is the
  row-level security in the SQL, which checks `public.is_admin()` on every write —
  so if you change the admin email, change it in **both** places (and re-run the
  `is_admin` function in SQL).

Once both values are filled in and the page is reloaded, products come from
Supabase. Any error (offline, project paused, key wrong) falls back to the local
catalogue in `assets/js/data.js`, so the shop never appears broken.

## 3. Create the admin login

1. In Supabase open **Authentication → Users → Add user**. Enter
   `joeghartey419@gmail.com` and choose a strong password. Tick
   **Auto Confirm User** (invites also work, but adding the user directly is
   quicker).
2. Open `admin.html` on your site (for example `https://your-site.com/admin.html`
   or locally) and sign in with that email and password.
3. If you get "This account is not authorized", the signed-in email is not in
   `adminEmails` in `supabase-config.js`.

### Password resets

The sign-in screen has **Set or reset password**. Supabase emails a secure link;
open it and you will be asked to choose a new one.

For the link to work, add your site to **Authentication → URL Configuration**:

- **Site URL**: your live site address.
- **Redirect URLs**: add `https://your-site.com/admin.html` (and
  `http://localhost:9000/admin.html` if you preview locally).

## 4. Using the shop manager

Open `admin.html` and sign in.

**Dresses** — *New dress* opens the editor: name, category, price, optional
was-price, badge, feature/availability switches, description, fit,
colours, sizes and a photo. Photos (up to 8 MB) upload to the public bucket.
Dresses appear in the shop in `sort order` (lowest first); the home page shows
the first four marked **featured**. *Archive* hides a dress without deleting it;
*Delete* removes it and its photo permanently.

**Enquiries** — every message from the contact form, with name, contact,
occasion and message. Mark them handled as you reply.

**Subscribers** — everyone who joined the Closet List. Copy the full list when you
are ready to send a campaign.

## Notes

- The Free plan can pause a project after about a week without activity. Store
  visits query the products table, which keeps it active while the shop is used.
  Check Supabase's current quotas and pricing before enabling paid usage.
- The SQL is safe to re-run. Seeded dresses are kept (`on conflict do nothing`);
  your edits, new dresses and sign-ups are never overwritten.
- Images uploaded through the admin are stored in Supabase, so they survive any
  redeploy of the static site. The seeded dress photos ship with the site in
  `assets/images/`.
- Upgrading from an earlier catalogue? Run
  `supabase-migration-dresses-only.sql` once in the SQL Editor to remove the old
  non-dress items and refresh the product copy. It is safe to re-run and never
  touches enquiries or subscribers.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| Shop shows the starting dresses but admin says "Connect the Supabase project" | `supabase-config.js` still has empty `url`/`anonKey`. |
| Admin sign-in fails with "Invalid login credentials" | User not created, or password wrong — reset it from the login screen. |
| "new row violates row-level security policy" | Signed-in email is not the one in `public.is_admin()`; update the SQL function and re-run it. |
| Photo upload fails | Run the storage section of the schema again; check the file is under 8 MB. |
| Password-reset link says invalid | Add `admin.html` to the Redirect URLs allowlist in Authentication → URL Configuration. |
