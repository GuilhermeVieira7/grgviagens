import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Figtree } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@/components/Analytics";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/config/site";
import { agencyLd, websiteLd } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz"],
  display: "swap",
});

const caveat = Caveat({
  // decorativa: não disputa banda com o texto da abertura
  preload: false,
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const title = "GRG Viagens: agência de viagens em Parauapebas, PA";
const description =
  "Agência de viagens cadastrada no Cadastur que atende Parauapebas e região. Passagens, hospedagem e pacotes personalizados. Peça sua cotação pelo WhatsApp.";

export const metadata: Metadata = {
  // Domínio oficial em src/config/site.ts (ou NEXT_PUBLIC_SITE_URL)
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: "%s | GRG Viagens" },
  description,
  applicationName: "GRG Viagens",
  authors: [{ name: "GRG Viagens" }],
  creator: "GRG Viagens",
  publisher: "GRG Viagens",
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  ...(siteConfig.googleVerification ? { verification: { google: siteConfig.googleVerification } } : {}),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "GRG Viagens",
    url: siteConfig.siteUrl,
    title,
    description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Cartão-postal da Praia do Leão, em Fernando de Noronha, ao lado da logo da GRG Viagens.",
      },
    ],
  },
  // Só o formato: título, descrição e imagem vêm do Open Graph de cada página
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f8f4ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${figtree.variable} ${caveat.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only-focusable btn btn-lagoon fixed left-4 top-4 z-[60]">
          Ir para o conteúdo
        </a>
        <Header />
        {children}
        <div id="rodape">
          <Footer />
        </div>
        <Dock />
        <Analytics />
        <VercelAnalytics />
        <SpeedInsights />
        <JsonLd data={[agencyLd(), websiteLd()]} />
      </body>
    </html>
  );
}
