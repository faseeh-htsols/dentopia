import React from "react";
import ThreeBoxes from "./three-boxes";
import Agency from "./agency";
import Advantages from "./advantages";
import TechnologyVisualIdentity from "./technology-visual-identity";
import TwentyFiveYears from "./twenty-five-years";
import LatestAwesomeDesigns from "./latest-awesome-designs";
import PeopleAreSaying from "./people-are-saying";
import HelpWithProfessional from "./help-with-professional";
import LatestAndGreatestPost from "./latest-and-greatest-post";
import HeroCarousel from "./hero-carousel";
import Banner from "./banner";
type ServiceMeta = {
  slug: string;
  name: string;
  bannerTitle?: string; // may contain HTML
};

const Main = ({ serviceMeta }: { serviceMeta?: ServiceMeta }) => {
  return (
    <>
      <Banner serviceMeta={serviceMeta} />
      <ThreeBoxes />
      <Agency />
      <Advantages />
      <PeopleAreSaying />
      <LatestAndGreatestPost />
      <HelpWithProfessional />
      <LatestAwesomeDesigns />
      <TechnologyVisualIdentity />
      <TwentyFiveYears />
    </>
  );
};

export default Main;
