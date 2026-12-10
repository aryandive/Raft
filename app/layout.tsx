import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Raft | Secure Mental Resilience & Grounding App",
    template: "%s | Raft"
  },
  description: "Raft is a secure, privacy-first sanctuary offering interactive grounding tools, guided journaling, and patterns of resilience to manage systemic stress.",
  keywords: ["mental health app", "stress management", "privacy-focused journal", "encrypted journal", "grounding tools", "resilience training", "nervous system regulation", "anxiety relief"],
  authors: [{ name: "Raft" }],
  creator: "Raft",
  publisher: "Raft",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Raft | Secure Mental Resilience App",
    description: "Build resilience using tools that respect both your mind and your privacy. Client-side encrypted journaling and grounding exercises.",
    siteName: "Raft",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raft | Secure Mental Resilience App",
    description: "Build resilience using tools that respect both your mind and your privacy.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
