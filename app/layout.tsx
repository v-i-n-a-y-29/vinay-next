import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinay Semwal | Full-Stack & AI Developer",
  description:
    "Portfolio of Vinay Semwal, Computer Science student at UPES building full-stack web apps, RAG pipelines, and AI-powered systems.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${jakarta.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh bg-bg text-text antialiased selection:bg-brand/25 selection:text-text">
        {children}
      </body>
    </html>
  );
}
