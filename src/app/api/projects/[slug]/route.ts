import { connection } from "next/server";
import { getProject } from "@/lib/queries";

// GET /api/projects/portfolio
export async function GET(_request: Request, { params }: RouteContext<"/api/projects/[slug]">) {
  await connection();
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return Response.json({ error: "Projet introuvable" }, { status: 404 });
  return Response.json(project);
}
