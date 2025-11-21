import ReferFriendMain from "@/views/refer-a-friend/main";
import React from "react";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dentopia Referral Programme - Refer a Friend - Dental Marketing",
  description:
    "Know a practice that values exceptional branding and marketing? Refer them to Dentopia and receive £250 credit when they come on board, a simple way to support their growth while being rewarded yourself.",
  alternates: {
    canonical: "https://www.dentopia.marketing/refer-a-friend",
  },
  openGraph: {
    title: "Dentopia Referral Programme - Refer a Friend - Dental Marketing",
    description:
      "Know a practice that values exceptional branding and marketing? Refer them to Dentopia and receive £250 credit when they come on board, a simple way to support their growth while being rewarded yourself.",
    url: "https://www.dentopia.marketing/refer-a-friend",
  },
};

const ReferAFriendpage = () => {
  return <ReferFriendMain />;
};

export default ReferAFriendpage;
