import Main from "@/views/portfolio/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dental Marketing Case Studies & Portfolio | Dentopia",
  description:
    "Explore Dentopia’s portfolio to see how our branding, web design, SEO, and social media strategies help dental practices grow and attract more patients.",
  alternates: {
    canonical: "https://www.dentopia.marketing/portfolio",
  },
};
const PortfolioPage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default PortfolioPage;
