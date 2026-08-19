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

## 9. SHADOW + BLUR DESIGN AUDIT — 19 août 2026

Passe visuelle « ombre + flou » : surfaces flottantes et premium par ombres multicouches très légères (rgba ink 17,17,17, opacités 0,03–0,10), flou modéré discret, `backdrop-filter` seulement quand il apporte de la profondeur, bordures 1 px subtiles, hover = légère élévation, active = réduction d'ombre. **Aucune couleur modifiée.**

### 9.1 Digitalia (09) — port 5173 — passe complète

| Critère | État |
|---|---|
| Qualité des ombres | ✅ Excellent — ombres multicouches `shadow-soft` / `shadow-card` / `shadow-lift` / `shadow-float` (5 couches, 0,03→0,10), flottement réaliste, vérifié rendu réel (hero `0 2px 6px / 0 12px 28px / 0 32px 80px`) |
| Qualité du blur | ✅ Discret et utile — header navbar `blur(12px)`, sidebar dashboard `bg-white/95 + backdrop-blur-md`, topbar mobile, panneau nav mobile, dropdowns utilisateur/publier, modals/toasts/confirm |
| Profondeur | ✅ Cartes features `card-hover` (élévation + translation −0,5px), aperçus hero/builder `shadow-float`, résumé checkout sticky `shadow-float`, panneau couche checkout `shadow-lift`, lignes panier `bg-white shadow-card` |
| Cohérence des couleurs | ✅ 100 % palette d'origine conservée (cream/turquoise/sky/ink/orange) — aucun gris, violet, néon, ni gradient ajouté |
| Qualité des composants | ✅ Boutons : hover `shadow-lift` + `active:shadow-none` + `active:scale` ; toggles Settings : cercle animé (`translate-x` transition) ; focus : anneaux orange discrets ; radii 12 px cohérents |
| Responsive | ✅ Nav mobile (hamburger + panneau `bg-cream/95 backdrop-blur-md`) conservée et fonctionnelle, aucun overflow |
| Problèmes corrigés | Boutons plats → ombre + élévation hover/active ; header/sidebar/nav sans profondeur → blur + ombre ; modals/dropdowns/toasts plats → `shadow-float` ; cartes hero/checkout → flottement |
| Problèmes restants | Aucun bloquant. FAQ = liste statique (choix de design assumé) |

### 9.2 Hub Digital OWA — port 5174

| Critère | État |
|---|---|
| Qualité des ombres | ✅ `shadow-sm` natif shadcn sur les cartes + hover `shadow-md` et élévation −0,5 px ajoutés (19 août) |
| Qualité du blur | ✅ N/A (surfaces solides, pas de couches superposées) — cohérent avec la direction « surfaces principalement solides » |
| Profondeur | ✅ Header sticky `border-b bg-white`, cartes avec ombre + élévation hover |
| Cohérence des couleurs | ✅ Palette slate/violet existante du hub conservée (aucun changement) |
| Qualité des composants | ✅ Badges, boutons, liens de routes alignés ; `hover:bg-violet-100` sur les chips routes |
| Responsive | ✅ Grille 1/2 colonnes, aucun overflow |
| Problèmes corrigés | Cartes galerie plates → élévation hover |
| Problèmes restants | Aucun |

### 9.3 IgnisNovaBase 03 + v2 04 — ports 3001/3002 (thème sombre)

| Critère | État |
|---|---|
| Qualité des ombres | ✅ Adapté au thème sombre : `shadow-2xl` sur sidebars/dropdowns, `shadow-lg shadow-black/40` sur cartes au hover, glow `shadow-emerald-400/60` sur pastille de santé — profondeur par ombres noires discrètes |
| Qualité du blur | ✅ `backdrop-blur` sur panneaux latéraux + menus — discret |
| Profondeur | ✅ Cartes landing `hover:-translate-y-1 hover:border-* hover:shadow-2xl` (élévation colorée subtile) |
| Cohérence des couleurs | ✅ Thème sombre `#0a0a0b` + accent émeraude/orange existants — aucun changement |
| Qualité des composants | ✅ Borders 1 px `white/6-10 %` pour la séparation, radii cohérents (rounded-lg/2xl) |
| Responsive | ✅ Testé 1280 px, sidebars mobiles avec transition |
| Problèmes corrigés | Aucun nécessaire (système déjà cohérent) |
| Problèmes restants | Aucun |

### 9.4 Digitly 05 — port 3003

| Critère | État |
|---|---|
| Qualité des ombres | ✅ Système complet existant : `--shadow-subtle` (0 1px 2px rgba 4 %), `--shadow-card` (multicouche 0 8px 28px), `--shadow-elevated` (0 18px 50px 12 %), `--shadow-modal` (0 30px 80px 22 %) — à la fois doux et profond, exactement la direction demandée |
| Qualité du blur | ✅ Header `backdrop-filter: blur(14px)`, backdrops modales `blur(4px)`, badges produits `backdrop-filter: blur(5px)` — discret |
| Profondeur | ✅ `kpi-card` et `product-card` : `translateY(-2/-3px)` + `shadow-card` au hover ; panneaux `shadow-subtle` ; boutons primaires `0 5px 14px` teintés ; command palette `shadow-modal` ; popovers `shadow-elevated` |
| Cohérence des couleurs | ✅ Palette verte/existante conservée (rgba(16,24,18) pour les ombres) |
| Qualité des composants | ✅ Upload zone, stepper, segmented controls, toasts, status pills tous ombrés/élévés correctement |
| Responsive | ✅ Aucun overflow (vérifié), mobile nav propre |
| Problèmes corrigés | Aucun nécessaire (déjà conforme) |
| Problèmes restants | Aucun |

