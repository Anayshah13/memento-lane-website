import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "../components/site/FloatingDock";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { MotionProvider } from "../components/site/MotionProvider";
import { OrderProvider } from "../components/site/OrderPanel";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Memento Lane — Your Memories. Our Creation.",
  description: "Bespoke 3D-printed cake toppers, personalized gifts, name emblems, and keepsake memorabilia crafted to order with gift-ready packaging.",
  openGraph: {
    title: "Memento Lane — 3D Customised Gifts & Cake Toppers",
    description: "Personalized 3D-printed gifts, custom cake toppers, and keepsakes. Designed for your occasion, packed ready to gift.",
    type: "website",
    siteName: "Memento Lane",
    url: "https://www.mementolane.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen flex flex-col bg-blush-bg text-graphite">
        <MotionProvider>
          <OrderProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingDock />
          </OrderProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
