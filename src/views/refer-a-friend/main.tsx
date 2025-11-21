import BannerReuse from "@/components/banner-reuse";
import { FAQS_REFER_FRIEND, REFER_FRIEND_BANNER } from "@/constant/data";
import React from "react";
import HowItWorks from "./how-it-works";
import Rewards from "./rewards";
import WeLoveWorking from "./we-love-working";
import HowToRefer from "./how-to-refer";
import ReferForm from "./refer-form";
import SuccessfulReputation from "../home/successful-reputation";
import Faqs from "@/components/faqs";
import TermsConditions from "@/components/terms-conditions";

const ReferFriendMain = () => {
  return (
    <>
      <BannerReuse data={REFER_FRIEND_BANNER} />
      <HowItWorks />
      <Rewards />
      <WeLoveWorking />
      <HowToRefer />
      <ReferForm />
      <Faqs data={FAQS_REFER_FRIEND} />
      <TermsConditions
        list={[
          "Referrals apply only to new Dentopia clients who have not previously engaged our services.",
          "Credit is applied once the referred client has signed a contract and paid their first invoice.",
          "Credit must be redeemed within 12 months.",
          "No cash alternative is available.",
          "Dentopia reserves the right to modify or withdraw this promotion at any time.",
        ]}
      />
      <SuccessfulReputation />
    </>
  );
};

export default ReferFriendMain;
