-- Vérifications du TP, à lancer une par une dans phpPgAdmin.
-- Remplacer « moncompte_lecteur » comme dans schema.sql.

-- Clés de la table de liaison : 1 clé primaire (p) et 2 clés étrangères (f)
select conname, contype
from pg_constraint
where conrelid = 'public.project_skills'::regclass
order by conname;

-- RLS activée : true pour les 5 tables
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;

-- Une politique SELECT par table
select tablename, policyname, cmd, qual
from pg_policies
where schemaname = 'public'
order by tablename;

-- Le lecteur peut lire mais pas écrire : true puis false
select
  has_table_privilege('moncompte_lecteur', 'public.articles', 'SELECT') as can_read,
  has_table_privilege('moncompte_lecteur', 'public.articles', 'INSERT') as can_write;
