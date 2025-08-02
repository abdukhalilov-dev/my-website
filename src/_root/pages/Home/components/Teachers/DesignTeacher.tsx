import React from 'react'
import './DesignTeacher.css'



const DesignTeacher = () => {
  window.scrollTo(0, 0);
  return (
    <div>

      <div className="flex flex-wrap justify-center gap-6 my-12">
        <img alt="Maximize Button" className="w-6 h-6" />

        <div className="bg-gray-900 rounded-2xl w-[411px] p-5">
          <img alt="Profile" className="pb-6" />
          <div className="flex justify-between items-center">
            <div className="mr-10">
              <h4 className="text-2xl font-bold text-lime-400">NODIR JORAYEV</h4>
              <p className="text-lg text-lime-400">GRAFIK DESIGN</p>
            </div>
            <img alt="Minimize Button" className="w-6 h-6" />
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 px-2">
          <h3 className="text-4xl font-bold text-black capitalize">NODIR JORAYEV</h3>
          <p className="max-w-[603px] text-base leading-normal text-black">
            Изучите основы создания пользовательских интерфейсов с использованием HTML, CSS и JavaScript. На этом курсе вы освоите передовые подходы к созданию динамичных и отзывчивых веб-страниц, а также интеграцию API для обеспечения взаимосвязи с сервером. В дополнение к изучению таких популярных фреймворков, как React и Angular, курс поможет вам углубиться в оптимизацию производительности веб-приложений и внедрение UX/UI-дизайна, делая ваши интерфейсы интуитивными и удобными для пользователей. В рамках курса также будут рассматриваться практические аспекты разработки, такие как адаптивность под различные устройства и оптимизация кода для повышения скорости загрузки и стабильности работы приложений.
          </p>
        </div>
      </div>

      <div className='relative justify-center items-center mt-[30px] mb-[900px]'>
        <p className='font-bold text-5xl leading-[57.6px] tracking-[0%] text-center'>QILGAN ISHLARI</p>

        <div className="relative w-full flex flex-col items-center mt-12">
          {/* Yuqori qatordagi rasmlar */}
          <div className="absolute w-[1600px] h-[355px] -left-20 bg-[#1e1e1e]">
            <div className="marquee">
              <div className="marquee-content">
                {["image 325.png", "image 326.png", "image 323.png", "image 328.png"]
                  .concat(["image 325.png", "image 326.png", "image 323.png", "image 328.png"]) // Rasmlar ketma-ketligi uzilmasligi uchun ikki marta qo‘shiladi
                  .map((img, index) => (
                    <img
                      key={index}
                      src={`/public/assets/CoursesImage/GraphicDesign/${img}`}
                      alt=""
                      className="w-[300px] h-auto"
                    />
                  ))}
              </div>
            </div>
          </div>

          {/* Pastki qatordagi rasmlar */}
          <div className="absolute w-[1600px] -bottom-[750px] h-[355px] -left-20 bg-[#1e1e1e]">
            <div className="marquee reverse">
              <div className="marquee-content">
                {["image 327.png", "image 324.png", "image 330.png", "image 333.png", "image 325.png"]
                  .concat(["image 327.png", "image 324.png", "image 330.png", "image 333.png", "image 325.png"]) // Pastki rasmlar ham uzilmasin
                  .map((img, index) => (
                    <img
                      key={index}
                      src={`/public/assets/CoursesImage/GraphicDesign/${img}`}
                      alt=""
                      className="w-[300px] h-auto"
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default DesignTeacher
