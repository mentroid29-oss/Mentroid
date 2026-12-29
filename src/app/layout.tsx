
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import SmoothScroll from "@/components/animations/ScrollAnimation";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
// import Loader from "@/components/loader/Loader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.mentroid.co.in/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Mentoroid | AI & ML Solutions",
    template: "%s | Mentoroid",
  },

  description:
    "Mentoroid builds custom AI, ML, Generative AI, automation systems and intelligent software solutions for businesses.",

  applicationName: "Mentoroid",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mentoroid",
    title: "Mentoroid | AI & ML Solutions",
    description:
      "Building intelligent AI, ML, automation and software solutions for businesses.",
    images: [
      {
        url: "/assets/mentoroid-logo.webp",
        width: 1200,
        height: 630,
        alt: "Mentoroid - AI, ML and Software Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mentoroid | AI & ML Solutions",
    description:
      "Building intelligent AI, ML, automation and software solutions for businesses.",
    images: ["/assets/mentoroid-logo.webp"],
  },

  robots: {
    index: true,
    follow: true,
  },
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
        {/* <Loader /> */}

        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
