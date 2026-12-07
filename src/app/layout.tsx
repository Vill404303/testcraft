import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { ProgressProvider } from "@/context/ProgressContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-cinzel",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "TestCraft | Platform Belajar & Praktik QA",
  description:
    "Belajar Software Quality Assurance lewat praktik nyata: Manual QA (ISTQB 4.0), Test Design BVA/EP, Bug Hunting Arena, REST API Sandbox, dan Web Automation Playwright.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${cinzel.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <LanguageProvider>
          <ProgressProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </ProgressProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
