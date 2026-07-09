import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/lib/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "StayBooker — Platform Booking Akomodasi Premium",
    template: "%s | StayBooker",
  },
  description:
    "Temukan dan pesan hotel, villa, rumah, dan resort terbaik di Indonesia. Pengalaman booking premium dengan harga transparan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased font-sans">
        <Providers>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
