"use client";
import Wrapper from "@/components/wrapper";
import Image from "next/image";
import React, { useState } from "react";

interface SocialMedia {
  name: string;
  icon: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  socialMedia: SocialMedia[];
}

const teamMembers = [
  {
    id: 1,
    name: "Ahmed Shawky",
    role: "Web Designer",
    image: "/about-us/blake-2.0.jpg",
    socialMedia: [
      { name: "Instagram", icon: "/social/instagram.svg" },
      { name: "Facebook", icon: "/social/facebook.svg" },
      { name: "LinkedIn", icon: "/social/linkedin.svg" },
    ],
  },
  {
    id: 2,
    name: "Hisham Megahed",
    role: "Founder",
    image: "/about-us/blake.jpg",
    socialMedia: [
      { name: "Instagram", icon: "/social/instagram.svg" },
      { name: "Facebook", icon: "/social/facebook.svg" },
      { name: "LinkedIn", icon: "/social/linkedin.svg" },
    ],
  },
  {
    id: 3,
    name: "Blake Hamilton",
    role: "Engineer",
    image: "/about-us/Hisham.jpg",
    socialMedia: [
      { name: "Instagram", icon: "/social/instagram.svg" },
      { name: "Facebook", icon: "/social/facebook.svg" },
      { name: "LinkedIn", icon: "/social/linkedin.svg" },
    ],
  },
  {
    id: 4,
    name: "Blake Hamilton",
    role: "Engineer",
    image: "/about-us/ahmed.jpg",
    socialMedia: [
      { name: "Instagram", icon: "/social/instagram.svg" },
      { name: "Facebook", icon: "/social/facebook.svg" },
      { name: "LinkedIn", icon: "/social/linkedin.svg" },
    ],
  },
];

const TeamMembers = () => {
  return (
    <>
      {/* Add custom CSS for bounce animation */}
      <style jsx global>{`
        @keyframes bounceOnce {
          0% {
            transform: translateY(10px);
            opacity: 0;
          }
          50% {
            transform: translateY(-5px);
            opacity: 1;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .bounce-once-name {
          animation: bounceOnce 0.6s ease-out forwards;
        }
      `}</style>

      <div className="py-10 bg-assistant bg-[url(/bg-dot.png)]   text-white">
        <Wrapper>
          <div className="mb-[20px] lg:ml-35">
            <p className="tracking-[2px] sm:tracking-[3px] uppercase text-font-clr text-xs sm:text-sm font-normal inline-block relative pl-[20px] sm:pl-[25px] before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[8px] before:h-[8px] sm:before:w-[10px] sm:before:h-[10px] md:before:w-[12px] md:before:h-[12px] before:bg-primary before:left-0 before:rounded-full">
              <span>OUR TEAM</span>
            </p>
            <h2 className="text-[36px] text-secondary font-bold  uppercase tracking-[1px] sm:tracking-[2px]">
              THE TEAM BEHIND DENTOPIA
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </Wrapper>
      </div>
    </>
  );
};

const TeamMemberCard = ({ member }: { member: TeamMember }) => {
  const [hovered, setHovered] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState<number | null>(null);

  return (
    <div
      className="relative overflow-hidden group h-[360px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Image with zoom effect */}
      <div className="w-full h-full relative overflow-hidden">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>
      </div>

      {/* Bottom Blur Overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 py-3 
                   bg-primary/70 backdrop-blur-md flex flex-col items-center justify-center 
                   text-center px-4 transition-all duration-500"
      >
        {/* Name */}
        <h3 className="text-[10px] sm:text-xs tracking-[2px] font-semibold mt-2">
          {member.name}
        </h3>

        {/* Role */}
        <p
          className={`text-[10px] text-font-clr transition-all duration-300 mt-1
                     ${
                       hovered
                         ? "opacity-0 -translate-y-1"
                         : "opacity-100 translate-y-0"
                     }`}
        >
          {member.role}
        </p>

        {/* Social Icons */}
      </div>
    </div>
  );
};

export default TeamMembers;
{
  /* <div
          className={`flex items-end justify-center gap-x-0 transition-all duration-300 
                      ${
                        hovered
                          ? "opacity-100 -translate-y-1"
                          : "opacity-0 translate-y-2"
                      }`}
        >
          {member.socialMedia.map((social: SocialMedia, index: number) => (
            <div
              key={index}
              className={`relative group/icon flex items-center justify-center${
                index !== 0 ? " -ml-1" : ""
              }`}
              onMouseEnter={() => setHoveredIcon(index)}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              {/* Circle + Icon (hide on hover) */
}
// <div
//   className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center overflow-hidden
//                 transition-opacity duration-300 group-hover/icon:opacity-0"
// >
//   <Image
//     src={social.icon}
//     alt={social.name}
//     width={20}
//     height={20}
//     className="w-3 h-3 invert"
//   />
// </div>

{
  /* Dot + Name (appears on hover) */
}
//   <div
//     className="absolute inset-0 flex flex-col items-center justify-center -translate-y-3
//                opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300"
//   >
//     {/* Name positioned above dot with first letter aligned to dot center */}
//     <p
//       className={`text-[9px] font-bold sm:text-[10px] leading-none text-white tracking-[1px] mb-1
//                  relative left-[26px]
//                  ${
//                    hoveredIcon === index ? "bounce-once-name" : ""
//                  }`}
//     >
//       {social.name}
//     </p>

//     {/* Dot - static, no animation */}
//     <span className="w-[4px] h-[4px] rounded-full bg-white"></span>
//   </div>
// </div>
// ))}
// </div> */}
