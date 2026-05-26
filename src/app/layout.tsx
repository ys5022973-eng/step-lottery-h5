import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "一物一码 · 步数闯关抽奖",
  description: "扫码累积步数，解锁奖池抽奖的 H5 营销互动",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="mx-auto min-h-dvh max-w-md bg-gradient-to-b from-indigo-700 via-purple-700 to-rose-600 antialiased flex justify-center items-center">
        {children}
      </body>
    </html>
  );
}
