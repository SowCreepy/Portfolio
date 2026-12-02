import { connection } from "next/server";
import { getArticle } from "@/lib/queries";

// GET /api/articles/typescript-strict
export async function GET(_request: Request, { params }: RouteContext<"/api/articles/[slug]">) {
  await connection();
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return Response.json({ error: "Article introuvable" }, { status: 404 });
  return Response.json(article);
}
