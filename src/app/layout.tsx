import type { Metadata, Viewport } from "next";
import { Playfair_Display, Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import Script from "next/script";
import { PAGE } from "@/content/copy";
import "./globals.css";

const display = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Red_Hat_Text({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: PAGE.title,
  description: PAGE.description,
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
  openGraph: {
    title: PAGE.hero.heading,
    description: PAGE.description,
    siteName: "Headlight",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${serif.variable}`}>
      <body>
        {children}
        <Script src="https://go.4tms.com/js/form_embed.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
