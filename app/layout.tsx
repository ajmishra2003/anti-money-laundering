import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";
import Cta from "./components/cta";
import Header from "./components/header";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anti-Money Laundering",
  description: "Anti-Money Laundering Solutions for Businesses - AML SoftServe",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
       <body className="flex min-h-full flex-col">

        <Header />
        <main className="flex-1">
          {children}
        </main>
      <Cta />

        <Footer />
      </body>
    </html>
  );
}
