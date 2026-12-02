import { connection } from "next/server";
import { getSkills } from "@/lib/queries";

// GET /api/skills : compétences triées par nom
export async function GET() {
  await connection();
  return Response.json(await getSkills());
}
