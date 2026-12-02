import type { Metadata } from "next";
import { connection } from "next/server";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticles } from "@/lib/queries";

export const metadata: Metadata = { title: "Articles" };

export default async function ArticlesPage() {
  await connection();
  const articles = await getArticles();

  return (
    <main>
      <h1>Articles</h1>
      <div className="grid">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </main>
  );
}
