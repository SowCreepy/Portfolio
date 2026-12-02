-- Ajout des projets ReverseToys et Orava, des compétences de la maquette,
-- des images et d'un article plus complet.
-- À exécuter une seule fois après seed.sql, avec l'utilisateur principal cPanel.
-- Les $$ ... $$ entourent un texte sans avoir à doubler les apostrophes.

-- 1. Compétences : deux catégories comme dans la maquette, sans niveau

update skills set category = 'Langages', level = null where name in ('TypeScript', 'React');

insert into skills (name, category) values
  ('HTML', 'Langages'),
  ('CSS', 'Langages'),
  ('JavaScript', 'Langages'),
  ('PHP', 'Langages'),
  ('SQL', 'Langages'),
  ('C', 'Langages'),
  ('Java', 'Langages'),
  ('Symfony', 'Langages'),
  ('WordPress', 'Logiciels & plateformes'),
  ('VS Code', 'Logiciels & plateformes'),
  ('IntelliJ IDEA', 'Logiciels & plateformes'),
  ('Figma', 'Logiciels & plateformes'),
  ('Adobe CC', 'Logiciels & plateformes'),
  ('Microsoft Office', 'Logiciels & plateformes'),
  ('Windows', 'Logiciels & plateformes'),
  ('Linux', 'Logiciels & plateformes');

-- 2. Image du projet Portfolio (fichier dans public/images)

update projects
set cover_url = '/images/portfolio.webp',
    cover_alt = 'Accueil du portfolio : le nom Romain Dutreilly en très grandes lettres noires sur fond crème'
where slug = 'portfolio';

-- 3. Nouveaux projets

insert into projects (title, slug, summary, description, cover_url, cover_alt, published_at) values
  ('ReverseToys', 'reversetoys',
   'Boutique en ligne de cartes Pokémon, réalisée avec WordPress.',
   $$ReverseToys est une boutique en ligne de cartes à collectionner : Pokémon, Rise TCG, Lorcana et One Piece.

Le site est construit avec **WordPress**. La navigation est organisée par univers de cartes, et la page d'accueil met en avant les nouvelles extensions.$$,
   '/images/reversetoys.webp',
   'Page d''accueil de ReverseToys : une bannière sombre présentant l''extension Pokémon Méga-Évolution Règne Delta',
   now() - interval '1 minute'),
  ('Orava', 'orava',
   'Application web de budget mensuel, réalisée avec Symfony.',
   $$Orava calcule ce qu'il te reste à vivre chaque mois : revenus, prélèvements, épargne et dépenses, seul ou à plusieurs. L'application indique aussi combien on peut dépenser par jour.

Elle est développée avec **Symfony** et hébergée sur mon serveur O2switch. Pour l'instant, l'inscription se fait sur invitation.$$,
   '/images/orava.webp',
   'Page d''accueil d''Orava : le slogan « Le budget qui te dit ce qu''il te reste » à côté de graphiques de budget',
   now());

-- 4. Liens entre les projets et leurs compétences

insert into project_skills (project_id, skill_id)
select projects.id, skills.id
from projects, skills
where (projects.slug = 'reversetoys' and skills.name = 'WordPress')
   or (projects.slug = 'orava' and skills.name in ('Symfony', 'PHP'));

-- 5. Un article plus intéressant à lire

update articles
set excerpt = 'Ce que le mode strict a changé dans ma façon d''écrire ce portfolio, avec un exemple concret.',
    content = $$TypeScript sans le mode strict, c'est un peu comme un correcteur d'orthographe qui ne souligne que la moitié des fautes. Pour ce portfolio, j'ai activé `"strict": true` dès le départ. Voici pourquoi.

## Le problème : la valeur qui n'existe pas

Quand on cherche un article par son slug, il peut ne pas exister : mauvaise adresse, ou article encore en brouillon. Sans mode strict, TypeScript laisse passer ce code :

```ts
const article = await getArticle(slug);
console.log(article.title); // plante si l'article n'existe pas
```

En mode strict, la fonction renvoie `Article | null`, et TypeScript refuse d'utiliser `article.title` tant qu'on n'a pas traité le cas `null`.

## La solution : traiter le cas tout de suite

```ts
const article = await getArticle(slug);
if (!article) notFound(); // affiche la page 404
console.log(article.title); // ici, TypeScript sait que l'article existe
```

L'erreur est attrapée **pendant que j'écris le code**, pas quand un visiteur tombe dessus.

## Ce que le mode strict active

- `strictNullChecks` : `null` et `undefined` doivent être gérés explicitement.
- `noImplicitAny` : chaque valeur a un type, rien n'est laissé au hasard.
- `strictFunctionTypes` : les fonctions passées en paramètre sont vérifiées plus finement.

## En résumé

> Le mode strict ne rend pas le code plus long, il rend les erreurs plus visibles.

Quelques lignes de vérification en plus, et beaucoup moins de mauvaises surprises en production.$$
where slug = 'typescript-strict';
