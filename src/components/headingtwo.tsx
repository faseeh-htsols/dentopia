const HeadingTwo = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h2
      className={`text-[35px] lg:text-[40px] font-semibold ${
        className ? className : ""
      }`}>
      {children}
    </h2>
  );
};

export default HeadingTwo;
