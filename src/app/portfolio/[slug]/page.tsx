import React from "react";
import Main, { PORTFOLIO_DATA } from "@/views/single-project/main";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = PORTFOLIO_DATA.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project does not exist.",
    };
  }

  return {
    title: project.metaTitle,
    description: project.metaDescription,
    alternates: {
      canonical: `https://www.dentopia.marketing/portfolio/${slug}`,
    },
    openGraph: {
      title: project.metaTitle,
      description: project.metaDescription,
    },
  };
}

type SingleProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const SingleProjectPage = async ({ params }: SingleProjectPageProps) => {
  const { slug } = await params;

  const project = PORTFOLIO_DATA.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Main data={project} />
    </>
  );
};

export default SingleProjectPage;
