import Main from "@/views/pricing/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dental Marketing Plans & Pricing | Dentopia",
  description:
    "Explore Dentopia’s transparent dental marketing packages. Choose flexible, results-driven solutions designed to help your practice grow with confidence.",
  alternates: {
    canonical: "https://www.dentopia.marketing/pricing",
  },
};
const PricingPage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default PricingPage;
