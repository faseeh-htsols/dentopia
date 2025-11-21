import type { Metadata } from "next";
import PageTransition from "@/layout/page-transition";
import { Poppins, Raleway, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/layout/navbar";
import Footer from "@/layout/footer";
import CustomCursor from "@/layout/custom-cursor";
import DefaultProviders from "@/providers/default-providers";
import Script from "next/script";

const poppins = Manrope({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose the weights you need
  display: "swap",
});
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"], // choose the weights you need
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    apple: [{ url: "/favicon.png", sizes: "180x180" }],
    icon: [
      {
        url: "/favicon.png",
        href: "/favicon.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="gtm-main" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5WT2CC5S');
          `}
        </Script>
      </head>
      <body
        className={`${poppins.variable} ${raleway.variable} antialiased bg-[url(/bg-dot.png)] bg-primary`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5WT2CC5S"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <DefaultProviders>
          {children}
          {/* <PageTransition color="#e4e4dd" /> */}
        </DefaultProviders>
      </body>
    </html>
  );
}
