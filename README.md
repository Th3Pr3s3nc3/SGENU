# SGENU Website — Next.js + Easy Staff Admin

Modern redesign for **Shakirah Girl Empowerment Network UG (SGENU)** (`sgenu.org`).

## Features
- **Public Website**: Home (with Quick Donate card & 3-tab action bar), About, Programs, Our Team, Events, Gallery, Contact, and Uganda-friendly Donate page (MTN MoMo, Airtel Money, Card/Flutterwave, Bank).
- **Easy Staff Admin (`/admin`)**: Login-protected dashboard to add/edit/reorder **Team Members**, **Events**, **Programs**, **Gallery Photos** (with direct image upload), **Impact Stats**, **Testimonials**, **Contact/MoMo Settings**, and view **Inbox & Donation Pledges**.

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000` (or `/admin` to manage content).

Default local credentials in `.env.local`:
- Email: `admin@sgenu.org`
- Password: `sgenu-admin-2026`

> **Important:** Before deploying publicly, update `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SECRET` in your hosting environment variables.

## Pointing `sgenu.org` from Hostinger
1. **Option A — Node Hosting / Hostinger VPS / Coolify / Railway / Render**:
   - Deploy this Next.js app (`npm run build && npm start`) so `data/site-data.json` and `public/uploads/` persist on disk.
   - In **Hostinger → Domains → DNS / Nameservers**, update the **A** record (`@`) and **CNAME** (`www`) to your new server/host IP.
   - **Keep all existing `MX`, `SPF`, and `DKIM` DNS records untouched** so `@sgenu.org` email keeps working with zero downtime.
2. **Option B — Serverless Hosting (Vercel / Netlify)**:
   - Because serverless functions have an ephemeral filesystem, swap `src/lib/store.ts` and `/api/admin/upload` to read/write to **Supabase** (Postgres + Storage) before deploying to Vercel.
