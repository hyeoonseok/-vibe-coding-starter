import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "황현석 | 자기소개 웹사이트",
  description: "DESIGN.md 스타일을 반영한 황현석 자기소개 웹사이트",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
