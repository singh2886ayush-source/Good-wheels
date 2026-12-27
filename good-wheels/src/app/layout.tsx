import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "GOOD WHEELS — The Art of Driving | Luxury Porsche Showroom",
  description:
    "Experience performance and discover perfection at GOOD WHEELS. Explore an interactive 3D Porsche showcase, live configurator, curated inventory, and market analytics in India.",
  keywords: [
    "GOOD WHEELS",
    "Porsche showroom India",
    "Porsche 911 Carrera",
    "Porsche 911 Turbo S",
    "Porsche Taycan",
    "luxury automotive showroom",
    "3D Porsche configurator",
  ],
  openGraph: {
    title: "GOOD WHEELS — The Art of Driving",
    description: "Cinematic 3D Porsche showroom experience, configurator, and curated collection.",
    type: "website",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#050506] text-[#f2f4f7] antialiased">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
