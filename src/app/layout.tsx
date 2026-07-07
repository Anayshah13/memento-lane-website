import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Memento Lane — Your Name in 3D",
  description:
    "Design a personalized 3D-printed emblem of your initial and name. Preview it live in 3D, we print and ship it to your door.",
  openGraph: {
    title: "Memento Lane — Your Name in 3D",
    description:
      "Design a personalized 3D-printed name emblem with a live 3D preview. Printed to order, shipped to you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
