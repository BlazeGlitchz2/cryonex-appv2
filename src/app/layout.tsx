import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./appearance.css";
import "./physics-motion.css";
import "./personalize.css";
import { appearanceBoot } from "@/lib/appearance";
import { Providers } from "./providers";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cryonex | My study plan",
  description:
    "Learn a topic from your school list, work through an example and test yourself from memory.",
  other: {
    "business-profile-verification": "mSbb10P6CamPmFT6EQFjTSL9kWEr-SniZ_wz8PIfzCA",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F3EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${ibmPlexArabic.variable}`}
    >
      <head><script dangerouslySetInnerHTML={{ __html: appearanceBoot }} /></head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased selection:bg-ink selection:text-surface">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
