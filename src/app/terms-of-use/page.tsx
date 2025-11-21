import Main from "@/views/terms-of-use/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms of Use | Dentopia Dental Marketing Agency",
  description:
    "Review Dentopia’s Terms of Use to understand the conditions for accessing our website, services, and content in accordance with UK regulations.",
  alternates: {
    canonical: "https://www.dentopia.marketing/terms-of-use",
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
