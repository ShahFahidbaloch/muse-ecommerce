// src/app/layout.js (IMPROVED)
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Muse - Timeless Fashion Essentials",
    template: "%s | Muse"
  },
  description: "Discover modern silhouettes and refined fabrics. Shop our curated collection of minimalist fashion pieces.",
  keywords: ["fashion", "minimalist clothing", "sustainable fashion", "modern wardrobe"],
  authors: [{ name: "Muse Fashion" }],
  openGraph: {
    title: "Muse - Timeless Fashion Essentials",
    description: "Curated collection of minimalist fashion",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
