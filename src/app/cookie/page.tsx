import Main from "@/views/cookie/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Cookie Policy | Dentopia Dental Marketing Agency",
  description:
    "Read Dentopia’s Cookie Policy to understand how we use cookies to improve your browsing experience and ensure compliance with UK data regulations.",
  alternates: {
    canonical: "https://www.dentopia.marketing/cookie",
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
