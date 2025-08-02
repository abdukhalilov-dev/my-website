import React, { useState, useEffect } from 'react';
import { MdArrowOutward } from 'react-icons/md';
import { ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

function CyberSecurity() {
    const [phone, setPhone] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length <= 9) {
            let formattedValue = '';
            if (value.length > 0) formattedValue = `(${value.slice(0, 2)}`;
            if (value.length > 2) formattedValue += `) ${value.slice(2, 5)}`;
            if (value.length > 5) formattedValue += ` ${value.slice(5, 7)}`;
            if (value.length > 7) formattedValue += ` ${value.slice(7, 9)}`;
            setPhone(formattedValue);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Back Button */}
            <div className="px-4 sm:px-6 lg:px-8 pt-4">
                <button
                    className="flex items-center justify-center w-10 h-10 rounded-full border border-[#ADFF00] bg-[#ADFF0038] hover:bg-emerald-100 transition-colors"
                    onClick={() => window.history.back()}
                >
                    <ArrowLeft className="h-5 w-5" />
                </button>
            </div>

            {/* Hero Section */}
            <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-[1200px] flex justify-center flex-col items-center py-8 sm:py-12">
                    <h1 className="text-4xl sm:text-6xl lg:text-[128px] font-bold text-center leading-tight">
                        KIBERHAVFSIZLIK
                    </h1>
                    <div className="w-full max-w-[1000px] mt-6">
                        <h2 className="text-sm sm:text-base lg:text-[15px] font-normal text-center">
                            Kiberxavfsizlik – bu kompyuter tizimlari, tarmoqlar va ma'lumotlarni xakerlar, zararli dasturlar va boshqa kiber tahdidlardan himoya qilish sohasi.
                        </h2>
                    </div>
                    <button className="cursor-pointer text-xl sm:text-2xl lg:text-[32px] mt-8 sm:mt-10 font-bold w-full sm:w-[298px] h-12 sm:h-[48px] rounded-[10px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors">
                        Ro'yxatdan o'tish
                    </button>
                </div>
            </div>

            {/* Tools Section */}
            <div className="relative mt-16 sm:mt-24">
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-3 left-[15%] lg:left-[380px]"></div>
                <p className="text-center font-bold text-3xl sm:text-4xl lg:text-[64px] leading-tight">PROGRAMMALAR</p>
                <div className="hidden sm:block absolute w-[60px] h-[137px] bg-[url('/assets/images/Cactus08.png')] bg-no-repeat bg-center bottom-3 right-[15%] lg:right-[380px]"></div>
            </div>

            <div className="border-y border-[#adff00] bg-white py-8 w-full mt-12 sm:mt-[100px]">
                <div className="flex flex-wrap justify-center gap-6 sm:gap-[92px] px-4">
                    {[
                        '/assets/images/Vscode.jpeg',
                        'assets/images/Sublime.jpeg',
                        '/assets/images/GitHub.png',
                    ].map((image, index) => (
                        <div
                            key={index}
                            className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-cover bg-no-repeat bg-center rounded-lg shadow-lg transform transition-transform hover:scale-105"
                            style={{ backgroundImage: `url("${image}")` }}
                        />
                    ))}
                </div>
            </div>

            {/* FAQ Section */}
            <div className="py-12 sm:py-16 px-4">
                <div className="max-w-3xl mx-auto w-full">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8">Ko'p beriladigan savollar:</h1>
                    <div className={`shadow-md rounded-xl p-4 sm:p-6 transition-colors ${isOpen ? 'bg-green-100' : 'bg-white'}`}>
                        <button
                            className="flex items-center justify-between w-full text-left text-base sm:text-lg font-semibold text-green-600 focus:outline-none"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            Kurslar kimlar uchun mo'ljallangan?
                            <span className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-green-500 text-white' : 'bg-gray-200 text-black'}`}>
                                {isOpen ? <ChevronUp /> : <ChevronDown />}
                            </span>
                        </button>
                        {isOpen && (
                            <div className="mt-4 text-gray-700 text-sm sm:text-base">
                                Dasturlash sohasida yangi boshlovchilar ham, o'z malakasini oshirishni istagan mutaxassislar ham Ustudy Akademiyasida o'qishlari mumkin. Dasturlar barcha darajadagi treninglar uchun mo'ljallangan.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Pricing Section */}
            <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-[1200px] py-12 sm:py-[100px] flex justify-center flex-col items-center">
                    <h1 className="text-4xl sm:text-6xl lg:text-[128px] font-bold text-center mb-8 sm:mb-12">
                        Kurs Narxi
                    </h1>

                    {/* Installment Card */}
                    <div className="w-full max-w-[910px] bg-[#ADFF00] rounded-[20px] p-6 sm:p-[20px] transform transition hover:shadow-xl">
                        <h1 className="text-3xl sm:text-4xl lg:text-[64px] font-bold leading-tight">
                            BO'LIB TO'LASH
                        </h1>
                        <div className="flex mt-4 items-center gap-4 sm:gap-10">
                            <h1 className="font-bold text-2xl sm:text-4xl">o'qing keyin to'lang</h1>
                        </div>
                        <h1 className="text-xl sm:text-[32px] mt-4 font-bold text-[#f22]">60$ dan</h1>
                        <div className="w-full sm:w-[298px] mt-4 rounded-[20px] p-[10px] border border-black bg-white">
                            <div className="flex justify-between items-center p-2 cursor-pointer transform transition duration-200 active:scale-95 hover:bg-gray-50 rounded-xl">
                                <h1 className="text-lg sm:text-[20px] font-semibold">RO'YXATDAN O'TISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Full Payment Card */}
                    <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px] transform transition hover:shadow-xl">
                        <h1 className="text-xl sm:text-[24px] font-bold">BIRDAN TO'LOV QILISH</h1>
                        <div className="flex mt-4 items-center gap-4 sm:gap-10">
                            <h1 className="text-base sm:text-[18px] font-normal line-through">10 000 000</h1>
                            <div className="px-2 py-1 rounded-full bg-[#67E542] text-sm">-5%</div>
                        </div>
                        <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">9 500 000</h1>
                        <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                            <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95 hover:bg-[#9CE600]">
                                <h1 className="text-lg sm:text-[20px] font-semibold">TO'LOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Monthly Payment Card */}
                    <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px] transform transition hover:shadow-xl">
                        <h1 className="text-xl sm:text-[24px] font-bold">OYLIK TO'LOV QILISH</h1>
                        <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">2 000 000 сум/мес.</h1>
                        <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                            <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95 hover:bg-[#9CE600]">
                                <h1 className="text-lg sm:text-[20px] font-semibold">TO'LOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="w-full max-w-[910px] bg-[#282828] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[35px] transform transition hover:shadow-2xl">
                        <h1 className="text-2xl sm:text-[36px] font-bold text-white">Записаться на экскурсию</h1>
                        <div className="flex flex-col gap-4 mt-6">
                            <input
                                placeholder="Ф.И.О"
                                type="text"
                                className="w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded focus:ring-2 focus:ring-[#ADFF00] transition-shadow"
                            />
                            <input
                                placeholder="(XX) XXX XX XX"
                                type="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                                className="w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded focus:ring-2 focus:ring-[#ADFF00] transition-shadow placeholder-gray-400"
                            />
                            <button className="cursor-pointer w-[122px] h-[40px] rounded-[5px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors text-black text-base font-normal transform active:scale-95">
                                Отправить
                            </button>
                            <p className="text-xs sm:text-[13px] font-semibold text-white mt-4">
                                Регистрируясь, вы подтверждаете, что прочитали и согласны с{' '}
                                <span className="text-[#ADFF00] cursor-pointer hover:underline">
                                    Политикой конфиденциальности.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CyberSecurity;