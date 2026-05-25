import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OneID 应用平台",
  description: "Figma Console Design 复刻",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
