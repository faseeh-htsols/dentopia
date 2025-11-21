import React from "react";
import Image from "next/image";

const LOGOS = [
  { src: "/brands/smileFast.png", alt: "SmileFast" },
  { src: "/brands/overjet.png", alt: "Overjet" },
  { src: "/brands/baad.png", alt: "Baad" },
  { src: "/brands/orthoFX.png", alt: "OrthoFX" },
  { src: "/brands/cfast.png", alt: "CFAST" },
  { src: "/brands/regent-dental.png", alt: "Regent Dental" },
  { src: "/brands/nuyu.png", alt: "NUYU Dental" },
  { src: "/brands/prodental.png", alt: "Prodental" },
  { src: "/brands/dr-nadeem.png", alt: "Dr Nadeem" },
  { src: "/brands/kington-dental.png", alt: "Kington Dental" },
  { src: "/brands/uksda.png", alt: "UKSDA" },
  { src: "/brands/dr-luisa.png", alt: "Dr Luisa" },
  { src: "/brands/dr-meenal.png", alt: "Dr Meenal" },
  { src: "/brands/dr-umair.png", alt: "Dr Umair" },
  { src: "/brands/dr-sean.png", alt: "Dr Sean" },
];

// Reusable tile with diamond border
function LogoTile({
  src,
  alt,
  widthClass, // e.g. "w-[25%]" or "w-[20%]"
}: {
  src: string;
  alt: string;
  widthClass: string;
}) {
  return (
    <div
      className={`${widthClass} relative aspect-square grid place-items-center`}
    >
      {/* Diamond border (rotated square) */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 block h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] border border-white/35"
      />
      {/* Logo */}
      <Image
        src={src}
        alt={alt}
        width={200}
        height={120}
        className="w-[70%] h-auto max-h-[60%] object-contain opacity-90 transition hover:opacity-100"
        sizes="(max-width:640px) 40vw, (max-width:1024px) 25vw, 200px"
        loading="lazy"
      />
    </div>
  );
}

const ClientsWall = () => {
  return (
    <section className="bg-[#6A6E6B] py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-xs tracking-[0.35em] text-white/80 uppercase">
          Your Success, Our Reputation
        </h2>
        <p className="mt-2 text-center text-[10px] tracking-[0.35em] text-white/50 uppercase">
          Our Clients
        </p>

        {/* Row 1 (3 items @ 25%) */}
        <div className="mt-10 flex justify-center">
          <LogoTile
            src="/brands/smileFast.png"
            alt="SmileFast"
            widthClass="w-[25%]"
          />
          <LogoTile
            src="/brands/overjet.png"
            alt="Overjet"
            widthClass="w-[25%]"
          />
          <LogoTile src="/brands/baad.png" alt="Baad" widthClass="w-[25%]" />
        </div>

        {/* Row 2 (4 items @ 20%) */}
        <div className="flex justify-center">
          <LogoTile
            src="/brands/orthoFX.png"
            alt="OrthoFX"
            widthClass="w-[20%]"
          />
          <LogoTile src="/brands/cfast.png" alt="CFAST" widthClass="w-[20%]" />
          <LogoTile
            src="/brands/regent-dental.png"
            alt="Regent Dental"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/nuyu.png"
            alt="NUYU Dental"
            widthClass="w-[20%]"
          />
        </div>

        {/* Row 3 (5 items @ 20%) */}
        <div className="flex justify-center">
          <LogoTile
            src="/brands/prodental.png"
            alt="Prodental"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/dr-nadeem.png"
            alt="Dr Nadeem"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/kington-dental.png"
            alt="Kington Dental"
            widthClass="w-[20%]"
          />
          <LogoTile src="/brands/uksda.png" alt="UKSDA" widthClass="w-[20%]" />
          <LogoTile
            src="/brands/dr-luisa.png"
            alt="Dr Luisa"
            widthClass="w-[20%]"
          />
        </div>

        {/* Row 4 (4 items @ 20%) */}
        <div className="flex justify-center">
          <LogoTile
            src="/brands/dr-meenal.png"
            alt="Dr Meenal"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/dr-umair.png"
            alt="Dr Umair"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/dr-sean.png"
            alt="Dr Sean"
            widthClass="w-[20%]"
          />
          <LogoTile
            src="/brands/smileFast.png"
            alt="SmileFast"
            widthClass="w-[20%]"
          />
        </div>
      </div>
    </section>
  );
};

export default ClientsWall;
