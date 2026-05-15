import type { Metadata } from "next";
import "./globals.css";
import { poppins, inter, jetbrainsMono } from "./fonts";

export const metadata: Metadata = {
  title: "INSYNC MEDIA — Nem tartalmat gyártunk. Növekedést szállítunk.",
  description:
    "Short-form content stratégia, ami számokat hoz. A kapu a magyar és román piac között.",
  icons: { icon: "/insync-media-white-trimmed.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="hu"
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
