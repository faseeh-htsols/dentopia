import Main from "@/views/contact/main";
// import { redirect } from "next/navigation";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Dentopia | Dental Marketing Agency",
  description:
    "Get in touch with Dentopia to discover how our dental marketing, branding, SEO, web design, and consultancy services can help your practice grow.",
  alternates: {
    canonical: "https://www.dentopia.marketing/contact",
  },
};
const ContactPage = () => {
  // redirect("/");
  return (
    <>
      <Main />
    </>
  );
};

export default ContactPage;
