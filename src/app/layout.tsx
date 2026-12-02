import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Romain Dutreilly",
    default: "Romain Dutreilly — Portfolio",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <header className="header">
          <Link href="/" className="logo">
            Romain
          </Link>
          <nav aria-label="Navigation principale">
            <Link href="/">Accueil</Link>
            <Link href="/articles">Articles</Link>
            <Link href="/a-propos">À propos</Link>
          </nav>
        </header>
        {children}
        <footer className="footer">© {new Date().getFullYear()} Romain Dutreilly</footer>
      </body>
    </html>
  );
}
