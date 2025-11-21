import React from "react";
import Banner from "./banner";
import SuccessfulReputation from "./successful-reputation";
import YearsWorking from "./years-working";
import CheckOurServices from "./check-our-services";
import VisualIdentity from "./visual-identity";
import OurWork from "./our-work";
import Feedback from "./feedback";
import Feedback2 from "./feedback2";
import LatestGreatestPost from "./latest-greatest-post";
import FullyResponsive from "./fully-responsive";
import CheckOurServices2 from "./check-our-services-2";
import CheckOurServices3 from "./check-our-services-3";
import ClientsWall from "./clients-wall";

const Main = () => {
  return (
    <>
      <Banner />
      <YearsWorking />
      {/* <CheckOurServices /> */}
      <CheckOurServices2 />
      {/* <CheckOurServices3 /> */}
      <VisualIdentity />
      <OurWork />
      <FullyResponsive />
      {/* <Feedback /> */}
      <Feedback2 bg="tertiary" />
      {/* <LatestGreatestPost /> */}
      <SuccessfulReputation />
      {/* <ClientsWall /> */}
    </>
  );
};

export default Main;
