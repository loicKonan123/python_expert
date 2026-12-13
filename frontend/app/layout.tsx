import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { CURRICULUM_STATS, DOCUMENT_CORPORA_COUNT } from "@/lib/curriculum-stats";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://polaris.local"),
  title: {
    default: "Polaris — Le tuteur dev qui ne ment pas",
    template: "%s · Polaris",
  },
  description:
    `Apprends le web, le mobile Android et iOS, la sécurité et le développement avec ${CURRICULUM_STATS.concepts} concepts en ${CURRICULUM_STATS.levels} niveaux et ${DOCUMENT_CORPORA_COUNT} corpus documentaires officiels.`,
  keywords: [
    "Flutter",
    "Dart",
    "React Native",
    "Expo",
    "Python",
    "FastAPI",
    "Pydantic",
    "Next.js",
    "TypeScript",
    "Tailwind",
    "RAG",
    "tuteur",
    "documentation",
    "fondamentaux web",
    "sécurité applicative",
    "OWASP",
    "MDN",
    "Polaris",
  ],
  authors: [{ name: "Loïc Konan", url: "https://github.com/loicKonan123" }],
  creator: "Loïc Konan",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "Polaris — Le tuteur dev qui ne ment pas",
    description:
      `Du web à la sécurité applicative : ${CURRICULUM_STATS.concepts} concepts, des ateliers et des quiz appuyés sur les documentations officielles.`,
    siteName: "Polaris",
  },
  twitter: {
    card: "summary_large_image",
    title: "Polaris — Le tuteur dev qui ne ment pas",
    description:
      `Du web à la sécurité applicative : ${CURRICULUM_STATS.concepts} concepts, des ateliers et des quiz appuyés sur les documentations officielles.`,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)",  color: "#0b1326" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geist.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&display=swap"
        />
      </head>
      <body className="min-h-full bg-background text-on-background font-sans">
        <div className="bg-glow" aria-hidden="true">
          <div className="orb" />
        </div>
        {children}
      </body>
    </html>
  );
}
