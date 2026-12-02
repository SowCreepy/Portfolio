import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produit un dossier autonome (.next/standalone) facile à envoyer sur O2switch
  output: "standalone",
};

export default nextConfig;
