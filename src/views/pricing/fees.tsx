"use client";

import Container from "@/components/container";
import React, { useState } from "react";
import Image from "next/image";
import { FEES } from "@/constant/data"; // or keep local
import Wrapper from "@/components/wrapper";
type FeeRow =
  | { name: string; online: string; organic: string; boost: string }
  | { name: string; online: string };
// quick tokens to match Figma — tweak these 5 if needed
const TOKENS = {
  tabRadius: "1rem",
  tabActive: "#31B57B", // green
  tabText: "#0E1F1F",
  panelBg: "#FFFFFF",
  pageGradFrom: "#0D6B6B",
  pageGradTo: "#0B5555",
};

const ToothIcon = ({ active }: { active: boolean }) => (
  // <svg
  //   viewBox="0 0 24 24"
  //   className={`h-7 w-7 ${
  //     active ? "fill-white stroke-white" : "fill-transparent stroke-current"
  //   }`}
  //   strokeWidth={1.6}
  //   aria-hidden
  // >
  //   <path d="M12 2c3.9 0 7 3.1 7 7 0 2.1-.9 3.8-2.1 5.4-.6.8-1.3 1.6-1.8 2.5-.6 1.1-1 2.4-1.4 3.6-.3.8-1.1 1.5-1.9 1.5s-1.6-.7-1.9-1.5c-.4-1.2-.8-2.5-1.4-3.6-.5-.9-1.2-1.7-1.8-2.5C5.9 12.8 5 11.1 5 9c0-3.9 3.1-7 7-7Z" />
  // </svg>
  <svg
    width="55"
    className={`h-10 w-10 lg:block hidden ${
      active ? "fill-white stroke-white" : "fill-transparent stroke-current"
    }`}
    height="59"
    viewBox="0 0 55 59"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M4.03196 30.8652C6.83441 36.3602 8.95979 41.3401 10.6672 45.3445C14.2654 53.7823 16.4369 58.875 20.6062 58.875C25.0287 58.875 25.5125 55.4181 25.5125 48.0812C25.5125 39.0066 26.4015 38.2687 27.475 38.2687C28.5485 38.2687 29.4375 39.0066 29.4375 48.0812C29.4375 55.4181 29.9213 58.875 34.3438 58.875C38.5131 58.875 40.6846 53.7823 44.2828 45.3445C45.9902 41.3401 48.1156 36.3573 50.918 30.8652L51.2468 30.2215C52.9875 26.8391 54.95 23.0044 54.95 18.6437C54.95 8.18951 48.0538 0 39.25 0C35.8563 0.0386947 32.5599 1.13876 29.8231 3.14589C29.1234 3.59793 28.3081 3.83838 27.475 3.83838C26.642 3.83838 25.8266 3.59793 25.1269 3.14589C22.3901 1.13876 19.0937 0.0386947 15.7 0C6.89622 0 0 8.18951 0 18.6437C0 23.0044 1.96741 26.8391 3.70324 30.2225L4.03196 30.8652ZM15.7 1.9625C18.664 1.99455 21.5438 2.95321 23.9356 4.70411C26.8328 6.61552 30.2459 7.59386 33.7158 7.50754C36.1666 7.49341 38.5989 7.08217 40.9181 6.28981L40.297 4.42544C37.0626 5.57361 33.5807 5.83882 30.2097 5.19376C30.4932 5.05716 30.7624 4.89282 31.0134 4.70313C33.4056 2.95238 36.2857 1.99406 39.25 1.9625C46.9538 1.9625 52.9875 9.28949 52.9875 18.6437C52.9875 22.5305 51.1349 26.1405 49.5011 29.3256L49.1695 29.9723C46.3366 35.5262 44.1975 40.5433 42.4783 44.5743C39.3099 52.0062 37.2169 56.9125 34.3438 56.9125C32.2076 56.9125 31.4 56.1511 31.4 48.0812C31.4 39.7779 30.8544 36.3062 27.475 36.3062C24.0956 36.3062 23.55 39.7779 23.55 48.0812C23.55 56.1511 22.7424 56.9125 20.6062 56.9125C17.7332 56.9125 15.6401 52.0062 12.4717 44.5743C10.7525 40.5433 8.61341 35.5262 5.78054 29.9723L5.44888 29.3256C3.8151 26.1405 1.9625 22.5305 1.9625 18.6437C1.9625 9.28949 7.99621 1.9625 15.7 1.9625Z" />
    <path d="M16.6811 5.88755V3.92505C12.6314 3.92505 4.75494 6.98655 3.9248 18.5741L5.8873 18.7135C6.78613 6.09557 16.2807 5.88755 16.6811 5.88755Z" />
    <path d="M5.8873 20.6062H3.9248V22.5687H5.8873V20.6062Z" />
    <path d="M51.0251 18.6438H49.0626C49.0626 18.6899 48.9694 23.3695 44.3389 29.8526L45.9363 30.9928C50.9672 23.9425 51.0251 18.8567 51.0251 18.6438Z" />
  </svg>
);

