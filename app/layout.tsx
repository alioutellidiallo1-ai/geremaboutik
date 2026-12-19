import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GereMaBoutik — Gérez votre boutique depuis votre téléphone",
  description:
    "Ventes, stock, dépenses, factures : tout dans une seule application pour les boutiques au Sénégal.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}