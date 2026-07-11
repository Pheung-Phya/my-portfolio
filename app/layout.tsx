import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  /* ── Basic ── */
  title: "Phya Pheung — Full-Stack Developer",
  description:
    "Full-Stack Developer specializing in Flutter, React.js, Next.js, and Spring Boot. Based in Phnom Penh, Cambodia. Open to freelance and full-time opportunities.",

  /* ── Keywords ── */
  keywords: [
    "Phya Pheung",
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
    title: "Phya Pheung — Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Flutter, React.js, Next.js, and Spring Boot. Based in Phnom Penh, Cambodia.",
    siteName: "Phya Pheung Portfolio",
    images: [
      {
        url: "/phya-1.jpg",
        width: 1200,
        height: 630,
        alt: "Phya Pheung — Full-Stack Developer",
      },
    ],
  },

  /* ── Twitter / X Card ── */
  twitter: {
    card: "summary_large_image",
    title: "Phya Pheung — Full-Stack Developer",
    description:
      "Full-Stack Developer specializing in Flutter, React.js, Next.js, and Spring Boot.",
    images: ["/phya-1.jpg"],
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
