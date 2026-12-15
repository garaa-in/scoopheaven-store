# Scoopheaven

Static storefront hosted on Render, with real order requests and tracking backed by Supabase. Order requests reserve no stock. Scoopheaven accepts prepaid UPI and confirms payments manually.

## Deployment

Render publishes `public` from the `main` branch. The production order API is the `scoop-orders` Supabase Edge Function. The browser configuration only contains an anonymous key. Keep the Supabase service-role key in the Edge environment.

The database definition is in `supabase/schema/scoop_order_backend.sql`. The SQL and Edge Function are already deployed to the Scoopheaven Supabase project. The function allows browser requests from the production origin. A local static server can preview the store without issuing production order requests from its browser origin.

## Store operations

1. Open the Scoopheaven project in Supabase and select **Table Editor**, then **scoop_orders**.
2. Review new rows with status `received`. Confirm delivery, availability, and how the customer should pay using the contact details on that row.
3. Enter the shipping charge in `delivery_fee_rupees` (use zero for free delivery) and set the order to `confirmed`. The customer can then see the total and payment QR in tracking. Verify the credit in your bank or merchant app before setting `payment_status` to `paid`. For WhatsApp orders, share the QR and total in chat after confirming the order. Add the courier HTTPS tracking link when available.
4. Set status to `confirmed`, `packing`, `shipped`, `delivered`, or `cancelled` as appropriate. The customer can see the status with their tracking ID and email.
5. Keep the storefront display prices and the server-side `scoop_products` prices in sync when changing the catalog.

The database blocks dispatch of unpaid website orders. Order emails, automatic shipping updates, and payment reconciliation are separate integrations.

## Catalog pages

After editing the catalog in `public/store.js`, run `node scripts/build-product-pages.mjs` and commit the regenerated product pages and sitemap. Product prices are also stored in the server-side `scoop_products` table.
