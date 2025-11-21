"use client";

import useLenisScroll from "@/hooks/use-lenis-scroll";
import CustomCursor from "@/layout/custom-cursor";
import Footer from "@/layout/footer";
import Navbar from "@/layout/navbar";
import { usePathname } from "next/navigation";

const DefaultProviders = ({ children }: { children: React.ReactNode }) => {
  useLenisScroll();
  const pathname = usePathname();
  const hideFooter = pathname?.startsWith("/project-6");
  return (
    <>
      <Navbar />
      {children}
      {!hideFooter && <Footer />}
      <CustomCursor />
    </>
  );
};

export default DefaultProviders;
