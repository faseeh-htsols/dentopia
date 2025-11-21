import Main from "@/views/about-us/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Your Partner in Dental Practice Growth | Dentopia",
  description:
    "We help dentists attract and convert more patients into profitable treatment plans by building trusted brands and creating a strong online presence.",
  alternates: {
    canonical: "https://www.dentopia.marketing/about-us",
  },
};
const AboutUsPage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default AboutUsPage;
