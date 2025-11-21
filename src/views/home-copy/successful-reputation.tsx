import Wrapper from "@/components/wrapper";
import { BRANDS } from "@/constant/data";
const SuccessfulReputation = () => {
  return (
    <div className="py-28  bg-[url(/bg-dot.png)] bg-assistant ">
      <Wrapper>
        <div className="mb-12 flex flex-col gap-4">
          <h2 className="text-secondary text-center tracking-[2px] text-[40px] font-primary uppercase font-medium">
            YOUR SUCCESS, OUR REPUTATION
          </h2>
          <p className=" max-w-fit mx-auto text-[15px] border-b text-secondary pb-2 border-brdr uppercase">
            Our Clients
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-1 border-brdr">
          {BRANDS.map((brand, index) => (
            <div
              key={index}
              className="flex justify-center items-center min-h-[190px] border-b-1 border-r-1 border-brdr p-3"
            >
              <img
                src={brand}
                alt={`Brand ${index + 1}`}
                className="w-full h-[160px] object-contain"
              />
            </div>
          ))}
        </div>
      </Wrapper>
    </div>
  );
};

export default SuccessfulReputation;
