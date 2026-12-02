import type { Metadata } from "next";
import { Archivo_Black, JetBrains_Mono, Manrope } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const titre = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-titre" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-texte" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: {
    template: "%s | Romain Dutreilly",
    default: "Romain Dutreilly — Portfolio",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${titre.variable} ${manrope.variable} ${mono.variable}`}>
      <body>
        <header className="header">
          <Link href="/" className="logo">
            RD <span className="label">Développeur web</span>
          </Link>
          <nav aria-label="Navigation principale">
            <Link href="/#projets">01 Projets</Link>
            <Link href="/articles">02 Articles</Link>
            <Link href="/a-propos">03 À propos</Link>
          </nav>
        </header>

        {children}

        <footer className="footer">
          <p className="label">Prochaine étape</p>
          <p className="footer-title">Un projet à discuter ?</p>
          <a className="button button-light" href="mailto:romain.dutreilly@gmail.com">
            Écrivez-moi →
          </a>
          <p className="label">© 2026 Romain Dutreilly. Tous droits réservés.</p>
        </footer>
      </body>
    </html>
  );
}
