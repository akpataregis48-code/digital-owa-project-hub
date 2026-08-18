# PROJECTS_DESIGN_AUDIT.md

Audit fonctionnel, visuel et de navigation — **18 août 2026** — machine HP ProBook 470 G5 (8 Go RAM, disque défaillant).

Méthode : tests navigateur réels (Chromium headless), captures programmatiques (overflow, texte coupé, images cassées, éléments hors viewport, contrastes, transitions), tests de clic, vérification console/réseau, audit statique du code (motifs morts).

---

## 1. Digitalia (09-Digitalia) — Vite + React + Supabase — port 5173

**État général : READY** (serveur actif, build SUCCESS, zéro erreur console/réseau sur toutes les pages testées)

| Critère | État |
|---|---|
| Fonctionnel | ✅ 8 pages publiques testées (/, /stores, /signin, /signup, storefront momi, cart, checkout, état « store not found ») |
| Routing | ✅ Toutes les routes matchent (voir INTERACTION_AUDIT.md) |
| Boutons/interactions | ✅ 100 % fonctionnels — **2 bugs corrigés** (voir plus bas) |
| Responsive | ✅ Aucun overflow horizontal, aucun texte coupé, mobile 390px OK |
| Visuel | ✅ Palettes cohérentes (cream/turquoise/sky/ink), radius 12px uniformes, alignements OK |
| Animations | ⚠️ Classe `animate-slide-up` utilisée mais **keyframes absentes** de index.css → animations de hero inertes (rendu correct, effet décoratif non actif) |
| Console | ✅ Aucune erreur |

**Bugs détectés**
- **CRITIQUE (corrigé)** : cliquer sur « Features / Store Builder / Pricing / FAQ » (nav + footer) alors que l'on est déconnecté redirigeait vers `/signin` — le routeur stockait `/#faq` dans le state `path`, aucune route ne matchait. Corrigé : normalisation `route = path.split('#')[0]` + scroll par ancre conservé.
- **MAJEUR (corrigé)** : warning React « Cannot update a component while rendering a different component » sur les redirections (`navigate()` pendant le rendu de `AppRoutes`). Corrigé : composant `Redirect` (navigate dans `useEffect`).
- **MINEUR (non corrigé)** : contraste bouton primaire blanc sur `#FF8A3D` ≈ 2,2:1 (sous WCAG AA 4,5:1) — à assombrir (ex. `#F97316` ou `#EA6A00`).
- **MINEUR (non corrigé)** : nav desktop (`Features…FAQ`) masquée sur mobile **sans menu burger** — navigation par sections absente en mobile.
- **INFO** : FAQ = liste statique (pas un accordéon) — choix de design, pas un bug.

