import type { Metadata, Viewport } from "next";
import "@fontsource/b612/400.css";
import "@fontsource/b612/700.css";
import "./globals.css";
import { site } from "@/data/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: site.name,
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#a5d8f3", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