const TabIcon = ({ icon, active }: { icon?: string; active: boolean }) => {
  if (!icon) return <ToothIcon active={active} />;

  return (
    <Image
      src={icon}
      alt=""
      width={55}
      height={59}
      aria-hidden
      className="h-10 w-10 lg:block hidden transition duration-200 group-hover:[filter:brightness(0)_invert(1)]"
      // ORIGINAL behavior for active:
      style={{ filter: active ? "brightness(0) invert(1)" : "none" }}
    />
  );
};

const Tab = ({
  label,
  active,
  onSelect,
  idx,
  icon,
}: {
  label: string;
  active: boolean;
  onSelect: () => void;
  idx: number;
  icon?: string;
}) => (
  <button
    id={`tab-${idx}`}
    role="tab"
    aria-selected={active}
    aria-controls={`panel-${idx}`}
    onClick={onSelect}
    // moved to classes so hover can win
    className={[
      "group relative flex flex-col items-center gap-3 p-4",
      "transition-all duration-300 outline-none cursor-pointer border border-secondary uppercase",
      active
        ? "bg-secondary text-primary shadow-[0_10px_22px_rgba(0,0,0,.14)] border border-transparent"
        : [
            "text-secondary border border-[rgba(15,23,42,.12)] shadow-[0_2px_8px_rgba(0,0,0,.06)]",
            "hover:bg-secondary hover:text-primary hover:border-transparent hover:shadow-[0_10px_22px_rgba(0,0,0,.14)]",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31B57B]",
          ].join(" "),
    ].join(" ")}
  >
    {/* <TabIcon icon={icon} active={active} /> */}
    {label}

    {active && (
      <span
        className="absolute left-1/2 -bottom-7 -translate-x-1/2"
        aria-hidden
        style={{
          width: 0,
          height: 0,
          borderLeft: "28px solid transparent",
          borderRight: "28px solid transparent",
          borderTop: "28px solid #F8EDDB",
          filter: "drop-shadow(0 2px 0 rgba(0,0,0,.15))",
        }}
      />
    )}
  </button>
);

const Fees = () => {
  const [active, setActive] = useState(0);

  return (
    <div
      className={`py-5 lg:py-14  bg-[url(/bg-fees.png)]`}
      // style={{
      //   background: `linear-gradient(180deg, ${TOKENS.pageGradFrom} 0%, ${TOKENS.pageGradTo} 100%)`,
      // }}
    >
      <Wrapper>
        {/* Tabs row */}
        <div
          role="tablist"
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-5xl mx-auto  "
        >
          {FEES.map((t, i) => (
            <Tab
              key={t.name}
              idx={i}
              label={t.name}
              active={i === active}
              onSelect={() => setActive(i)}
            />
          ))}
        </div>

        {/* Panel */}
        <section
          id={`panel-${active}`}
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="rounded-3xl p-6 md:px-10 md:py-16"
          // style={{ background: TOKENS.panelBg }}
        >
          <div className="p-2 border border-secondary w-full overflow-x-auto">
            <table className="w-full border-collapse border border-secondary">
              <thead>
                <tr>
                  <th className="bg-[#747673] border border-secondary"></th>
                  {FEES[active].tableHeader.map((item) => (
                    <th
                      key={item}
                      className="bg-primary text-secondary uppercase border border-secondary p-3"
                    >
                      {item}
                    </th>
                  ))}
                  {/* <th className="bg-primary text-secondary uppercase border border-secondary p-3">
                    Organic
                  </th>
                  <th className="bg-primary text-secondary uppercase border border-secondary p-3">
                    Boost
                  </th> */}
                </tr>
              </thead>
              <tbody>
                {FEES[active].table.map((card, index) => (
                  <tr key={card.name}>
                    <td
                      className={`${
                        index % 2 === 0 ? "bg-[#414141]" : "bg-[#747673]"
                      } text-secondary p-3 border border-secondary `}
                    >
                      {card.name}
                    </td>
                    <td className="bg-secondary text-center p-3 border border-tertiary">
                      {card.online}
                    </td>
                    {"organic" in card && (
                      <td className="bg-tertiary p-3 border text-center border-secondary">
                        {card.organic}
                      </td>
                    )}
                    {"boost" in card && (
                      <td className="bg-secondary p-3 text-center border border-tertiary">
                        {card.boost}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Wrapper>
    </div>
  );
};

export default Fees;
