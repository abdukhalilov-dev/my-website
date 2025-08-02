import { Link } from "react-router-dom";

const SaleCarousel: React.FC = () => {
  return (
    <>

    <div className="w-[1600px]">

    </div>
      {/* Black Background Slider */}
      <div className="slider w-full max-w-[1600px] mx-auto px-4 bg-black z-0 transform -rotate-6 absolute  top-[100px]">
        <div className="slides-track">
          {Array.from({ length: 14 }).map((_, index) => (
            <div
              key={`black-slide-${index}`}
              className="slide flex items-center justify-center"
            >
              <p className="text-white font-normal text-xl leading-[30px] tracking-[0%]">
                Chegirma
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Green Background Slider */}
      <div className="slider bg-[#ADFF00] text-black z-10 transform rotate-6 absolute top-[10px]">
        <div className="slides-track2 text-black">
          {Array.from({ length: 14 }).map((_, index) => (
            <div
              key={`green-slide-${index}`}
              className="slide flex items-center justify-center"
            >
              <p className="text-black font-normal text-xl leading-[30px] tracking-[0%]">
                Chegirma
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SaleCarousel;
