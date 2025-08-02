import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface CardProps {
    isActive: boolean;
    dataTwo: {
        name: string;
        profession: string;
        backgroundColor: string;
        textColor: string;
        link: string;
    };
}

const CoursesCard: React.FC<CardProps> = ({ isActive, dataTwo }) => {
    return (

        <div
            className={`w-[411px] h-[454px]  rounded-[30px]  border-[4px] border-black px-5 pt-[230px] transition-all duration-500`}
            style={{ backgroundColor: isActive ? dataTwo.backgroundColor : "#1e1e1e" }}
        >


            <div className="flex items-center justify-center mb-[10px]">
                <h2
                    className={`font-bold text-[32px] leading-[38.4px] tracking-[0%] text-center`}
                    style={{ color: isActive ? dataTwo.textColor : "white" }}
                >
                    {dataTwo.name}
                </h2>

            </div>
            <div>
                <p
                    className={`font-bold text-[32px] leading-[38.4px] tracking-[0%] text-center`}
                    style={{ color: isActive ? dataTwo.textColor : "white" }}
                >
                    {dataTwo.profession}
                </p>
            </div>
            <div className="flex items-center justify-center">
                <div>

                </div>

                <Link to={`/` + dataTwo.link} className="cursor-pointer">
                    <div
                        className={`relative w-[211px] h-[70px] rounded-full flex items-center justify-center 
                        hover:border hover:border-[#ADFF00] 
                        ${isActive ? `bg-[${dataTwo.textColor}38] hover:bg-[${dataTwo.textColor}80]` : "bg-none hover:bg-[#ADFF0038]"}`}
                    >

                        <div
                            className="absolute bg-[#ADFF00] w-[187px] h-[50px] rounded-full flex items-center justify-center"

                        >
                            <p className="text-[#000] font-semibold text-xl leading-[30px] text-center">Batafsil</p>
                            <ArrowUpRight className="w-5 h-5" style={{ color: "#000" }} />
                        </div>
                    </div>
                </Link>

            </div>
        </div>
    );
};

export default CoursesCard;
