import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["600", "700", "800"] });

const title = `${profile.name} — ${profile.role}, ${profile.party} ${profile.district}`;
const description = `${profile.tagline}. ${profile.motto}. Read the vision and plans for ${profile.district}, join the campaign, or report a problem in your area.`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, images: [profile.photo], type: "profile" },
  twitter: { card: "summary_large_image", title, description, images: [profile.photo] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0a1f44" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
