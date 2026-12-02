import Link from "next/link";
import type { Article } from "@/lib/queries";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card card-border">
      <p className="label">{article.published_at.toLocaleDateString("fr-FR")}</p>
      <h3>
        <Link href={`/articles/${article.slug}`}>{article.title}</Link>
      </h3>
      {article.excerpt && <p className="muted">{article.excerpt}</p>}
    </article>
  );
}
