import React from "react";

const Wrapper = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`px-5 lg:px-12 max-w-[1250px] mx-auto  ${
        className ? className : ""
      }`}
    >
      {children}
    </div>
  );
};

export default Wrapper;
