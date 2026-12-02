import { connection } from "next/server";
import { getArticles } from "@/lib/queries";

// GET /api/articles : articles publiés, du plus récent au plus ancien
export async function GET() {
  await connection(); // lit la base à chaque requête, pas au build
  return Response.json(await getArticles());
}
