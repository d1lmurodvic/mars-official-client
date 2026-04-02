import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marsit.uz"),
  title: {
    default: "Mars IT School",
    template: "%s | Mars IT School",
  },
  description:
    "Bolalar uchun zamonaviy dasturlash kurslari, Toshkent bo'ylab filiallar va bepul proforientatsion test.",
  applicationName: "Mars IT School",
  keywords: [
    "Mars IT",
    "Mars IT School",
    "dasturlash kurslari",
    "bolalar uchun IT",
    "Toshkent",
    "programming school",
    "coding for kids",
    "IT school Tashkent",
    "robototexnika va dasturlash",
    "frontend backend kurslari",
    "game development for kids",
    "english speaking coding school",
    "uzbekistan coding academy",
  ],
  icons: {
    icon: "/icon.svg?v=2",
    shortcut: "/icon.svg?v=2",
    apple: "/icon.svg?v=2",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Mars IT School",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className={`${plusJakartaSans.className} bg-[#f8fbff] text-slate-950 antialiased`}>
        {children}
      </body>
    </html>
  );
}
