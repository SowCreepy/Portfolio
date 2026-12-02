-- Création des tables du portfolio (PostgreSQL sur O2switch)
-- À exécuter dans phpPgAdmin, connecté avec l'utilisateur principal cPanel.
-- Avant : remplacer partout « moncompte_lecteur » par le nom complet
-- de l'utilisateur en lecture seule créé dans cPanel.

-- 1. Tables

create table articles (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  cover_url text,
  cover_alt text,
  published_at timestamptz, -- vide = brouillon
  created_at timestamptz not null default now()
);

create table pages (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique,
  content text,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table projects (
  id bigint generated always as identity primary key,
  title text not null,
  slug text not null unique,
  summary text,
  description text,
  cover_url text,
  cover_alt text,
  link_url text,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table skills (
  id bigint generated always as identity primary key,
  name text not null unique,
  category text,
  level text,
  created_at timestamptz not null default now()
);

-- Table de liaison : un projet utilise plusieurs compétences
create table project_skills (
  project_id bigint not null references projects (id) on delete cascade,
  skill_id bigint not null references skills (id) on delete cascade,
  primary key (project_id, skill_id)
);

-- 2. Droits : le site ne peut que lire

revoke all on articles, pages, projects, skills, project_skills from moncompte_lecteur;
grant usage on schema public to moncompte_lecteur;
grant select on articles, pages, projects, skills, project_skills to moncompte_lecteur;

-- 3. RLS : le lecteur ne voit que les lignes publiées

alter table articles enable row level security;
alter table pages enable row level security;
alter table projects enable row level security;
alter table skills enable row level security;
alter table project_skills enable row level security;

create policy "Lire les articles publiés" on articles
  for select to moncompte_lecteur using (published_at is not null);

create policy "Lire les pages publiées" on pages
  for select to moncompte_lecteur using (published_at is not null);

create policy "Lire les projets publiés" on projects
  for select to moncompte_lecteur using (published_at is not null);

create policy "Lire les compétences" on skills
  for select to moncompte_lecteur using (true);

create policy "Lire les liens projet-compétence" on project_skills
  for select to moncompte_lecteur using (true);
