# 📋 RAPPORT D'AUDIT DES PROJETS — DIGITAL OWA

> **Date d'audit :** 2026-08-18 — machine HP ProBook 470 G5
> Ce fichier est l'index global. Rapports détaillés :
> - `PROJECTS_DESIGN_AUDIT.md` — audit fonctionnel, visuel, routing, bugs
> - `INTERACTION_AUDIT.md` — interactions testées une par une
> - Galerie interactive : lancer `npm run dev` (port 5174)

## Matrice Globale

| Projet | Dossier | Framework | Port | GitHub | Visibilité | Statut | Bolt |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Digitalia** | Bureau/GitHub-Deploy/09-Digitalia | Vite + React + Supabase/PostgREST | 5173 | akpataregis48-code/digitalia | 🌐 PUBLIC (GitHub Pages) | ✅ DEPLOYED + LOCAL READY | 🛡️ Nettoyé |
| **IgnisNovaBase** | Bureau/GitHub-Deploy/03-IgnisNovaBase | Next.js + Drizzle | 3001 | akpataregis48-code/ignisnovabase | 🔒 Privé | ✅ audité | N/A |
| **IgnisNovaBase v2** | Bureau/GitHub-Deploy/04-IgnisNovaBase-v2 | Next.js + Drizzle | 3002 | akpataregis48-code/ignisnovabase-v2 | 🔒 Privé | ✅ audité | N/A |
| **Digitly** | Bureau/GitHub-Deploy/05-DigitalProductSaaS | Next.js (mock) | 3003 | — (pas encore) | — | ⚠️ WARNING | N/A |
| **PixelVault** | Bureau/GitHub-Deploy/06-DigitalProductSaaS-v2 | Next.js + Drizzle | 3004 | — (pas encore) | — | ⚠️ WARNING | N/A |
| **IgnisNovaBase legacy** | Bureau/GitHub-Deploy/07-IgnisNovaBase-legacy | Next.js | — | — | — | 📦 archive | N/A |
| **IgnisNovaBase v2 legacy** | Bureau/GitHub-Deploy/08-IgnisNovaBase-legacy-v2 | Next.js | — | — | — | 📦 archive | N/A |
| **Digital OWA Project Hub** | dyad-apps/digital-owa-project-hub | Vite + React + shadcn | 5174 | akpataregis48-code/digital-owa-project-hub | 🌐 PUBLIC (GitHub Pages) | ✅ DEPLOYED | N/A |

L'ancien rapport (2025-02-28) référençait une autre machine et des dépôts `digital-owa/*` inexistants — remplacé par celui-ci.

## Digitalia — note de bascule (2026-08-19)

- **PUBLIC (GitHub Pages)** : `https://akpataregis48-code.github.io/digitalia/` — build CI avec secrets Supabase Cloud (`VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`), **fallback Cloud conservé**, jamais connecté à 127.0.0.1.
- **LOCAL (développement)** : `http://localhost:5173` — PostgreSQL `digitalia_local` (13 tables, 7 lignes) + PostgREST `127.0.0.1:3100` (rôle `digitalia_app`), bascule via `.env.local` (`VITE_DB_MODE=local`). Auth Supabase Cloud partagée.
- **Bascule LOCAL → CLOUD** : retirer `VITE_DB_MODE=local` + `VITE_LOCAL_*` du `.env.local` (aucune autre modification).
- Dépôt : `akpataregis48-code/digitalia` (public — requis pour GitHub Pages sur plan gratuit).
