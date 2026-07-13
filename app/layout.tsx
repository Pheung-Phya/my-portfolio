import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TelegramFloatingButton from "./components/TelegramFloatingButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  /* ── Basic ── */
  title: "Phya | Pheung Phya — Full-Stack Developer",
  description:
    "Phya (Pheung Phya) is a Full-Stack Developer specializing in Flutter, React.js, Next.js, and Spring Boot. Check out the official portfolio of Phya, based in Phnom Penh, Cambodia.",

  /* ── Keywords ── */
  keywords: [
    "phya",
    "Phya",
    "Phya Pheung",
    "Pheung Phya",
    "phya developer",
    "phya dev",
    "Full-Stack Developer",
    "Flutter Developer",
    "React Developer",
    "Next.js Developer",
    "Spring Boot",
    "Portfolio",
    "Phnom Penh",
    "Cambodia",
    "Mobile App Developer",
    "Web Developer",
  ],

  /* ── Author & Canonical ── */
  authors: [{ name: "Phya Pheung" }],
  metadataBase: new URL("https://phya.vercel.app"),
  alternates: {
    canonical: "/",
  },

  /* ── Robots ── */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* ── Open Graph (Facebook, LinkedIn, WhatsApp) ── */
  openGraph: {
    type: "website",
    url: "https://phya.vercel.app",
    title: "Phya | Pheung Phya — Full-Stack Developer",
    description:
      "Phya (Pheung Phya) is a Full-Stack Developer specializing in Flutter, React.js, Next.js, and Spring Boot. Check out the official portfolio of Phya.",
    siteName: "Phya | Portfolio",
    images: [
      {
        url: "/phya-1.jpg",
        width: 1200,
        height: 630,
        alt: "Phya | Pheung Phya — Full-Stack Developer",
      },
    ],
  },



  /* ── Verification (Google Search Console) ── */
  verification: {
    google: [
      process.env.GOOGLE_SITE_VERIFICATION_1 || "",
      process.env.GOOGLE_SITE_VERIFICATION_2 || "",
    ].filter(Boolean),
  },

  /* ── Icons ── */
  icons: {
    icon: "/phya-2.jpg",
    apple: "/phya-2.jpg",
    shortcut: "/phya-2.jpg",
  },
};

export const viewport = {
  themeColor: "#0f0c29",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <TelegramFloatingButton />
      </body>
    </html>
  );
}
