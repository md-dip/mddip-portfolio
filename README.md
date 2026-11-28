# Md. Dip, Portfolio

React (Vite) portfolio that reads its content from **Supabase** and deploys to **Firebase Hosting** (`your-project.web.app`).

```
mddip-portfolio/
├─ public/                 images (me.png, project screenshots, favicon)
├─ src/
│  ├─ components/          Hero, DecodeHeadline, DeployBoard, Terminal, IdCard, Sections, ProjectArt, Icons, LinkButtons
│  ├─ data/content.json    all site content (bundled fallback + source for the seed)
│  ├─ lib/                 supabase client, useContent hook, helpers
│  ├─ App.jsx  main.jsx  index.css
├─ supabase/schema.sql     tables + public read-only RLS
├─ supabase/seed.sql       your current content (generated)
├─ scripts/generate-seed.mjs
├─ firebase.json  .firebaserc  .env.example
```

## 1. Run locally

```bash
npm install
cp .env.example .env      # fill in after step 2 (optional for local dev)
npm run dev               # http://localhost:5173
```

Without `.env` the site still works, using `src/data/content.json`.

## 2. Set up Supabase

1. Create a project at supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Go to **Project Settings → API** and copy the **Project URL** and **anon public** key into `.env`:

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

The anon key is meant to be public. Row Level Security only allows **reading**; nobody can change your data from the website.

### Editing content later
Edit rows in **Supabase → Table Editor** (projects, experiences, deployments, education, papers, skill_groups, profile). Changes show on the live site on the next page load, no redeploy needed.

- `links` columns use this format: `[{"label":"Demo","url":"https://..."},{"label":"Code","url":"https://github.com/..."}]`. GitHub links become **Code** buttons; everything else becomes **Demo**.
- `sort` controls the order.
- Project `screenshot` can be `/file.webp` (put the file in `public/` and redeploy) or a full image URL, for example from Supabase Storage.
- `icon` (experiences): `brief`, `code`, `sign`, `scroll`, `board`, `flask`.
- `art` (projects without a screenshot): `health`, `board`, `school`, `cells`, `ev`, `water`.

If you prefer editing `src/data/content.json` instead, run `npm run seed:sql` and paste the new `supabase/seed.sql` into the SQL Editor.

## 3. Deploy to Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase use mddip-portfolio                # project already created; deploys to the md-dip site
# if you use a different id, change it in .firebaserc
npm run deploy                             # builds, then deploys dist/ to Hosting
```

Your site will be live at `https://md-dip.web.app`.

Note: Vite bakes the `VITE_*` values into the build, so keep `.env` filled in on the machine you deploy from.
