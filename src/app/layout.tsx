import type { Metadata } from "next";
import localFont from "next/font/local";
import { DM_Serif_Display, Space_Mono } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/client-layout";
import { CustomCursor } from "@/components/custom-cursor";
import LenisProvider from "@/components/lenis-provider";

const futuraWinL = localFont({
  src: "../font/futurawinl.otf",
  variable: "--font-sans",
  weight: "400",
  style: "normal",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Future-PORTFOLIO",
  description: "Future-PORTFOLIO website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${futuraWinL.className} ${futuraWinL.variable} ${dmSerif.variable} ${spaceMono.variable} antialiased no-copy`}
        suppressHydrationWarning
      >
        <LenisProvider>
          <CustomCursor />
          <ClientLayout>{children}</ClientLayout>
        </LenisProvider>
      </body>
    </html>
  );
}
