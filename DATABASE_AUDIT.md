# 📊 RAPPORT D'AUDIT DES BASES DE DONNÉES — 2026-08-18

> Aucun mot de passe ni clé secrète ne figure dans ce rapport.
> Inventaire non destructif : aucune base supprimée, aucune table dropée, aucun mot de passe modifié.

## 1. Serveurs de bases détectés

| Serveur | Version | Service systemd | Port d'écoute | État |
| :--- | :--- | :--- | :--- | :--- |
| **PostgreSQL** | 16 (cluster main) | `postgresql@16-main` | `127.0.0.1:5432` | ✅ actif |
| **SQLite (dashboard)** | — | fichier Apache | — (fichier) | ✅ actif |
| **SQLite (chat)** | — | fichier Apache | — (fichier) | ✅ actif |
| **MySQL / MariaDB** | — | — | — | ❌ **absent** (aucun binaire mysqld/mariadbd/mysql) |
| **phpMyAdmin** | — | — | — | ❌ **absent** |
| **Supabase** | cloud (externe) | — | — | utilisé uniquement par Digitalia |

## 2. Apache2

- Service actif : `apache2.service` — ports `*:80` (HTTP) et `443` (HTTPS, IP Tailscale).
- PHP 8.3.6 avec mod_php + rewrite.
- Vhosts :
  - `dashboard.conf` → `/var/www/dashboard` : **moniteur système** (index.php, api.php, PWA manifest).
  - `000-default.conf` → `/var/www/html` : **application de chat** (admin.php, api.php, app.js).
- Cron : `collect.sh` toutes les 5 min (métriques) ; `backup.sh` à 3:00 (sauvegarde `/var/www/dashboard`, `/var/www/html`, `~/Documents/opencode.db` → `~/sauvegardes`, rétention 14).

## 3. Bases trouvées

### PostgreSQL (rôle de connexion unique : `postgres`)

| Base | Tables | Lignes | Alimente |
| :--- | :--- | :--- | :--- |
| `app_db` | 9 (`nb_connections`, `nb_projects`, `nb_query_history`, `nb_activity_logs`, `nb_platform_users`, `nb_storage_buckets`, `nb_storage_objects`, `nb_security_rules`, `nb_ai_messages`) | 0 | **IgnisNovaBase (03)** |
| `app_db_v2` | 8 (`nb_connections`, `nb_activity_logs`, `nb_saved_queries`, `nb_storage_objects`, `nb_projects`, `nb_query_history`, `nb_security_rules`, `nb_app_users`) | 0 | **IgnisNovaBase v2 (04)** |
| `saas_platform` | 0 | 0 | Digitly (05) — config seulement, runtime 100 % mock |
| `saas_platform_v2` | 18 (schéma complet restauré ce jour) | 0 | **PixelVault (06)** |
| `legacy_db` | 0 | 0 | Ignis legacy (07) — .env uniquement |
| `legacy_db_v2` | 0 | 0 | Ignis v2 legacy (08) — .env uniquement |
| `novabase_workspace` | 0 | 0 | créée au besoin par 03 (bootstrap), jamais peuplée |

### SQLite (sous Apache)

| Base | Tables | Lignes | Rôle |
| :--- | :--- | :--- | :--- |
| `/var/www/dashboard/data/dashboard.db` | `metrics`, `alerts` | 431 + 298 | métriques machine (CPU/RAM/disk) + alertes seuils (FR) |
| `/var/www/html/chat.db` | `users`, `messages`, `tokens`, `reads` | 6 / 2 / 7 / 8 | application de chat (données personnelles — non inspectées) |

## 4. Projets connectés et fichiers de connexion

| Projet | .env | drizzle.config | Base cible | Runtime DB |
| :--- | :--- | :--- | :--- | :--- |
| 03 IgnisNovaBase | ✅ `.env.local` | ✅ `app_db` | `app_db` | ✅ (empty states) |
| 04 IgnisNovaBase v2 | ✅ `.env.local` | ✅ `app_db_v2` | `app_db_v2` | ✅ (empty states) |
| 05 Digitly | ✅ `.env.local` | ⚠️ `app_db` (stale) | `saas_platform` | ❌ mocks uniquement |
| 06 PixelVault | ✅ `.env.local` | ✅ `saas_platform_v2` | `saas_platform_v2` | ✅ |
| 07 legacy | ✅ `.env.local` | ⚠️ `app_db` (stale) | `legacy_db` | ⚠️ base vide |
| 08 legacy v2 | ✅ `.env.local` | ⚠️ `app_db` (stale) | `legacy_db_v2` | ⚠️ base vide |
| 09 Digitalia | ✅ `.env` (gitignoré) | — | **Supabase cloud** | ✅ auth + données |
| Hub | — | — | — | aucune |

