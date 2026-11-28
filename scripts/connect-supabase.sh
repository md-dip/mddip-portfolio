#!/usr/bin/env bash
# Connects the site to Supabase and redeploys to Firebase Hosting.
# Usage (from the repo root):  bash scripts/connect-supabase.sh
set -euo pipefail

SUPABASE_URL="https://twueuyfsymfggqaibsqq.supabase.co"

echo "Paste the Supabase anon / publishable key (Project Settings > API Keys)."
echo "Input is hidden. Press Enter when done."
read -rs KEY
echo
if [ -z "$KEY" ]; then
  echo "No key entered. Nothing changed." >&2
  exit 1
fi

printf 'VITE_SUPABASE_URL=%s\nVITE_SUPABASE_ANON_KEY=%s\n' "$SUPABASE_URL" "$KEY" > .env
echo ".env written (not committed; it is in .gitignore)."

npm install --no-audit --no-fund
npm run build
npx -y firebase-tools@latest deploy --only hosting --project mddip-portfolio --non-interactive
echo "Done: https://md-dip.web.app"
