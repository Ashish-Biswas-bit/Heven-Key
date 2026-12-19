import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Haven & Key | Arizona Real Estate", template: "%s | Haven & Key" },
  description: "Premium Arizona real estate representation for exceptional homes and discerning buyers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Link
          href="/contact"
          aria-label="Chat on Messenger"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#142b26] shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#c5a36a]"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-7 w-7">
            <path d="M12 3C6.92 3 3 6.61 3 11.05c0 2.53 1.28 4.79 3.29 6.24v2.56l3.01-1.65c.86.24 1.77.37 2.7.37 5.08 0 9-3.61 9-8.52S17.08 3 12 3Z" fill="#0084FF"/>
            <path d="M6.8 14.28l3.06-3.25 2.38 2.2 3.96-4.16-3.06 4.98-2.38-2.2-4 2.43Z" fill="white"/>
          </svg>
        </Link>
      </body>
    </html>
  );
}
