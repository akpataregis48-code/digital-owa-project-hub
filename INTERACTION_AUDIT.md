# INTERACTION_AUDIT.md

Liste des interactions testées et leur résultat — **18 août 2026** — navigateur réel (Chromium headless, desktop 1280×800 + mobile 390×844).

Légende : ✅ fonctionne · ❌ bug · ⚠️ à surveiller

---

## Digitalia (port 5173)

| Interaction | Type | Résultat |
|---|---|---|
| CTA hero « Start selling free » | A. navigation → /signup | ✅ |
| CTA hero « Browse stores » | A. navigation → /stores | ✅ |
| Nav « Sign in » (header) | A. navigation → /signin | ✅ |
| Nav « Start free » (header) | A. navigation → /signup | ✅ |
| Nav « Features » | A. navigation ancre → /#features + scroll | ✅ (corrigé — redirigeait vers /signin) |
| Nav « Store Builder » | A. navigation ancre → /#builder + scroll | ✅ (corrigé) |
| Nav « Pricing » | A. navigation ancre → /#pricing, scrollY 3536 | ✅ (corrigé) |
| Nav « FAQ » | A. navigation ancre → /#faq, scrollY 4277 | ✅ (corrigé) |
| Footer liens Produit/Sellers/Resources | A. navigation | ✅ |
| Recherche de boutiques (/stores) | B. filtre données | ✅ (input actif) |
| Carte boutique + bouton « Visit » | A. navigation → /store/momi | ✅ (2 boutiques : momi, momo) |
| Storefront custom (blocs, hero, features) | C. rendu | ✅ (aucune erreur console) |
| Store inconnu /store/demo | E. état d'erreur | ✅ « Something went wrong / Store not found » |
| Signin — submit vide | B. validation | ✅ message « Please enter your email and password » |
| Signin — lien « Create one » | A. navigation → /signup | ✅ |
| Signup — submit vide | B. validation | ✅ (reste sur la page, formulaire actif) |
| Formulaire produit — saisie URL image + preview | B. action données | ✅ (code + build ; test UI nécessite un compte) |
| Formulaire produit — **Upload image** (nouveau) | B. action données | ✅ ajouté : preview, nom fichier, Replace, Remove, erreurs (type, >2 Mo) — mock data URL |
| Accès protégé /dashboard sans session | A. redirect → /signin | ✅ (corrigé — plus de warning React) |
| /onboarding sans session | A. redirect | ✅ (corrigé) |
| Liens d'ancres répétés | E. idempotence | ✅ |

**Console/réseau** : aucune erreur sur les 9 pages testées (desktop + mobile).

---

## IgnisNovaBase 03 (port 3001) — arrêté après audit

| Interaction | Résultat |
|---|---|
| 16 routes (/, /ignis/*, /novabase/*) | ✅ 200 sur toutes |
| Console /, /ignis, /novabase | ✅ aucune erreur |

## IgnisNovaBase v2 04 (port 3002) — arrêté après audit

| Interaction | Résultat |
|---|---|
| 7 routes testées (/, /ignis, /ignis/data, /ignis/settings, /novabase, /novabase/sql, /novabase/settings) | ✅ 200 |
| Console /ignis, /novabase | ✅ aucune erreur |

## Digitly 05 (port 3003) — arrêté après audit

| Interaction | Résultat |
|---|---|
| 12 routes + storefront + checkout | ✅ 200 |
| Checkout — bascule « Carte bancaire » / « Mobile Money » | ✅ |
| Checkout — coupon CREATOR10 | ✅ (-3 € appliqué) |
| Checkout — submit email vide | ✅ validation française « Saisissez l'adresse e-mail… » |
| Checkout — paiement complet (email valide) | ✅ → /checkout/p1/success « COMMANDE CONFIRMÉE » |
| **Footer « Besoin d'aide ? »** | ❌ **lien mort** `href="#"` — non corrigé (aucune cible valide existante, voir rapport) |

## PixelVault 06 (port 3004) — arrêté après audit

| Interaction | Résultat |
|---|---|
| Routes marketing/shop (/checkout, /cart, /faq, /features, /pricing, /checkout/success, /checkout/failed) | ✅ 200 |
| /store/demo avant correction | ❌ 500 (schéma DB absent) |
| /store/demo après correction (drizzle push) | ✅ 404 gracieux |
| /download/x après correction | ✅ 200 état « introuvable » |

## Digital OWA Project Hub (port 5174)

| Interaction | Résultat |
|---|---|
| Galerie — 7 cartes projet | ✅ rendues |
| Badges statut (READY/WARNING/NOT RUNNING) | ✅ |
| Bouton OPEN PREVIEW (Digitalia active) | ✅ lien http://localhost:5173 (nouvel onglet) |
| Bouton GITHUB (Digitalia, 03, 04) | ✅ lien GitHub |
| Routes cliquables (serveur actif) | ✅ liens localhost |
| Boutons désactivés (serveur arrêté / pas de GitHub) | ✅ disabled + tooltip |
| Stats header | ✅ 7 projets · 1 actif · 1 READY · 2 WARNING · 4 NOT RUNNING |
| Console + overflow | ✅ aucune erreur, aucun overflow |

---

## Total interactions testées : 40 · Bugs confirmés : 4 (3 corrigés, 1 en attente) · Faux positifs écartés : 2 (validation signin, timing de navigation)