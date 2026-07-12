import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faiz Maulana | Professional Portfolio",
  description: "Website Portofolio Profesional Faiz Maulana - Web, Mobile, and Game Developer.",
  keywords: ["Faiz Maulana", "Portfolio", "Web Developer", "Mobile Developer", "Next.js", "Tailwind CSS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">
        <CustomCursor />
        <Navbar />
        <main className="flex-1 flex flex-col pt-24 md:pt-28">
          {children}
        </main>
        <footer className="py-8 border-t border-zinc-900 bg-zinc-950 text-center text-xs text-zinc-500 font-mono">
          <p>© {new Date().getFullYear()} Faiz Maulana. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
