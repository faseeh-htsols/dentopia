import BannerReuse from "@/components/banner-reuse";
import { FAQS_AUDIT, FREE_AUDIT_BANNER } from "@/constant/data";
import React from "react";
import TrustedBy from "./trusted-by";
import WhatWeAudit from "./what-we-audit";
import HowItWorks from "./how-it-works";
import InsideReport from "./inside-report";
import DentistChoose from "./dentist-choose";
import Faqs from "../../components/faqs";
import SuccessfulReputation from "../home/successful-reputation";
import Feedback2 from "./feedback2";
import ContactForm from "./contact-form";

const FreeAuditMain = () => {
  return (
    <>
      <BannerReuse data={FREE_AUDIT_BANNER} />
      <TrustedBy />
      <WhatWeAudit />
      <HowItWorks />
      <InsideReport />
      <Feedback2 />
      <DentistChoose />
      <Faqs data={FAQS_AUDIT} />
      <ContactForm />
      <SuccessfulReputation />
    </>
  );
};

export default FreeAuditMain;
