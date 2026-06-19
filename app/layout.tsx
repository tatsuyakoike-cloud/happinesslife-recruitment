import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HappinessLife 採用支援キックオフ 共有シート",
  description:
    "HappinessLife株式会社の採用強化に向けた現状整理・課題・理想導線・キックオフアジェンダの共有資料",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d9488",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
