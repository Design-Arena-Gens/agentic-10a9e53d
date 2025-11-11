import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Neon Nexus Marketplace",
  description:
    "Discover a futuristic digital marketplace with immersive glassmorphism design and vibrant experiences."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-slate-950 text-white antialiased selection:bg-neonPink/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
