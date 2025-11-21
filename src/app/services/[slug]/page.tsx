import React from "react";
import { notFound } from "next/navigation";
import { ALL_SERVICES_DATA } from "@/constant/data";
import Main from "@/views/services-pages/main";
import { IinnerServices } from "@/types";

// (optional) if you want strict SSG only for known slugs
export const dynamicParams = false;

// Pre-generate static routes
export async function generateStaticParams() {
  return ALL_SERVICES_DATA.map((s) => ({ slug: s.slug }));
}

// SEO Metadata (params may be a Promise in Next 15)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = ALL_SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    notFound(); // render Next.js native 404
  }

  return {
    title: service!.metaTitle || `${service!.header.highlight} | Dentopia`,
    description: service!.metaDescription || service!.header.description,
    alternates: {
      canonical: `https://www.dentopia.marketing/services/${slug}`,
    },
  };
}

// Page Component (also await params)
const ServiceInnerPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const service = ALL_SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return <Main service={service as IinnerServices} />;
};

export default ServiceInnerPage;
