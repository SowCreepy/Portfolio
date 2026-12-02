import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { getArticle } from "@/lib/queries";

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound(); // slug inconnu ou brouillon

  return (
    <main className="prose">
      <p className="label">{article.published_at.toLocaleDateString("fr-FR")}</p>
      <h1>{article.title}</h1>
      {article.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.cover_url} alt={article.cover_alt ?? ""} />
      )}
      <Markdown>{article.content ?? ""}</Markdown>
    </main>
  );
}
