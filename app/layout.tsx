import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "SharpWave — Where Precision Meets Motion",
  description:
    "SharpWave is a creative technology agency building digital experiences through design, technology, and motion.",
  keywords: [
    "creative technology agency",
    "digital laboratory",
    "WebGL",
    "Three.js",
    "Next.js",
    "computational design",
    "motion design",
  ],
  authors: [{ name: "SharpWave" }],
  openGraph: {
    title: "SharpWave — Where Precision Meets Motion",
    description:
      "SharpWave is a creative technology agency building digital experiences through design, technology, and motion.",
    url: "https://sharpwave.studio",
    siteName: "SharpWave",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SharpWave — Where Precision Meets Motion",
    description:
      "SharpWave is a creative technology agency building digital experiences through design, technology, and motion.",
    creator: "@sharpwave",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark`}>
      <body className="bg-[#050505] text-[#F5F5F5] antialiased selection:bg-[#00F5D4] selection:text-[#050505]">
        <LoadingScreen />
        <CustomCursor />
<SmoothScroll>{children}</SmoothScroll>
<div
  id="progress-bar"
  className="fixed top-0 left-0 h-0.5 z-50 bg-[#00F5D4] transition-all duration-500 ease-out"
  style={{ width: `${globalScrollState.progress * 100}%` }}
/>
</body>
    </html>
  );
}
