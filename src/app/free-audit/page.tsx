import FreeAuditMain from "@/views/free-audit/main";
import React from "react";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Request Your Free Dental Marketing Audit | Dentopia",
  description:
    "Request a free dental marketing audit from Dentopia. Discover how to improve your website, SEO, and online presence to attract more patients.",
  alternates: {
    canonical: "https://www.dentopia.marketing/free-audit",
  },
};
const FreeAuditPage = () => {
  return (
    <>
      <FreeAuditMain />
    </>
  );
};

export default FreeAuditPage;
