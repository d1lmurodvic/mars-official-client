import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-display",
});

const themeInitScript = `
  try {
    var root = document.documentElement;
    var storageKey = "marsit-theme";
    var stored = window.localStorage.getItem(storageKey);
    var system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var theme = stored === "dark" || stored === "light" ? stored : system;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    var pathLang = window.location.pathname.split("/")[1];
    if (pathLang === "uz" || pathLang === "ru" || pathLang === "en") {
      root.lang = pathLang;
    }
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://marsit.uz"),
  title: {
    default: "Mars IT School",
    template: "%s | Mars IT School",
  },
  description:
    "Mars-themed IT school for children in Tashkent with strong visuals, SEO-friendly content, and conversion-focused landing experiences.",
  applicationName: "Mars IT School",
  keywords: [
    "Mars IT",
    "Mars IT School",
    "coding for kids in Tashkent",
    "IT school Uzbekistan",
    "programming courses for children",
  ],
  icons: {
    icon: "/icon.svg?v=3",
    shortcut: "/icon.svg?v=3",
    apple: "/icon.svg?v=3",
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#140904" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} bg-[var(--page-bg)] text-[var(--text-primary)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
