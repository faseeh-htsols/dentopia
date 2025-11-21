import React from "react";

const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`px-5 lg:px-10 xl:px-14 2xl:px-24  ${
        className ? className : ""
      }`}
    >
      {children}
    </div>
  );
};

export default Container;
