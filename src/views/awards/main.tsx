import BannerReuse from "@/components/banner-reuse";
import { AWARDS_BANNER } from "@/constant/data2";
import React from "react";
import Celebrate from "./celebrate";
import SuccessfulReputation from "../home/successful-reputation";
import Limited from "./limited";
import Audit from "./audit";
import ContactForm from "./contactform";
import TermsConditions from "@/components/terms-conditions";

function AwardsMain() {
  return (
    <div>
      <BannerReuse data={AWARDS_BANNER} />
      <Celebrate />
      <Limited />
      <Audit />
      <ContactForm />
      <TermsConditions
        list={[
          " Free audit available for UK dental practices only.",
          "20% discount applies to new website design projects confirmed by [insert date].",
          "Discount cannot be combined with other promotions.",
          "Offer valid upon signed agreement and deposit.",
          "Dentopia reserves the right to amend or withdraw the promotion at any time.",
        ]}
      />
      <SuccessfulReputation />
    </div>
  );
}

export default AwardsMain;
