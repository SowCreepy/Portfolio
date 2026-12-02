import Link from "next/link";
import type { Project } from "@/lib/queries";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h3>
        <Link href={`/projets/${project.slug}`}>{project.title}</Link>
      </h3>
      {project.summary && <p>{project.summary}</p>}
      <ul className="tags">
        {project.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}
