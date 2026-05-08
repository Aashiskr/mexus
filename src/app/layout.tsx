import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maxsas AI — Admin Dashboard",
  description:
    "Maxsas AI Admin Dashboard — Monitor calls, leads, tenants, and revenue metrics in real time.",
  keywords: ["Maxsas AI", "admin dashboard", "call analytics", "SaaS"],
  openGraph: {
    title: "Maxsas AI Admin Dashboard",
    description: "Enterprise AI call platform analytics dashboard",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-inter antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
