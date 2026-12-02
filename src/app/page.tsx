import Link from "next/link";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { ProjectCard } from "@/components/ProjectCard";
import { getArticles, getProjects, getSkills } from "@/lib/queries";

export default async function HomePage() {
  await connection(); // lit la base à chaque visite, pas au build
  const [projects, skills, articles] = await Promise.all([getProjects(), getSkills(), getArticles()]);
  // Une liste par catégorie : « Langages », « Logiciels & plateformes »
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <main>
      <section className="hero">
        <div className="hero-top label">
          <span>(Portfolio — 2026)</span>
          <span>Montpellier, France</span>
        </div>
        <h1 className="hero-title">
          Romain <span className="pill" aria-hidden="true" />
          <br />
          Dutreilly
        </h1>
        <p className="hero-text">
          Étudiant passionné par le web, je conçois des sites soignés et accessibles, de la maquette à la mise en
          ligne.
        </p>
        <Link className="button" href="/a-propos">
          En savoir plus
        </Link>
      </section>

      <section id="projets">
        <p className="label">(01) — Sélectionnés</p>
        <h2 className="section-title">Projets</h2>
        <div className="grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} number={index + 1} />
          ))}
        </div>
      </section>

      <section>
        <p className="label">(02) — Ce que je sais faire</p>
        <h2 className="section-title">Compétences</h2>
        {categories.map((category) => (
          <div key={category} className="skills-group">
            <p className="label">{category}</p>
            <ul className="tags">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <p className="label">(03) — Journal</p>
        <h2 className="section-title">Articles</h2>
        <div className="grid">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <Link className="button" href="/articles">
          Tous les articles →
        </Link>
      </section>
    </main>
  );
}
