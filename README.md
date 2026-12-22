# CPS E-Sevai Maiyam Website

Bilingual (Tamil/English), mobile-responsive website starter for CPS E-Sevai Maiyam, Indur, Dharmapuri.

## Included
- Home page, service categories, About and Contact sections
- Tamil / English language switch
- WhatsApp enquiry links connected to 9944894566
- Application ID tracking UI
- Supabase-ready tracking database SQL
- CPS logo SVG

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Install the VS Code extension **Live Server**.
4. Right-click `index.html` → **Open with Live Server**.

You can also deploy the static files to GitHub Pages, Netlify, or Vercel.

## Enable real application tracking
Tracking needs a database. The website is prepared for Supabase, but it will show a setup message until credentials are configured.

1. Create a free project at https://supabase.com/
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and anon/public key.
4. Open `app.js` and replace:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_KEY`
5. In Supabase Authentication, create an admin account. Do not expose admin credentials in this website.
6. Add and update application rows from the Supabase Table Editor while signed in as the project owner/admin. Keep the Supabase service-role key private.

Status values supported: `Submitted`, `Processing`, `Completed`, `Rejected`.

Example row:
- application_id: `CPS20260001`
- status: `Processing`

The public website displays only application ID, status, and last-updated time. Do not store Aadhaar numbers, OTPs, passwords, identity documents, or other sensitive personal data in this tracking table.

## Important service disclaimer
CPS E-Sevai Maiyam is an independent service centre, not a government department. Use only services actually offered by the centre. Government service availability, fees, and approval decisions are determined by the relevant official authority.

## Contact details included
- WhatsApp: +91 99448 94566
- Location: Indur, Dharmapuri
- Address: Opposite Central Cooperative Bank, Indur.
