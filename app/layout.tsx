import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G3 English",
  description: "用趣味游戏学英文",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="container mx-auto max-w-screen-md px-4 py-4">
          {children}
        </div>
      </body>
    </html>
  );
}
