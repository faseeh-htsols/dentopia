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
import { IinnerServices } from "@/types";

const Main = ({ service }: { service: IinnerServices }) => {
  return (
    <div>
      <Banner data={service.header} />
      <VisualIdentity data={service.why} />
      <WhyEveryDental data={service.threeBoxes} />
      <HowItWorks data={service.howWorks} />
      <OurWork data={service.ourWork} />
      <WhatIncluded data={service.readyToCTA} />
      {service.whyDentopia && <WhyDentopia data={service.whyDentopia} />}
      <SuccessfulReputation />
    </div>
  );
};

export default Main;
