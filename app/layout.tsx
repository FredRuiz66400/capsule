import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Capsule — Smart Sustainable Wardrobe",
  description: "The sustainable way to wear better with less. Optimize your wardrobe usage with Capsule.",
  keywords: ["wardrobe", "sustainable", "fashion", "minimalism", "capsule wardrobe"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <div className="max-w-[480px] mx-auto bg-off-white min-h-screen relative overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