**Fonctionnalité ajoutée** : Upload d'image local/fichier dans le formulaire produit (création + édition) — l'option « Cover image URL » reste intacte. Preview, nom du fichier, boutons Replace/Remove, validation (image/*, max 2 Mo), état d'erreur, badge « Uploaded / Remote URL ». Stockage mock local (data URL) — aucun bucket Supabase n'existe, architecture inchangée (`cover_url` reste une string).

**Build** : ✅ `vite build` OK (1673 modules, ~4-9 s).

---

## 2. IgnisNovaBase (03-IgnisNovaBase) — Next.js + Drizzle — port 3001

**État général : NOT RUNNING** (audité, serveur arrêté après test)

| Critère | État |
|---|---|
| Fonctionnel | ✅ 16/16 routes en 200 (/, /ignis/* 9 pages, /novabase/* 6 pages) |
| Routing | ✅ Complet (voir routes dans le hub) |
| Console | ✅ Aucune erreur sur /, /ignis, /novabase |
| Visuel | ✅ (audit code) palettes cohérentes |
| Bugs | ⚠️ 3 fichiers modifiés non commités (globals.css, ignis/database/page.tsx, ignis/layout.tsx) — à inspecter avant commit |
| ⚠️ Dépôt GitHub **PUBLIC** (`ignisnovabase`) — à privatiser (projet personnel) |

---

## 3. IgnisNovaBase v2 (04-IgnisNovaBase-v2) — Next.js + Drizzle — port 3002

**État général : NOT RUNNING** (audité, serveur arrêté)

- ✅ 7/7 routes testées en 200 (/, /ignis, /ignis/data, /ignis/settings, /novabase, /novabase/sql, /novabase/settings)
- ✅ Aucune erreur console sur /ignis et /novabase
- ⚠️ 3 fichiers modifiés non commités
- ⚠️ Dépôt GitHub **PUBLIC** (`ignisnovabase-v2`) — à privatiser

---

## 4. Digitly (05-DigitalProductSaaS) — Next.js (mock data) — port 3003

**État général : WARNING** (audité, serveur arrêté)

| Critère | État |
|---|---|
| Fonctionnel | ✅ 12/12 routes en 200 + storefront produit + checkout |
| Parcours checkout | ✅ Testé de bout en bout : sélection Carte/Mobile Money, coupon CREATOR10 (-3 €), validation email, paiement → `/checkout/[id]/success` (« COMMANDE CONFIRMÉE ») |
| Console | ✅ Aucune erreur |
| **BUG (non corrigé)** | 🔴 **Lien mort** : « Besoin d'aide ? » = `<a href="#">` dans le footer du checkout — à corriger (mailto support ou page /support) — aucun email support existant, non inventé par prudence |
| INFO | Interface en français, mock data intégrale (aucune dépendance DB) |

---

## 5. PixelVault (06-DigitalProductSaaS-v2) — Next.js + Drizzle — port 3004

**État général : WARNING → corrigé** (audité, serveur arrêté)

| Critère | État |
|---|---|
| Fonctionnel | ✅ 6/6 routes marketing/shop en 200 (/checkout, /cart, /checkout/success, /checkout/failed, /faq, /features, /pricing) |
| **BUG CRITIQUE (corrigé)** | 🔴 Routes dynamiques en **500** (`/store/demo`, `/store/demo/product/test`, `/download/x`) : `DATABASE_URL` pointait vers `saas_platform_v2` **vide** (aucune table). **Corrigé** : création de `drizzle.config.json` + `drizzle-kit push` → 18 tables créées (stores, products, orders, downloads, licences…). Résultat : `/store/demo` → 404 gracieux, `/download/x` → 200 état « introuvable » |
| Console | ✅ Aucune erreur |
| INFO | Interface en français, groupes de routes (shop)/(app)/(marketing)/(auth) |

---

## 6. IgnisNovaBase legacy (07) + 7. IgnisNovaBase v2 legacy (08)

**État général : NOT RUNNING** (copies legacy, non lancées)

- 07 = état commité de 03 (diff : globals.css, ignis/database, ignis/layout, novabase/layout)
- 08 = état commité de 04 (diff : globals.css, ignis/layout, novabase/layout, novabase/sql)
- Conservées pour référence — aucun bug ajouté, aucun correctif nécessaire

---

## 8. Digital OWA Project Hub (dyad-apps/digital-owa-project-hub) — Vite + React + shadcn — port 5174

**État général : READY** (serveur actif)

| Critère | État |
|---|---|
| **Découverte majeure** | 🔴 La galerie n'existait **pas** : `Index.tsx` était la page placeholder « Welcome to Your Blank App » |
| **Corrigé** | ✅ Galerie complète construite : 7 cartes projet (nom, statut READY/WARNING/ERROR/NOT RUNNING, framework, build, GitHub, port, routes cliquables), boutons OPEN PREVIEW / GITHUB, stats header, distinction LOCAL PREVIEW / DEPLOYED (aucun site n'est déclaré hébergé publiquement) |
| Build | ✅ `vite build` OK (13,3 s) |
| Console | ✅ Aucune erreur, aucun overflow |

---

## Synthèse des erreurs visuelles/UX détectées (tous sites)

| # | Site | Problème | Gravité | État |
|---|---|---|---|---|
| 1 | Digitalia | Ancre nav → redirection /signin | Critique | ✅ Corrigé |
| 2 | Digitalia | Warning React setState pendant rendu | Majeur | ✅ Corrigé |
| 3 | Digitalia | Contraste bouton primaire 2,2:1 | Mineur | ⏳ Recommandé |
| 4 | Digitalia | Pas de nav mobile (sections cachées, pas de burger) | Mineur | ⏳ Recommandé |
| 5 | Digitalia | `animate-slide-up` sans keyframes (animations inertes) | Mineur | ⏳ Recommandé |
| 6 | Digitly | Lien mort « Besoin d'aide ? » (href="#") | Mineur | ⏳ Recommandé |
| 7 | PixelVault | 500 sur routes dynamiques (schéma DB absent) | Critique | ✅ Corrigé |
| 8 | Hub | Galerie placeholder inexistante | Majeur | ✅ Corrigé |
| 9 | 03/04 | Dépôts GitHub publics | ⚠️ Confidentialité | ⏳ À privatiser |

## Recommandations générales
1. Privatiser `ignisnovabase` et `ignisnovabase-v2` (projets personnels).
2. Commiter les fichiers modifiés de 03/04 après inspection.
3. Corriger le contraste du `btn-primary` (assombrir l'orange).
4. Ajouter un menu mobile à Digitalia ou rendre la nav visible en `sm:`.
5. Corriger « Besoin d'aide ? » (mailto support ou page /support).
6. Définir les keyframes `slide-up`/`fade-in` dans index.css de Digitalia.
7. Sauvegarder les bases Postgres locales (disque défaillant).
8. Pousser les correctifs Digitalia (commit `781c1be` prêt) et le hub une fois validé.