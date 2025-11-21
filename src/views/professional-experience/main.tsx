import React from "react";
import Banner from "./banner";
import ProfessionalExperienceGrid from "./professional-experience-grid";
import SuccessfulReputation from "../home/successful-reputation";
import BannerReuse from "@/components/banner-reuse";
import { OUR_SERVICES_BANNER } from "@/constant/data";

const Main = () => {
  return (
    <>
      {/* <Banner /> */}
      <BannerReuse data={OUR_SERVICES_BANNER} />
      <ProfessionalExperienceGrid />
      <SuccessfulReputation />
    </>
  );
};

export default Main;
