import React from "react";
import { ArrowUpRight } from "lucide-react";

interface CardProps {
  isActive: boolean;
  data: {
    name: string;
    profession: string;
    image: string;
    backgroundColor: string;
    textColor: string;
  };
}

const HomeCard: React.FC<CardProps> = ({ isActive, data }) => {
  return (
    <div
      className={`w-[411px] h-[498px] rounded-[30px] px-5 pt-5 transition-all duration-500`}
      style={{ backgroundColor: isActive ? data.backgroundColor : "#EEF2F9" }}
    >
      <div
        className={`w-[371px] h-[350px] rounded-[10px] bg-[#C4C4C4] mb-8 ${
          isActive ? "" : "blur-[5px] opacity-75"
        }`}
      >
        <img
          className="w-[371px] h-[350px] rounded-[10px] bg-cover bg-center"
          src={data.image}
          alt={data.name}
        />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2
            className={`text-xl font-semibold leading-[30px] text-left`}
            style={{ color: isActive ? data.textColor : "black" }}
          >
            {data.name}
          </h2>
          <p
            className={`text-base font-normal leading-6 text-left`}
            style={{ color: isActive ? data.textColor : "black" }}
          >
            {data.profession}
          </p>
        </div>

        <div
          className="relative w-[42px] h-[42px] rounded-full flex items-center justify-center"
          style={{
            backgroundColor: isActive ? `${data.textColor}38` : "#ADFF0038",
            border: `1px solid ${isActive ? data.textColor : "#ADFF00"}`,
          }}
        >
          <div
            className="absolute bottom-[4px] w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: isActive ? data.textColor : "#ADFF00" }}
          >
            <ArrowUpRight className="w-5 h-5" style={{ color: "#0039C7" }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCard;
