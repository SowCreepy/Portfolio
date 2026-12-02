import Link from "next/link";
import type { Article } from "@/lib/queries";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card">
      <p className="meta">{article.published_at.toLocaleDateString("fr-FR")}</p>
      <h3>
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h3>
      {article.excerpt && <p>{article.excerpt}</p>}
    </article>
  );
}
