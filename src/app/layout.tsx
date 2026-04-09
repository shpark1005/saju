import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "오늘의 사주 | 2030 직장인 맞춤 운세",
  description: "당신만을 위한 세련된 사주 리포트와 운세 달력을 만나보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`h-full antialiased ${inter.variable} ${playfair.variable}`}>
      <body className="min-h-full bg-[#fafafa] text-[#222222]" suppressHydrationWarning>
        {/* 모바일 최적화 레이아웃 컨테이너 */}
        <main className="mx-auto min-h-screen max-w-md bg-white shadow-sm overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
