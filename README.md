# Noli's Closet

Dress boutique in Accra, Ghana — a static storefront with a live product
catalogue, private shop manager and WhatsApp checkout.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home, featured dresses, lookbook |
| `shop.html` | Full collection with category, size, price and search filters |
| `about.html` | The house story |
| `contact.html` | Styling enquiries, delivery and FAQs |
| `admin.html` | Private shop manager (product CRUD, enquiries, subscribers) |

## Backend

Supabase powers the live catalogue, product photos, newsletter sign-ups and
contact enquiries. Setup instructions are in [`SUPABASE_SETUP.md`](SUPABASE_SETUP.md).

- `supabase-schema.sql` — tables, security policies, photo bucket and seed data
- `supabase-cleanup-dresses-only.sql` — one-time removal of the original non-dress items
- `supabase-config.js` — project URL and publishable key

Until `supabase-config.js` is filled in, the storefront falls back to the
bundled catalogue in `assets/js/data.js`, so the site never appears broken.

## Preview locally

```sh
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deploy

The site is plain HTML, CSS and JavaScript — serve the repository root from any
static host. On GitHub Pages it is published from the `main` branch root.
