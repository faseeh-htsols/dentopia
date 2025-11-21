import React from "react";
import Banner from "./banner";
import LetCheckOurServices from "./let-check-our-services";
import ProvideYou from "./provide-you";
import TeamMembers from "./team-members";
import ScrollAnimationPage from "./brand";
import RelationshipTrust from "./relationship-trust";

import DoingProjects from "./doing-projects";
import SuccessfulReputation from "../home/successful-reputation";

const Main = () => {
  return (
    <>
      <Banner />
      <LetCheckOurServices />
      <ProvideYou />
      <DoingProjects />
      {/* <TeamMembers /> */}
      <ScrollAnimationPage />
      <RelationshipTrust />
      <SuccessfulReputation />
    </>
  );
};

export default Main;
