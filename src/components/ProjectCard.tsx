import Link from "next/link";
import type { Project } from "@/lib/queries";

type ProjectCardProps = {
  project: Project;
  number: number;
};

export function ProjectCard({ project, number }: ProjectCardProps) {
  return (
    <article className="card">
      <Link href={`/projets/${project.slug}`} className="cover">
        {project.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.cover_url} alt={project.cover_alt ?? ""} />
        ) : (
          <span className="label">Capture du projet</span>
        )}
      </Link>
      <div className="card-footer">
        <span className="label">{String(number).padStart(2, "0")}</span>
        <h3>
          <Link href={`/projets/${project.slug}`}>{project.title}</Link>
        </h3>
      </div>
      {project.summary && <p className="muted">{project.summary}</p>}
      <ul className="tags">
        {project.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}
