import React from "react";
import Main from "@/views/website/main";
import { SERVICES_PAGES } from "@/constant/data";

const ServiceSlugPage = async () => {
  const service = SERVICES_PAGES[0];
  return <Main serviceMeta={service} />;
};

export default ServiceSlugPage;
