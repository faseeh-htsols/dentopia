import React from "react";
import Wrapper from "./wrapper";

const TermsConditions = ({ list }: { list: string[] }) => {
  return (
    <div className="bg-tertiary py-10">
      <Wrapper>
        <h2 className="text-[40px] font-bold text-primary mb-5">
          Terms & Conditions
        </h2>
        <ul className="list-disc ps-5">
          {list.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </Wrapper>
    </div>
  );
};

export default TermsConditions;
