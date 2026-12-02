import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import { SolidNavbarProvider } from "./components/Navbar/SolidNavbar";
import logoY from "../public/logos/v2-dark.svg";
import logoX from "../public/logos/v2-light.svg";
import Footer from "./components/Footer/Footer";
import Menu from "../public/images/menu.png";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleTagManager } from '@next/third-parties/google'
import { Bricolage_Grotesque, Inter } from "next/font/google";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap",
  // Variable font with the optical-size axis, so large headings use the
  // display cut (font-variation-settings "opsz" 96) rather than the text cut.
  weight: "variable",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-secondary",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.valuehut.co"),
  title: {
    template: "%s | ValueHut Consulting",
    default: "ValueHut Consulting",
  },
  description:
    "ValueHut Consulting is an Agile Management Consultancy helping organisations discover better ways of working to deliver exceptional products and services.",
  // Default share image comes from app/opengraph-image.tsx (1200×630).
  openGraph: {
    siteName: "ValueHut Consulting",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    site: "@valuehut",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = [
    { label: "Academy", href: "/academy" },
    { label: "Consulting", href: "/consulting" },
    { label: "Talent Matching", href: "/talent-matching" },
    { label: "About", href: "/about-us" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact-us" },
  ];

  return (
    <html lang="en" className={`${bricolageGrotesque.variable} ${inter.variable}`}>
      <head>
      <GoogleTagManager gtmId="GTM-KFFTR24H" />
        <script
          type="text/javascript"
          src="//widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
          async
        ></script>
      </head>
      <body>
        <SolidNavbarProvider>
          <Navbar logoX={logoX} logoY={logoY} menu={Menu} navLinks={navLinks} />
          {children}
          <Footer />
        </SolidNavbarProvider>
      </body>
      <GoogleAnalytics gaId="G-MS8JT45FG9" />
    </html>
  );
}
