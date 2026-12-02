import { connection } from "next/server";
import { getPage } from "@/lib/queries";

// GET /api/pages/about
export async function GET(_request: Request, { params }: RouteContext<"/api/pages/[slug]">) {
  await connection();
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) return Response.json({ error: "Page introuvable" }, { status: 404 });
  return Response.json(page);
}
