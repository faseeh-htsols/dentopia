import React from "react";
import Wrapper from "@/components/wrapper";

const Info = () => {
  return (
    <div className="py-16 bg-tertiary/20">
      <Wrapper>
        <div className="text-center">
          <h2 className="text-[28px] md:text-[36px] text-primary font-primary uppercase tracking-[2px]">
            About the Project
          </h2>
          <p className="max-w-[750px] mx-auto mt-6 text-font-clr">
            Mode is an audio range designed to provide optimal performance and
            comfort for every mode of use. The system utilises a modular setup
            which allows the speaker and interface unit to be transferred from
            the MD2 Headband which features on-ear.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
            <li>
              <h5 className="uppercase tracking-[2px] text-sm text-white mb-2">Service</h5>
              <div className="w-64 h-[1px] bg-gray-400/50 mt-1 mb-1 mx-auto" />

              <p className="text-font-clr">Modular</p>
            </li>
            <li>
              
              <h5 className="uppercase tracking-[2px] text-sm text-white mb-2">Industry</h5>
               <div className="w-64 h-[1px] bg-gray-400/50 mt-1 mb-1 mx-auto" />
              <p className="text-font-clr">Richard Price</p>
            </li>
            <li>
              <h5 className="uppercase tracking-[2px] text-sm text-white mb-2">Published</h5>
               <div className="w-64 h-[1px] bg-gray-400/50 mt-1 mb-1 mx-auto" />
              <p className="text-font-clr">January 8th 2018</p>
            </li>
          </ul>
        </div>
      </Wrapper>
    </div>
  );
};

export default Info;

