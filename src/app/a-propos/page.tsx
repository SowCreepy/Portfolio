import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Markdown from "react-markdown";
import { getPage } from "@/lib/queries";

export const metadata: Metadata = { title: "À propos" };

export default async function AboutPage() {
  await connection();
  const page = await getPage("about");
  if (!page) notFound();

  return (
    <main className="prose">
      <p className="label">(À propos)</p>
      <h1>{page.title}</h1>
      <Markdown>{page.content ?? ""}</Markdown>
    </main>
  );
}
