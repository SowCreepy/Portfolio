-- Contenus de départ du TP (6 lignes de contenu, dont un article brouillon)
-- À exécuter après schema.sql, avec l'utilisateur principal cPanel.

insert into articles (title, slug, excerpt, content, published_at) values
  ('Pourquoi TypeScript strict', 'typescript-strict', 'Un exemple avec typage du portfolio.',
   E'# TypeScript strict\n\nLe mode strict attrape les erreurs avant qu''elles arrivent en production.', now()),
  ('Article brouillon', 'article-brouillon', 'Cet article ne doit pas apparaître sur le site.',
   E'# Brouillon\n\nPas encore publié.', null);

insert into pages (title, slug, content, published_at) values
  ('À propos', 'about',
   E'Je suis Romain, étudiant en développement web.\n\nJ''aime construire des applications simples et utiles.', now());

insert into projects (title, slug, summary, description, published_at) values
  ('Portfolio', 'portfolio', 'Mon portfolio en Next.js et PostgreSQL.',
   E'Site hébergé sur O2switch, avec une base PostgreSQL protégée par RLS et une API REST en lecture seule.', now());

insert into skills (name, category, level) values
  ('TypeScript', 'Langage', 'Intermédiaire'),
  ('React', 'Framework', 'Intermédiaire');

insert into project_skills (project_id, skill_id)
select projects.id, skills.id
from projects, skills
where projects.slug = 'portfolio' and skills.name in ('TypeScript', 'React');
