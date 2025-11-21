import Banner from "@/components/banner";
import {
  SERVICE_BANNER,
  SERVICE_WHY,
  SERVICE_HOW,
  SERVICE_WHAT,
  SERVICE_DENTOPIA,
} from "@/constant/data";
import React from "react";
import WhyEveryDental from "@/components/why-every-dental";
import HowItWorks from "@/components/how-it-works";
import WhatIncluded from "@/components/what-included";
import WhyDentopia from "@/components/why-dentopia";
import SuccessfulReputation from "../home/successful-reputation";
import VisualIdentity from "./visual-identity";
import OurWork from "./our-work";

const Main = () => {
  return (
    <div>
      <Banner data={SERVICE_BANNER} />
      <VisualIdentity />
      {/* <WhyEveryDental data={SERVICE_WHY} /> */}
      <HowItWorks data={SERVICE_HOW} />
      <OurWork />
      <WhatIncluded data={SERVICE_WHAT} />
      <WhyDentopia data={SERVICE_DENTOPIA} />
      <SuccessfulReputation />
    </div>
  );
};

export default Main;
