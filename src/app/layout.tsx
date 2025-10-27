import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Nexus Marketing | Digital Marketing Agency",
  description: "Transform your digital presence with cutting-edge marketing strategies and technology-driven solutions.",
  keywords: "digital marketing, SEO, social media, PPC, content marketing, web design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-dark-bg text-white`}>
        {children}
      </body>
    </html>
  );
}

