import React from "react";
import Main from "@/views/website/main";
import { SERVICES_PAGES } from "@/constant/data";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES_PAGES.map((s) => ({ slug: s.slug }));
}

const ServiceSlugPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const service = SERVICES_PAGES.find((s) => s.slug === slug);
  if (!service) return notFound();
  return <Main serviceMeta={service} />;
};

export default ServiceSlugPage;
