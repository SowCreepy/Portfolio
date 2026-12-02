# Portfolio

Portfolio en Next.js, avec une base PostgreSQL hébergée sur O2switch (à la place de Supabase).

```
Navigateur -> Next.js (pages + API /api/*) -> utilisateur PostgreSQL en lecture seule -> RLS -> tables
```

## Équivalences avec le TP Supabase

| TP Supabase | Ici |
| --- | --- |
| Table Editor | phpPgAdmin (cPanel) |
| SQL Editor | onglet SQL de phpPgAdmin |
| rôle `anon` + clé publishable | utilisateur `moncompte_lecteur` (lecture seule) |
| clé secret | utilisateur principal cPanel, jamais dans le site |
| `/rest/v1/articles` | `/api/articles` |
| `?slug=eq.portfolio` | `/api/projects/portfolio` |
| `skills(name)` | champ `skills` de chaque projet |
| Storage `portfolio-images` | dossier `public/images` |
| `VITE_SUPABASE_*` | `DATABASE_URL` dans `.env.local`, sans préfixe `NEXT_PUBLIC_` |

## Routes de l'API (GET uniquement)

- `/api/articles` et `/api/articles/[slug]`
- `/api/pages/[slug]`
- `/api/projects` et `/api/projects/[slug]` (avec les compétences via `project_skills`)
- `/api/skills`

Un brouillon (`published_at` vide) ou un slug inconnu renvoie `404`. Un `POST` renvoie `405`.

## Fichiers SQL

- `sql/schema.sql` : tables, droits en lecture seule et politiques RLS
- `sql/seed.sql` : contenus de départ du TP
- `sql/verifications.sql` : requêtes de contrôle du TP

## Lancer en local

```bash
npm install
cp .env.example .env.local   # puis remplir DATABASE_URL
npm run dev
```

La base est sur O2switch : en local on passe par un tunnel SSH.

```bash
ssh -N -L 5433:localhost:5432 moncompte@mondomaine.fr
```

Dans `.env.local`, utiliser alors le port `5433`.
