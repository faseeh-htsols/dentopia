import Main from "@/views/professional-experience/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dental Marketing Services | Growth Solutions by Dentopia",
  description:
    "Dentopia delivers bespoke dental marketing services, from branding and SEO to web design and social media, built to attract patients and grow your practice.",
  alternates: {
    canonical: "https://www.dentopia.marketing/services",
  },
};
const ProfessionalExperiencePage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default ProfessionalExperiencePage;
