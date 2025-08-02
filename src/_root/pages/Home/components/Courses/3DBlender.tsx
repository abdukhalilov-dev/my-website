import { ArrowLeft } from 'lucide-react';
import React, { useState } from 'react';
import { MdArrowOutward } from "react-icons/md";
import "./3DBlendr.css";

const Blender = () => {
    const [phone, setPhone] = useState('+998');
    
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (!value.startsWith('998')) {
            value = '998';
        }
        if (value.length > 12) {
            value = value.slice(0, 12);
        }

        let formattedPhone = `+${value.slice(0, 3)}`;
        if (value.length > 3) formattedPhone += ` (${value.slice(3, 5)}`;
        if (value.length > 5) formattedPhone += `) ${value.slice(5, 8)}`;
        if (value.length > 8) formattedPhone += ` ${value.slice(8, 10)}`;
        if (value.length > 10) formattedPhone += ` ${value.slice(10, 12)}`;

        setPhone(formattedPhone);
    };

    return (
        <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <button
                className="flex items-center justify-center w-10 h-10 rounded-full border border-[#ADFF00] bg-[#ADFF0038] hover:bg-emerald-100 transition-colors mt-4"
                onClick={() => window.history.back()}
            >
                <ArrowLeft className="h-5 w-5" />
            </button>

            {/* Hero Section */}
            <div className="w-full flex justify-center">
                <div className="w-full max-w-[1200px] flex justify-center flex-col items-center py-8 sm:py-12">
                    <h1 className="text-4xl sm:text-6xl lg:text-[128px] font-bold text-center leading-tight">3D BLENDR</h1>
                    <div className="w-full max-w-[1000px] mt-6">
                        <h2 className="text-sm sm:text-base lg:text-[15px] font-normal text-center">
                            3D Modellashtirish (3D Modeling) Nima?3D modeling – bu maxsus dasturlar yordamida uch o'lchamli (3D) obyektlar yaratish jarayonidir. Ushbu obyektlar o'yinlar, animatsiyalar, filmlar, sanoat dizayni va arxitektura uchun ishlatiladi.
                            🎨 Asosiy 3D modeling yo'nalishlari:.
                        </h2>
                    </div>
                    <button className="cursor-pointer text-xl sm:text-2xl lg:text-[32px] mt-8 font-bold w-full sm:w-[298px] h-12 sm:h-[48px] rounded-[10px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors">
                        Ro'yxatdan o'tish
                    </button>
                </div>
            </div>

            {/* Student Works Section */}
            <div className="relative mt-16 sm:mt-24">
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-2 left-[15%] lg:left-[430px]"></div>
                <p className="text-center font-bold text-2xl sm:text-3xl lg:text-[32px] leading-tight">O'quvchilarimiz qilgan ishlar</p>
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-2 right-[15%] lg:right-[430px]"></div>
            </div>

            {/* Sliding Images */}
            <div className="relative flex flex-col items-center mt-8">
                {/* First Row */}
                <div className="w-full relative overflow-hidden">
                    <div className="w-full absolute left-0 right-0 h-[200px] sm:h-[275px] lg:h-[355px] bg-[#1e1e1e]"></div>
                    <div className="flex items-center h-[200px] sm:h-[275px] lg:h-[355px] gap-3 sm:gap-5 pl-4 sm:pl-[65px] relative animate-slide">
                        {[...Array(2)].map((_, i) => (
                            <React.Fragment key={`row1-${i}`}>
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image 338.png" alt="" />
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image 339.png" alt="" />
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image 340.png" alt="" />
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Second Row */}
                <div className="w-full relative overflow-hidden mt-6 sm:mt-8 lg:mt-[50px]">
                    <div className="w-full absolute left-0 right-0 h-[200px] sm:h-[275px] lg:h-[355px] bg-[#1e1e1e]"></div>
                    <div className="flex items-center h-[200px] sm:h-[275px] lg:h-[355px] gap-3 sm:gap-5 pl-4 sm:pl-[65px] relative animate-slide">
                        {[...Array(2)].map((_, i) => (
                            <React.Fragment key={`row2-${i}`}>
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image (3).png" alt="" />
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image 341.png" alt="" />
                                <img className="h-full object-cover rounded-lg" src="/assets/CoursesImage/3dBlender/image 342.png" alt="" />
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Programs Section */}
            <div className="relative mt-16 sm:mt-24">
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-3 left-[15%] lg:left-[380px]"></div>
                <p className="text-center font-bold text-3xl sm:text-4xl lg:text-[64px] leading-tight">PROGRAMMALAR</p>
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-3 right-[15%] lg:right-[380px]"></div>
            </div>

            {/* Programs Icons */}
            <div className="border-y border-[#adff00] bg-white py-8 w-full mt-12 sm:mt-[100px]">
                <div className="flex flex-wrap justify-center gap-6 sm:gap-[92px] px-4">
                    <div className="w-[100px] h-[80px] sm:w-[155px] sm:h-[125px] bg-[url('/public/assets/CoursesImage/3dBlender/Blender.png')] bg-cover bg-no-repeat bg-center"></div>
                    <div className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-[url('/public/assets/CoursesImage/GraphicDesign/Ps.png')] bg-cover bg-no-repeat bg-center"></div>
                    <div className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-[url('/public/assets/CoursesImage/GraphicDesign/Ai.png')] bg-cover bg-no-repeat bg-center"></div>
                    <div className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-[url('/public/assets/CoursesImage/3dBlender/Arn.jpeg')] bg-cover bg-no-repeat bg-center"></div>
                    <div className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-[url('/public/assets/CoursesImage/GraphicDesign/AdobeE.png')] bg-cover bg-no-repeat bg-center"></div>
                </div>
            </div>

            {/* Pricing Section */}
            <div className="w-full flex justify-center">
                <div className="w-full max-w-[1200px] py-12 sm:py-[100px] flex justify-center flex-col items-center">
                    <h1 className="text-4xl sm:text-6xl lg:text-[128px] font-bold text-center mb-8 sm:mb-12">Kurs Narxi</h1>

                    {/* Installment Card */}
                    <div className="w-full max-w-[910px] bg-[#ADFF00] rounded-[20px] p-6 sm:p-[20px]">
                        <h1 className="text-3xl sm:text-4xl lg:text-[64px] font-bold leading-tight">BO'LIB TO'LASH</h1>
                        <div className="flex mt-4 items-center gap-4 sm:gap-10">
                            <h1 className="font-bold text-2xl sm:text-4xl">oqing keyin tolang</h1>
                        </div>
                        <h1 className="text-xl sm:text-[32px] mt-4 font-bold text-[#f22]">60$ dan</h1>
                        <div className="w-full sm:w-[298px] mt-4 rounded-[20px] p-[10px] border border-black bg-white">
                            <div className="flex justify-between items-center p-2 cursor-pointer transform transition duration-200 active:scale-95">
                                <h1 className="text-lg sm:text-[20px] font-semibold">ROYXATDAN OTISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Full Payment Card */}
                    <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]">
                        <h1 className="text-xl sm:text-[24px] font-bold">BIRDAN TOLOV QILISH</h1>
                        <div className="flex mt-4 items-center gap-4 sm:gap-10">
                            <h1 className="text-base sm:text-[18px] font-normal line-through">10 000 000</h1>
                            <div className="px-2 py-1 rounded-full bg-[#67E542] text-sm">-5%</div>
                        </div>
                        <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">9 500 000</h1>
                        <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                            <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95">
                                <h1 className="text-lg sm:text-[20px] font-semibold">TOLOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Monthly Payment Card */}
                    <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]">
                        <h1 className="text-xl sm:text-[24px] font-bold">OYLIK TOLOV QILISH</h1>
                        <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">2 000 000 сум/мес.</h1>
                        <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                            <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95">
                                <h1 className="text-lg sm:text-[20px] font-semibold">TOLOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="w-full max-w-[910px] bg-[#282828] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[35px]">
                        <h1 className="text-2xl sm:text-[36px] font-bold text-white">Записаться на экскурсию</h1>
                        <div className="flex flex-col gap-4 mt-6">
                            <input
                                placeholder="Ф.И.О"
                                type="text"
                                className="w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded"
                            />
                            <input
                                placeholder="(XX) XXX XX XX"
                                type="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                                className="w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded placeholder-gray-400"
                            />
                            <button className="cursor-pointer w-[122px] h-[40px] rounded-[5px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors text-black text-base font-normal">
                                Отправить
                            </button>
                            <p className="text-xs sm:text-[13px] font-semibold text-white mt-4">
                                Регистрируясь, вы подтверждаете, что прочитали и согласны с <span className="text-[#ADFF00] cursor-pointer hover:underline">Политикой конфиденциальности.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blender;