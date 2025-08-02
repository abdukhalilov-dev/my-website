import React, { useState } from "react";
import Location from "./components/Location";

import HomeCard from "./components/HomeCard";
import { CardContent, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SaleCarousel from "./components/SaleCarousel";
import ChooseField from "./components/ChooseField";
import { InfiniteSliderBasic } from "./components/InfiniteSlider";
import WhyWe from "./components/WhyWe";
import Comments from "./components/Comments";
import Register from "./components/Register";
import Locate from "./components/Locate";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import CoursesCard from "./components/CoursesCard";
import Courses from "./components/ssssss";
import CourseRegistration from "./components/BackCours";
import { Link } from "react-router-dom";



const Home: React.FC = () => {
  const { t } = useTranslation();

  const carouselData = [
    {
      id: 1,
      name: "NODIR JORAEV",
      profession: "GRAFIK DESIGN",
      image: "/public/assets/images/дизайн 1.jpg",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    {
      id: 2,
      name: "JANE DOE",
      profession: "UI/UX DESIGNER",
      image: "/public/assets/images/BackendTeacher.jpg",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    {
      id: 3,
      name: "JANE DOE",
      profession: "UI/UX DESIGNER",
      image: "/public/assets/images/teacher-1.png",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    {
      id: 4,
      name: "JANE DOE",
      profession: "UI/UX DESIGNER",
      image: "/public/assets/images/Techer.jpg",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    {
      id: 5,
      name: "JOHN SMITH",
      profession: "WEB DEVELOPER",
      image: "/public/assets/images/FrontendTecher.jpg",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },

    {
      id: 6,
      name: "JOHN SMITH",
      profession: "WEB DEVELOPER",
      image: "/public/assets/images/teacher-3.png",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    {
      id: 7,
      name: "JOHN SMITH",
      profession: "WEB DEVELOPER",
      image: "/public/assets/images/IMG_9608.png",
      backgroundColor: "#1E1E1E",
      textColor: "#ADFF00",
    },
    // Добавьте больше объектов, если нужно
  ];
  const carouselDataTwo = [
    {
      id: 1,
      name: "MONTION DIZAYN",
      profession: "KURSI",
      backgroundColor: "",
      textColor: "#000",
      link: "motion-design",
    },
    {
      id: 2,
      name: "BACKEND",
      profession: "KURSI",
      backgroundColor: "#fff",
      textColor: "#000",
      link: "backend",
    },
    {
      id: 3,
      name: "FRONTEND",
      profession: "KURSI",
      backgroundColor: "#fff",
      textColor: "#000",
      link: "frontend",
    },
    {
      id: 4,
      name: "GRAFIK DIZAYN",
      profession: "KURSI",
      backgroundColor: "#fff",
      textColor: "#000",
      link: "graphic-design",
    },
    {
      id: 5,
      name: "3D MODELING",
      profession: "KURSI",
      backgroundColor: "#fff",
      textColor: "#000",
      link: "3d-modeling",
    },

    {
      id: 6,
      name: "KIBER HAVFSIZLIK",
      profession: "KURSI",
      backgroundColor: "#fff",
      textColor: "#000",
      link: "cyber-security",
    },
    // Добавьте больше объектов, если нужно
  ];


  const [activeIndex, setActiveIndex] = useState(0);
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % carouselData.length); // Переход на следующий слайд
  };

  const handlePrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? carouselData.length - 1 : prev - 1 // Переход на предыдущий слайд
    );
  };

  const handleNextTwo = () => {
    setActiveIndex((prev) => (prev + 1) % carouselDataTwo.length); // Переход на следующий слайд
  };

  const handlePreviousTwo = () => {
    setActiveIndex((prev) =>
      prev === 0 ? carouselDataTwo.length - 1 : prev - 1 // Переход на предыдущий слайд
    );

    window.scrollTo(0, 0);

  };
  return (
    <>
      {/* Sale Time */}
      <div className="relative z-10 my-[36px]">
        <Location />
      </div>



      {/* Main Text */}
      <div className="text-center max-w-[1272px] text-black pt-[130px] mx-auto relative z-10 mb-[150px]">
        <div className="max-w-[1090px] relative">
          <TextEffect
            className="@apply text-[152px] font-semibold leading-[55px] text-left pb-[60px]"
            preset="fade-in-blur"
            speedReveal={1.1}
            speedSegment={0.3}
          >
            USTUDY
          </TextEffect>

          <div className="relative ">
            <div
              className="absolute w-[750px] h-[700px] bg-[url('/assets/images/Line.png')] bg-no-repeat bg-center left-[880px] top-[-300px] ">
            </div>
          </div>
          <TextEffect
            className="text-5xl font-semibold leading-[55px] text-left mb-[20px]"
            preset="fade-in-blur"
            speedReveal={1.1}
            speedSegment={0.3}
          >
            {t("cta_text")}
          </TextEffect>

          <TextEffect
            preset="fade-in-blur"
            speedReveal={1.1}
            speedSegment={0.3}
            className="text-lg mb-6 text-left max-w-[600px]"
          >
            {t("cta_text")}
          </TextEffect>



        </div>


      </div>

      {/* Choose your field */}
      <div className="z-10">
        <ChooseField />
      </div>


      <div className="flex gap-3 items-center justify-center p-4">

        <Carousel className="relative w-[1290px] mb-[150px]">
          <CarouselContent>
            {carouselDataTwo.map((item, index) => (
              <CarouselItem
                key={item.id}
                className="md:basis-3/ lg:basis-1/3 relative"
                onClick={() => setActiveIndex(index)}
              >
                <div className="relative">
                  <CoursesCard
                    isActive={index === activeIndex}
                    dataTwo={item} // Передаем объект данных
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 z-50">
            {/* Кнопка "Назад" */}
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === 0 ? carouselData.length - 1 : prev - 1
                )
              }
            >
              <CarouselPrevious />
            </button>

            {/* Кнопка "Вперед" */}
            <button
              onClick={() =>
                setActiveIndex((prev) =>
                  prev === carouselData.length - 1 ? 0 : prev + 1
                )
              }
            >
              <CarouselNext />
            </button>
          </div>
        </Carousel>
      </div>

      {/* Sale Carousel */}
     

      <div className="text-center mb-[125px] relative">
        <div
          className="absolute w-[60px] h-[137px] bg-[url('/public/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-3 left-[380px] ">
        </div>
        <h2 className="font-bold text-[64px] leading-[76.8px]">O’qituvchilarimiz</h2>
        <p className="font-normal text-base leading-6">ENG MALAKALI  OQITUVCHILARNI BIR JOYGA JAMLAGAN KOMPANIYA</p>
      </div>

      <div className="flex gap-3 items-center justify-center p-4">
        <Link to="/DesignerTech">
          <Carousel className="relative w-[1290px] mb-[150px]">
            <CarouselContent>
              {carouselData.map((item, index) => (
                <CarouselItem
                  key={item.id}
                  className="md:basis-3/ lg:basis-1/3 relative"
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="relative">
                    <HomeCard
                      isActive={index === activeIndex}
                      data={item} // Передаем объект данных
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 z-50">
              {/* Кнопка "Назад" */}
              <button
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? carouselData.length - 1 : prev - 1
                  )
                }
              >
                <CarouselPrevious />
              </button>

              {/* Кнопка "Вперед" */}
              <button
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === carouselData.length - 1 ? 0 : prev + 1
                  )
                }
              >
                <CarouselNext />
              </button>
            </div>
          </Carousel>
        </Link>
      </div>







      <div className="mb-[150px]">
        <p className=" font-bold w-full text-[40px] leading-[48px] text-center mb-[50px]">Bitiruvchilarimiz ish joylari </p>
        <InfiniteSliderBasic />
      </div>

      <div>
        <WhyWe />
      </div>

      <div>
        <Comments />
      </div>

      <div className="flex justify-center mb-[216px] -z-50 w-full px-4">
        <div className="w-full max-w-[1200px]">
          <div className="flex justify-center items-center relative bg z-50 p-4 sm:p-6 md:p-8 lg:p-10">
            {/* Фоновая линия */}
            <div
              className="absolute w-[90%] max-w-[750px] h-[500px] sm:h-[600px] md:h-[700px] bg-[url('/assets/images/Line2.png')] bg-no-repeat bg-center left-0 sm:left-[-200px] md:left-[-460px] -z-10"
            ></div>

            {/* Контентный блок */}
            <div className="custom-shadow rounded-lg bg-white p-6 sm:p-10 md:p-12 lg:p-16 w-[1077px] max-w-[500px] sm:max-w-[600px] md:max-w-[700px]">
              <img id="Connect" className="w-full h-auto" src="/assets/images/It-park.png" alt="IT Park" />
              
              <Register />
            </div>
          </div>
        </div>
      </div>


      <div className="relative z-10">
        <div
          className="absolute w-[750px] h-[700px] bg-[url('/assets/images/Line3.png')] bg-no-repeat bg-center -right-[295px] -top-[350px] -z-10">
        </div>
        <Location />
      </div>

      <div className="flex justify-center mb-[60px] z-10">
        <Locate />
      </div>
    </>
  );
};

export default Home;
