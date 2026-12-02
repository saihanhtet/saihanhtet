import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DM_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500"],
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"], display: "swap" });
const myanmar = localFont({
  src: "./fonts/NamKhoneGrand.ttf",
  variable: "--font-mm",
  weight: "400",
  display: "swap",
});

const description =
  "Sai Han Htet (Ivan) is a software engineer from Myanmar, based in Bangkok. His story from Yangon to Bangkok, his work, projects and studies.";

export const metadata: Metadata = {
  metadataBase: new URL("https://saihanhtet.vercel.app"),
  title: "Sai Han Htet — developer from Myanmar",
  description,
  openGraph: {
    title: "Sai Han Htet — developer from Myanmar",
    description,
    url: "https://saihanhtet.vercel.app",
    siteName: "Sai Han Htet",
    images: [{ url: "/photos/hero.jpg", width: 1400, height: 1400, alt: "Sai Han Htet" }],
    type: "profile",
  },
  twitter: { card: "summary_large_image", images: ["/photos/hero.jpg"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#161513" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn(sans.variable, display.variable, mono.variable, myanmar.variable)}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
