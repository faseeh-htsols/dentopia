import BannerReuse from "@/components/banner-reuse";
import { PRICNG_BANNER } from "@/constant/data";
import React from "react";
import Fees from "./fees";
import ContactForm from "../contact/contact-form";
import SuccessfulReputation from "../home/successful-reputation";

const Main = () => {
  return (
    <>
      <BannerReuse data={PRICNG_BANNER} />
      <Fees />
      <ContactForm />
      <SuccessfulReputation />
    </>
  );
};

export default Main;
