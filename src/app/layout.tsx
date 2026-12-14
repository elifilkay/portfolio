import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin", "latin-ext"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin", "latin-ext"] });

const title = "Elif İlkay Özkan — Data & AI Engineer | Software Engineer";
const description =
  "LLM tabanlı portfolyo: CV'm hakkında soru sorabileceğiniz, kaynak gösteren RAG asistanı; yapay zekâ, LLM, veri mühendisliği ve yazılım projeleri. · LLM-powered portfolio with a RAG assistant that answers questions about my CV with sources.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Elif İlkay Özkan — Portfolio",
  authors: [{ name: "Elif İlkay Özkan", url: "https://github.com/elifilkay" }],
  keywords: ["Elif İlkay Özkan", "AI Engineer", "Software Engineer", "Data Engineer", "LLM", "RAG", "Portfolio", "Portfolyo", "Yapay Zekâ"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Elif İlkay Özkan", title, description, locale: "tr_TR", alternateLocale: ["en_US"] },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
