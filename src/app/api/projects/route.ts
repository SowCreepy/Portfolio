import { connection } from "next/server";
import { getProjects } from "@/lib/queries";

// GET /api/projects : projets publiés avec leurs compétences
export async function GET() {
  await connection();
  return Response.json(await getProjects());
}
