import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL("https://studioharmony.com"),
  title: {
    default: "Studio Harmony",
    template: "%s | Studio Harmony"
  },
  description: "Recording. Filming. Editing. Podcasting. Everything Under One Roof.",
  openGraph: {
    title: "Studio Harmony",
    description: "Recording. Filming. Editing. Podcasting. Everything Under One Roof.",
    url: "https://studioharmony.com",
    siteName: "Studio Harmony",
    images: [
      {
        url: "/images/academy-1.jpg",
        width: 1200,
        height: 630,
        alt: "Studio Harmony - Premium Media Production",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Harmony",
    description: "Recording. Filming. Editing. Podcasting. Everything Under One Roof.",
    images: ["/images/academy-1.jpg"],
  },
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, spaceGrotesk.variable, "font-sans min-h-screen bg-background text-foreground antialiased")}>
        {children}
      </body>
    </html>
  );
}
