import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CrispChat } from "@/components/CrispChat";

export const metadata: Metadata = {
  title: "Giant Energy Group * | Solar & Power Solutions",
  description: "Your trusted partner for solar energy, power consultancy, and sustainable building solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <CrispChat />
      </body>
    </html>
  );
}
