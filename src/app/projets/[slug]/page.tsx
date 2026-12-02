import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { getProject } from "@/lib/queries";

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <main className="prose">
      <p className="label">Projet</p>
      <h1>{project.title}</h1>
      {project.summary && <p className="lead">{project.summary}</p>}
      <ul className="tags">
        {project.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      {project.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.cover_url} alt={project.cover_alt ?? ""} />
      )}
      <Markdown>{project.description ?? ""}</Markdown>
      {project.link_url && (
        <a className="button" href={project.link_url}>
          Voir le projet
        </a>
      )}
    </main>
  );
}
