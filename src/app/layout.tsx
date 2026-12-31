import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "../components/site/FloatingDock";
import { Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { MotionProvider } from "../components/site/MotionProvider";
import { OrderProvider } from "../components/site/OrderPanel";
import { BRAND } from "../lib/brand";
import { shareMetadata } from "../lib/seo";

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

const TITLE = "Memento Lane | Customised 3D Printed Gifts, Mumbai";
const DESCRIPTION =
  "Custom 3D printed gifts made to order by a Mumbai family: cake toppers, name keychains, luggage tags and keepsakes. Share your idea and see the design first.";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.website),
  title: { default: TITLE, template: "%s | Memento Lane" },
  description: DESCRIPTION,
  ...shareMetadata(TITLE, DESCRIPTION, "/"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${dmSans.variable} scroll-smooth antialiased`}>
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
