import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Your Brand - One-Page Plan",
  description: "Deliver a clean, conversion-focused single-page site.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interTight.variable} antialiased`}
        style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F6F7FB 100%)' }}
      >
        <SiteThemeProvider theme={{
          styleVariant: 'funAndTrendy',
          colorTemplate: 1,
          textAnimation: 'slide',
        }}>
          {children}
        </SiteThemeProvider>
      </body>
    </html>
  );
}
