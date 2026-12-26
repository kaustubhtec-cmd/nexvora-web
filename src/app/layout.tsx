import type { Metadata } from "next";
import { Great_Vibes, Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { ScreenProtection } from "@/components/ScreenProtection";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-calligraphy",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXVORA Web — Build Beyond Digital | Luxury Web Design & Development Agency",
  description:
    "NEXVORA Web designs, develops, and launches bespoke digital flagships for businesses, startups, fashion brands, universities, and real estate builders.",
  icons: {
    icon: "/assets/nexvora-logo.jpeg",
    shortcut: "/assets/nexvora-logo.jpeg",
    apple: "/assets/nexvora-logo.jpeg",
  },
  openGraph: {
    title: "NEXVORA Web — Build Beyond Digital",
    description:
      "Bespoke web architecture, interactive UI/UX, and full-stack launches for modern brands.",
    images: ["/assets/nexvora-logo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${greatVibes.variable}`}
    >
      <body className="font-sans antialiased bg-[#F5F5F3] text-[#111216] selection:bg-[#2563EB] selection:text-white">
        <ScreenProtection />
        {children}
      </body>
    </html>
  );
}
