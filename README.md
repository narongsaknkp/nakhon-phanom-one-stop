# NAKHON PHANOM ONE STOP DESTINATION

Discover • Connect • Promote • Grow.
A premium business-discovery platform for local businesses, shops and services across Nakhon Phanom.

## Phase 1 design direction

- Visual direction: Luxury Premium Marketplace × Modern Global Business Platform (A+B)
- Palette: Deep Navy `#0B1F3A`, Mekong Blue `#1F6FA8`, Warm Gold `#C9A24B`, Ivory `#FAF7F0`
- Mobile-first responsive layout, Thai-first typography, business category discovery and district navigation
- The current homepage contains the approved 12 districts and 12 categories. No fictitious business listings, ratings, opening hours, reviews or photos are included.
- Search currently filters the published category and district taxonomy only. Business search and listings will be connected when verified business records are available in Supabase.
- Business Owner Portal is presented as coming soon; registration and paid plans are not enabled.

## Zero-cost stack

Astro static output + Tailwind CSS + Supabase Free + GitHub Free + Cloudflare/Netlify static hosting.
No paid APIs, payment processing or billing integrations are enabled.

## Local development

1. Copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` before deployment.

Database: run `supabase/schema.sql` once in Supabase SQL Editor when ready. Keep all service-role keys and database passwords out of the repository. Only the public/publishable key belongs in browser-side configuration.

## Deployment

Deploy the contents of this project using the existing hosting workflow. Preserve the current Supabase project and environment variables. This archive changes the homepage presentation and styling; it does not replace the database schema or change authentication, hosting, or DNS configuration.
