import Link from "next/link";
import Image from "next/image";

const QuoteBtn = ({
    children,
    gap,
    href,
    color,
    contact,
    bg,
    hoverColor,
}: {
    children: React.ReactNode;
    gap?: boolean;
    href: string;
    bg?: "primary" | "secondary" | "tertiary" | "assistant";
    color?: "black" | "primary" | "secondary" | "tertiary" | "assistant";
    hoverColor?: "primary" | "secondary" | "tertiary" | "assistant";
    contact?: boolean;
}) => {
    return (
        <Link
            href={href}
            className="relative flex items-center w-fit group border border-black rounded-full p-2 overflow-hidden"
        >

            <span
                className={`pl-4 text-[13px] relative z-10 
          ${color === "black"
                        ? "text-black"
                        : color === "primary"
                            ? "text-primary"
                            : color === "secondary"
                                ? "text-secondary"
                                : color === "tertiary"
                                    ? "text-tertiary"
                                    : "text-assistant"}
          ${hoverColor === "primary"
                        ? "group-hover:text-primary"
                        : hoverColor === "secondary"
                            ? "group-hover:text-secondary"
                            : hoverColor === "tertiary"
                                ? "group-hover:text-tertiary"
                                : "group-hover:text-assistant"
                    }
          tracking-[2px] uppercase transition-all duration-300 group-hover:mr-1`}
            >
                {children}
            </span>


            <span
                className={`ml-3 h-[45px] w-[45px] flex items-center justify-center rounded-full relative overflow-hidden 
          before:absolute before:right-0 before:content-[''] before:origin-right before:w-[45px] before:h-[45px]
          ${bg === "primary"
                        ? "before:bg-primary"
                        : bg === "secondary"
                            ? "before:bg-secondary"
                            : bg === "tertiary"
                                ? "before:bg-tertiary"
                                : "before:bg-assistant"
                    }
          before:rounded-full before:z-[1] before:transition-all before:duration-300 group-hover:before:w-full`}
            >
                <Image
                    src={
                        contact
                            ? "/envelope-open-solid-full.svg"
                            : "/right.png"
                    }
                    width={15}
                    height={15}
                    className="w-[35px] h-[35px] relative z-10 transition-all duration-300 group-hover:-mr-[calc(45px/2)]"
                    alt="arrow"
                />
            </span>
        </Link>
    );
};

export default QuoteBtn;
