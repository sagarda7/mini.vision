import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Mukta, Plus_Jakarta_Sans } from "next/font/google";
import { getContent, isLang, languages } from "@/content";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["600", "700", "800"] });
// Devanagari font for Nepali text
const mukta = Mukta({ subsets: ["devanagari", "latin"], variable: "--font-mukta", weight: ["400", "500", "600", "700", "800"] });

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#0a1f44" };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getContent(lang);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: lang === "en" ? "/" : "/ne", languages: { en: "/", ne: "/ne" } },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      images: [t.profile.photo],
      type: "profile",
      locale: lang === "ne" ? "ne_NP" : "en_US",
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: [t.profile.photo] },
    icons: { icon: "/favicon.svg" },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${jakarta.variable} ${mukta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
