import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { ProjectCard } from "@/components/ProjectCard";
import { getArticles, getProjects, getSkills } from "@/lib/queries";

export default async function HomePage() {
  await connection(); // lit la base à chaque visite, pas au build
  const [projects, skills, articles] = await Promise.all([getProjects(), getSkills(), getArticles()]);

  return (
    <main>
      <section className="hero">
        <p className="meta">Portfolio</p>
        <h1>Romain Dutreilly</h1>
        <p>Développeur web. Je construis des applications simples et utiles.</p>
        <Link className="button" href="/a-propos">
          En savoir plus
        </Link>
      </section>

      <section>
        <h2>Projets</h2>
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section>
        <h2>Compétences</h2>
        <ul className="tags">
          {skills.map((skill) => (
            <li key={skill.name}>
              {skill.name}
              {skill.level && <span className="meta"> · {skill.level}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Derniers articles</h2>
        <div className="grid">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <Link href="/articles">Tous les articles →</Link>
      </section>
    </main>
  );
}
