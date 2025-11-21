import Link from "next/link";
import Image from "next/image";

const FooterBtn = ({
  children,
  gap,
  href,
  color,
  contact,
  bg,
  hoverColor,
  banner,
  textSize,
}: {
  children: React.ReactNode;
  gap?: boolean;
  href: string;
  bg?: "primary" | "secondary" | "tertiary" | "assistant";
  color?: "primary" | "secondary" | "tertiary" | "assistant";
  hoverColor?: "primary" | "secondary" | "tertiary" | "assistant";
  contact?: boolean;
  banner?: boolean;
  textSize?: "base" | "lg" | "xl";
}) => {
  return (
    <Link href={href} className="relative flex items-center w-fit group">
      <span
        className={`${
          gap ? "mr-2.5" : ""
        } h-[50px] w-[50px] flex items-center justify-center rounded-full before:absolute before:left-0 before:content-[''] before:origin-left before:w-[50px] before:h-[50px] ${
          bg === "primary"
            ? "before:bg-primary"
            : bg === "secondary"
            ? "before:bg-secondary"
            : bg === "tertiary"
            ? "before:bg-tertiary"
            : "before:bg-assistant"
        } before:rounded-full before:z-1 before:transition-all before:duration-300  group-hover:before:w-full`}
      >
        <Image
          src={
            banner
              ? "/arrow-right-banner.svg"
              : contact
              ? "/envelope-open-solid-full.svg"
              : "/chevron-right-solid-full.svg"
          }
          width={15}
          height={15}
          className="w-[15px] h-[15px] relative z-10 transition-all duration-300 group-hover:ml-[calc(50px/2)]"
          alt="arrow"
        />
      </span>
      <span
        className={`pr-10 font-bold ${
          textSize === "lg"
            ? "text-lg"
            : textSize === "base"
            ? "text-base"
            : textSize === "xl"
            ? "text-xl"
            : "text-[13px]"
        } relative z-10 ${
          color === "primary"
            ? "text-primary"
            : color === "secondary"
            ? "text-secondary"
            : color === "tertiary"
            ? "text-tertiary"
            : "text-assistant"
        }  ${
          hoverColor === "primary"
            ? "group-hover:text-primary"
            : hoverColor === "secondary"
            ? "group-hover:text-secondary"
            : hoverColor === "tertiary"
            ? "group-hover:text-tertiary"
            : "group-hover:text-assistant"
        } tracking-[2px] uppercase transition-all duration-300 group-hover:-ml-1`}
      >
        {children}
      </span>
    </Link>
  );
};

export default FooterBtn;
