import "server-only";
import { db } from "./db";

// La RLS cache déjà les brouillons au lecteur ;
// le filtre « published_at is not null » le rend visible dans le code.

export type Article = {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  published_at: Date;
};

export type Page = {
  title: string;
  slug: string;
  content: string | null;
};

export type Project = {
  title: string;
  slug: string;
  summary: string | null;
  description: string | null;
  cover_url: string | null;
  cover_alt: string | null;
  link_url: string | null;
  skills: string[];
};

export type Skill = {
  name: string;
  category: string | null;
  level: string | null;
};

export async function getArticles(): Promise<Article[]> {
  const { rows } = await db.query<Article>(
    `select title, slug, excerpt, content, cover_url, cover_alt, published_at
     from articles
     where published_at is not null
     order by published_at desc`,
  );
  return rows;
}

export async function getArticle(slug: string): Promise<Article | null> {
  const { rows } = await db.query<Article>(
    `select title, slug, excerpt, content, cover_url, cover_alt, published_at
     from articles
     where slug = $1 and published_at is not null`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function getPage(slug: string): Promise<Page | null> {
  const { rows } = await db.query<Page>(
    `select title, slug, content
     from pages
     where slug = $1 and published_at is not null`,
    [slug],
  );
  return rows[0] ?? null;
}

// Les compétences de chaque projet viennent de la table de liaison project_skills
export async function getProjects(): Promise<Project[]> {
  const { rows } = await db.query<Project>(
    `select p.title, p.slug, p.summary, p.description, p.cover_url, p.cover_alt, p.link_url,
            coalesce(array_agg(s.name order by s.name) filter (where s.name is not null), '{}') as skills
     from projects p
     left join project_skills ps on ps.project_id = p.id
     left join skills s on s.id = ps.skill_id
     where p.published_at is not null
     group by p.id
     order by p.published_at desc`,
  );
  return rows;
}

export async function getProject(slug: string): Promise<Project | null> {
  const { rows } = await db.query<Project>(
    `select p.title, p.slug, p.summary, p.description, p.cover_url, p.cover_alt, p.link_url,
            coalesce(array_agg(s.name order by s.name) filter (where s.name is not null), '{}') as skills
     from projects p
     left join project_skills ps on ps.project_id = p.id
     left join skills s on s.id = ps.skill_id
     where p.slug = $1 and p.published_at is not null
     group by p.id`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function getSkills(): Promise<Skill[]> {
  const { rows } = await db.query<Skill>(
    `select name, category, level
     from skills
     order by category asc, name asc`,
  );
  return rows;
}
