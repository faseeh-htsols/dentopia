import Main from "@/views/privacy-policy/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy | Dentopia Dental Marketing Agency",
  description:
    "Read Dentopia’s Privacy Policy to learn how we protect your personal information and ensure full compliance with UK data protection laws.",
  alternates: {
    canonical: "https://www.dentopia.marketing/privacy-policy",
  },
};
const CookiePage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default CookiePage;
