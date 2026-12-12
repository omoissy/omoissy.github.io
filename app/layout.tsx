import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} · ${site.title}`,
  description: site.description,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a3a3f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
