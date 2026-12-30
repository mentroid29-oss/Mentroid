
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
    default: "Mentoroid | AI-ML, Automation & Software Development",
    template: "%s | Mentroid",
  },

  description:
    "Mentoroid builds intelligent AI solutions, custom chatbots, machine learning models, business automation and scalable software for modern businesses.",

  applicationName: "Mentoroid",

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mentoroid",
    title: "Mentoroid | AI-ML, Automation & Software Development",
    description:
      "Building intelligent AI, automation and software solutions for businesses.",
    images: [
      {
        url: "/og-mentoroid.png",
        width: 1200,
        height: 630,
        alt: "Mentoroid - AI and ML Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Mentoroid | AI-ML, Automation & Software Development",
    description:
      "Intelligent AI, automation and software development solutions.",
    images: ["/og-mentoroid.png"],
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
