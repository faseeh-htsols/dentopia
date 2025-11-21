import AwardsMain from "@/views/awards/main";
import React from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Celebrate Our Win with 20% Off Dental Websites & Marketing",
  description:
    "We’ve won “Best Website Design” at the Private Dentistry Awards and to mark the moment, we’re offering 20% off all website packages. Upgrade to a faster, smarter, higher-converting dental website.",
  alternates: {
    canonical: "https://www.dentopia.marketing/awards",
  },
  openGraph: {
    title: "Celebrate Our Win with 20% Off Dental Websites & Marketing",
    description:
      "We’ve won “Best Website Design” at the Private Dentistry Awards and to mark the moment, we’re offering 20% off all website packages. Upgrade to a faster, smarter, higher-converting dental website.",
    url: "https://www.dentopia.marketing/awards",
  },
};

function Page() {
  return (
    <div>
      <AwardsMain />
    </div>
  );
}

export default Page;
