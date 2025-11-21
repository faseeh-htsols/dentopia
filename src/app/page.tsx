import Main from "@/views/home/main";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Dentopia Dental Marketing & Consultancy Agency",
  description:
    "With over a decade of dental marketing expertise, we help practices grow through bespoke branding, websites, SEO, and creative strategies that attract patients.",
  alternates: {
    canonical: "https://www.dentopia.marketing",
  },
};
export default function Home() {
  return <Main />;
}
