import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { RecapProvider } from "@/lib/recap-context";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Date Drop — Check-In",
  description: "A longitudinal check-in flow for Date Drop by The Relationship Company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RecapProvider>{children}</RecapProvider>
      </body>
    </html>
  );
}
