import { InfiniteSlider } from "@/components/ui/infinite-slider";

export function InfiniteSliderBasic() {
    return (
        <div className="flex flex-col items-center justify-center space-y-10 px-4 md:px-8 lg:px-16 w-full overflow-hidden">
            {[true, false, true].map((reverse, index) => (
                <InfiniteSlider 
                    key={index} 
                    gap={30} 
                    duration={20} 
                    reverse={reverse} 
                    className="h-[70px] sm:h-[90px] md:h-[100px] lg:h-[111px] flex items-center space-x-[30px] sm:space-x-[50px] md:space-x-[80px] lg:space-x-[100px]"
                >
                    {[
                        "/public/assets/images/InfiniteSliderLogos/Uzinfocom.png",
                        "/public/assets/images/InfiniteSliderLogos/Artel.png",
                        "/public/assets/images/InfiniteSliderLogos/UzumMarket.png",
                        "/public/assets/images/InfiniteSliderLogos/Bts.png",
                        "/public/assets/images/InfiniteSliderLogos/Beeline.png",
                        "/public/assets/images/InfiniteSliderLogos/AgroBank.png",
                        "/public/assets/images/InfiniteSliderLogos/Ustudy.png",
                        "/public/assets/images/InfiniteSliderLogos/Samsung.png",
                        "/public/assets/images/InfiniteSliderLogos/Nike-Logo 1.png",
                        "/public/assets/images/InfiniteSliderLogos/Pepsi.png",
                        "/public/assets/images/InfiniteSliderLogos/CocaCola.png",
                        "/public/assets/images/InfiniteSliderLogos/Adidas.png",
                        "/public/assets/images/InfiniteSliderLogos/ZorTv.png",
                        "/public/assets/images/InfiniteSliderLogos/Puma.png",
                        "/public/assets/images/InfiniteSliderLogos/Iman.png",
                    ].slice(index * 5, (index + 1) * 5).map((src, imgIndex) => (
                        <img
                            key={imgIndex}
                            src={src}
                            alt={`Logo ${imgIndex + 1}`}
                            className="h-[40px] sm:h-[50px] md:h-[64px] w-auto"
                        />
                    ))}
                </InfiniteSlider>
            ))}
        </div>
    );
}