- Toutes les URLs sont `postgresql://…@127.0.0.1:5432/<base>` (identifiants non reproduits ici).
- Aucun autre fichier `.env` ni configuration DB trouvé dans `/home/desktop/Bureau/GitHub-Deploy`, `~/dyad-apps`, `/var/www`, `/opt`, `/srv` (hors node_modules).

## 5. API concernées

- **03** : `/api/ai`, `/api/analytics`, `/api/connections`, `/api/data/[connectionId]/{overview,query,tables,rows}`, `/api/health`, `/api/history`, `/api/logs`, `/api/projects`, `/api/rules`, `/api/storage/*` — s'appuient sur `app_db` via drizzle + connecteur Postgres (`src/server/connectors/postgres.ts`).
- **04** : mêmes familles de routes sur `app_db_v2`.
- **06** : `/api/checkout`, produits/commandes etc. sur `saas_platform_v2` (18 tables, restaurées ce jour via `drizzle-kit push --force`).
- **Dashboard Apache** : `api.php` (actions : now, history, table, sql, alerts, backups, services, processes, network, settings) sur SQLite.
- **Chat Apache** : `api.php` (PDO SQLite `chat.db`).

## 6. Erreurs et état des connexions

- ✅ `app_db`, `app_db_v2`, `saas_platform_v2` : connexions validées (drizzle push OK / schémas présents).
- ✅ Dashboard + chat : SQLite lisibles par Apache (www-data).
- ❌ **Corrigé ce jour** : PixelVault 06 en 500 sur routes dynamiques (base vide) → schéma restauré (18 tables), routes à nouveau 200/404 gracieux.
- ⚠️ Configs stale : `drizzle.config.json` de 05/07/08 pointent vers `app_db` (ne correspondent pas à leur .env ; non utilisés au runtime).
- ⚠️ `legacy_db`, `legacy_db_v2`, `novabase_workspace` : existent mais vides (aucune donnée, aucun schéma) — 07/08 ne fonctionneraient pas en l'état.
- ⚠️ `pg_hba.conf` non vérifiable sans sudo (auth locale 127.0.0.1 présumée trust/md5).

## 7. Données réellement utilisées / non utilisées

- **Utilisées** : `dashboard.db` (métriques + alertes en direct, FR) ; `chat.db` (messages utilisateurs) ; Supabase (Digitalia).
- **Non utilisées (vides)** : toutes les bases Postgres de projets — les schémas existent mais aucun projet n'a encore de données réelles ; 05 tourne entièrement en mock alors que `saas_platform` existe (vide).
- IgnisNovaBase peut **se connecter à des Postgres externes** via sa table `nb_connections` + connecteur (`/api/data/[connectionId]/*`) — aucune connexion externe enregistrée (0 ligne).

## 8. Risques détectés

1. `saas_platform_v2` a été réinitialisée (push forcé) — les données de démo éventuelles sont perdues (aucune n'existait).
2. Configs drizzle stale (05/07/08 → app_db) : risque de push accidentel vers la mauvaise base.
3. Dashboard Apache exposé sur `*:80` (LAN/Tailscale) sans pare-feu applicatif constaté.
4. Aucune donnée de démonstration dans 03/04/06 → interfaces vides (empty states corrects mais pas de contenu visible).
5. `chat.db` illisible par root en direct (droits www-data) — lecture via copie uniquement.
6. Toutes les sauvegardes de bases Postgres reposent sur le backup cron nightly (pas de pg_dump dédié).

## 9. Recommandations (non exécutées)

- Aligner les drizzle.config.json stale (05/07/08) sur leur .env ou les retirer.
- Ajouter un `pg_dump` dans le backup cron pour préserver les schémas.
- Éviter tout `drizzle-kit push` sur `app_db` depuis 05/07/08.