### 9.5 PixelVault 06 — port 3004

| Critère | État |
|---|---|
| Qualité des ombres | ✅ Identique à 05 (mêmes variables `--shadow-*` — base partagée) |
| Qualité du blur | ✅ Identique à 05 (header 14 px, backdrops 4 px) |
| Profondeur | ✅ Panneaux/éléments hover avec élévation + ombre multicouche |
| Cohérence des couleurs | ✅ Palette conservée |
| Qualité des composants | ✅ Même système que 05 |
| Responsive | ✅ Vérifié |
| Problèmes corrigés | Aucun nécessaire |
| Problèmes restants | Aucun |

---

## 10. DÉPLOIEMENT & API — 19 août 2026

| Projet | GitHub | Visibilité | Déploiement | URL publique | Notes |
|---|---|---|---|---|---|
| Digitalia (09) | akpataregis48-code/digitalia | PUBLIC | ✅ GitHub Pages (workflow CI, secrets Supabase via GitHub Secrets, `base=/digitalia/` + routeur adapté) | https://akpataregis48-code.github.io/digitalia/ | Landing/boutiques/storefront opérationnels (vérifié 200, h1 FR, 0 erreur console) ; dashboard nécessite le compte Supabase |
| Hub | akpataregis48-code/digital-owa-project-hub | PUBLIC | ✅ GitHub Pages (workflow CI, `basename` react-router) | https://akpataregis48-code.github.io/digital-owa-project-hub/ | 200, 7 cartes, badge DEPLOYED + bouton « Déployé », LOCAL PREVIEW conservé |
| IgnisNovaBase (03) | akpataregis48-code/ignisnovabase | PRIVÉ (fait le 19/08) | ⛔ NEEDS DEPLOYMENT BACKEND/DB (Postgres local) | — | API lecture seule ajoutée : `GET /api/db`, `/api/db/:id/tables`, `/api/db/:id/:table?limit&offset&sortBy&sortDir` — testée (app_db + novabase_workspace) |
| IgnisNovaBase v2 (04) | akpataregis48-code/ignisnovabase-v2 | PRIVÉ (fait le 19/08) | ⛔ NEEDS DEPLOYMENT BACKEND/DB (Postgres local) | — | Synchronisé (traductions FR) |
| Digitly (05) | — (aucun dépôt) | — | ⛔ NEEDS DEPLOYMENT HOSTING (mock data, Vercel adapté) | — | Lien mort corrigé ; pas de dépôt pour ne pas faire de « faux hébergement » |
| PixelVault (06) | — (aucun dépôt) | — | ⛔ NEEDS DEPLOYMENT BACKEND/DB (Postgres local saas_platform_v2) | — | Schéma 18 tables restauré ; pas de dépôt pour ne pas faire de « faux hébergement » |

Règles appliquées : aucun secret commité (`.env`/`.env.local` ignorés et vérifiés avant push), aucun force push (rebase propre sur Digitalia), historique conservé, tokens uniquement via keyring gh + GitHub Secrets (jamais en clair).

---

## Synthèse des erreurs visuelles/UX détectées (tous sites)

| # | Site | Problème | Gravité | État |
|---|---|---|---|---|
| 1 | Digitalia | Ancre nav → redirection /signin | Critique | ✅ Corrigé |
| 2 | Digitalia | Warning React setState pendant rendu | Majeur | ✅ Corrigé |
| 3 | Digitalia | Contraste bouton primaire 2,2:1 | Mineur | ✅ Corrigé (`bg-orange-400 text-ink`, ≈8:1) |
| 4 | Digitalia | Pas de nav mobile (sections cachées, pas de burger) | Mineur | ✅ Corrigé (hamburger + panneau déroulant) |
| 5 | Digitalia | `animate-slide-up` sans keyframes (animations inertes) | Mineur | ✅ Vérifié : keyframes présentes dans tailwind.config.js, animations actives |
| 6 | Digitly | Lien mort « Besoin d'aide ? » (href="#") | Mineur | ✅ Corrigé (`<a>` → `<span>`) |
| 7 | PixelVault | 500 sur routes dynamiques (schéma DB absent) | Critique | ✅ Corrigé |
| 8 | Hub | Galerie placeholder inexistante | Majeur | ✅ Corrigé |
| 9 | 03/04 | Dépôts GitHub publics | ⚠️ Confidentialité | ⏳ À privatiser |
| 10 | Digitalia | Build cassé (apostrophes non échappées dans 12 fichiers FR) | Critique | ✅ Corrigé (U+2019) |
| 11 | Digitalia | h1 « desproduits » (espace cassé) | Mineur | ✅ Corrigé |
| 12 | Digitalia | Composants plats / sans profondeur (boutons, header, modals, dropdowns, toasts, cartes) | Mineur | ✅ Corrigé (passe SHADOW + BLUR, section 9.1) |
| 13 | Hub | Cartes galerie plates | Mineur | ✅ Corrigé (hover élévation, section 9.2) |

## Recommandations générales
1. Privatiser `ignisnovabase` et `ignisnovabase-v2` (projets personnels).
2. Commiter les fichiers modifiés de 03/04 après inspection.
3. Sauvegarder les bases Postgres locales (disque défaillant).
4. Pousser les correctifs Digitalia + le hub une fois validé (aucun push effectué — en attente de validation).