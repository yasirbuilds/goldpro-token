import type { Metadata } from "next";
import { Bai_Jamjuree } from "next/font/google";
import "./globals.css";
import Footer from "./components/layout/Footer";
import CompanyInfo from "./components/sections/CompanyInfo";
import Header from "./components/layout/Header";

const baiJamjuree = Bai_Jamjuree({
  variable: "--font-bai-jamjuree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GoldPro Token (GPRO) - Gold-Backed Digital Currency | IPMB",
  description:
    "GoldPro Token (GPRO) is a digital token backed by 22-carat gold. Each GPRO represents 1 gram of gold with fast transactions on Polygon blockchain. Stake GPRO for discounts and secure your financial future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${baiJamjuree.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
        <CompanyInfo />
      </body>
    </html>
  );
}
