import React from "react";
import Banner from "./banner";
import ContactForm from "./contact-form";
import MapOnly from "./map-only";
import SuccessfulReputation from "../home/successful-reputation";

const Main = () => {
  return (
    <>
      <Banner />
      <ContactForm />
      {/* <MapOnly /> */}
      <SuccessfulReputation />
    </>
  );
};

export default Main;
