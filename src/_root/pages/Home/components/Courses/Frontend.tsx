import React, { useState } from 'react';
import { MdArrowOutward } from 'react-icons/md';
import { ChevronDown, ChevronUp } from 'lucide-react';

function Backend() {
    const [phone, setPhone] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        if (value.length <= 9) {
            // Format as (XX) XXX XX XX
            let formattedValue = '';
            if (value.length > 0) formattedValue = `(${value.slice(0, 2)}`;
            if (value.length > 2) formattedValue += `) ${value.slice(2, 5)}`;
            if (value.length > 5) formattedValue += ` ${value.slice(5, 7)}`;
            if (value.length > 7) formattedValue += ` ${value.slice(7, 9)}`;
            setPhone(formattedValue);
        }
    };

    return (
        <>
            <div className="min-h-screen bg-white">
                {/* Hero Section */}
                <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
                    <div className="w-full max-w-[1200px] flex justify-center flex-col items-center py-12 sm:py-16">
                        <h1 className="text-4xl sm:text-6xl lg:text-[128px] font-bold text-center leading-tight">
                            Frontend
                        </h1>
                        <div className="w-full max-w-[1000px] mt-6">
                            <h2 className="text-sm sm:text-base lg:text-[15px] font-normal text-center">
                                Front-End – bu veb-sayt yoki ilovaning foydalanuvchilar ko‘radigan va ishlatadigan qismi. Oddiy qilib aytganda, bu veb-sahifaning dizayni, tugmalar, rasm va interaktiv elementlarni yaratish jarayonidir.
                                🛠 Asosiy texnologiyalar:
                            </h2>
                        </div>
                        <button className="cursor-pointer text-xl sm:text-2xl lg:text-[32px] mt-8 sm:mt-10 font-bold w-full sm:w-[298px] h-12 sm:h-[48px] rounded-[10px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors">
                            Ro'yxatdan o'tish
                        </button>
                    </div>
                </div>

                {/* Tools Section */}
                <div className="border-y border-[#adff00] bg-white py-8 w-full mt-12 sm:mt-[100px]">
                    <div className="flex flex-wrap justify-center gap-6 sm:gap-[92px] px-4">
                        {[
                            '/assets/images/Vscode.jpeg',
                            '/assets/images/Figma.png',
                            '/assets/images/bitbucket.svg',
                            '/assets/images/GitHub.png',
                        ].map((image, index) => (
                            <div
                                key={index}
                                className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-cover bg-no-repeat bg-center rounded-lg"
                                style={{ backgroundImage: `url(${image})` }}
                            />
                        ))}
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="pt-[50px] flex items-center justify-center p-4">
                    <div className="max-w-3xl w-full">
                        <h1 className="text-4xl font-bold text-center mb-8">Ko‘p beriladigan savollar:</h1>
                        <div className={`shadow-md rounded-xl p-6 transition-colors ${isOpen ? 'bg-green-100' : 'bg-white'}`}>
                            <button
                                className="flex items-center justify-between w-full text-left text-lg font-semibold text-green-600 focus:outline-none"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                Kurslar kimlar uchun mo‘ljallangan?
                                <span className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-green-500 text-white' : 'bg-gray-200 text-black'}`}>
                                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                                </span>
                            </button>
                            {isOpen && (
                                <div className="mt-4 text-gray-700">
                                    Dasturlash sohasida yangi boshlovchilar ham, o‘z malakasini oshirishni istagan mutaxassislar ham Ustudy Akademiyasida o‘qishlari mumkin. Dasturlar barcha darajadagi treninglar uchun mo‘ljallangan.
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
                        <div className="w-full max-w-[910px] bg-[#ADFF00] rounded-[20px] p-6 sm:p-[20px]">
                            <h1 className="text-3xl sm:text-4xl lg:text-[64px] font-bold leading-tight">
                                BO'LIB TO'LASH
                            </h1>
                            <div className="flex mt-4 items-center gap-4 sm:gap-10">
                                <h1 className="font-bold text-2xl sm:text-4xl">o'qing keyin to'lang</h1>
                            </div>
                            <h1 className="text-xl sm:text-[32px] mt-4 font-bold text-[#f22]">60$ dan</h1>
                            <div className="w-full sm:w-[298px] mt-4 rounded-[20px] p-[10px] border border-black bg-white">
                                <div className="flex justify-between items-center p-2 cursor-pointer transform transition duration-200 active:scale-95">
                                    <h1 className="text-lg sm:text-[20px] font-semibold">RO'YXATDAN O'TISH</h1>
                                    <MdArrowOutward size={24} />
                                </div>
                            </div>
                        </div>

                        {/* Full Payment Card */}
                        <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]">
                            <h1 className="text-xl sm:text-[24px] font-bold">BIRDAN TO'LOV QILISH</h1>
                            <div className="flex mt-4 items-center gap-4 sm:gap-10">
                                <h1 className="text-base sm:text-[18px] font-normal line-through">10 000 000</h1>
                                <div className="px-2 py-1 rounded-full bg-[#67E542] text-sm">-5%</div>
                            </div>
                            <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">9 500 000</h1>
                            <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                                <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95">
                                    <h1 className="text-lg sm:text-[20px] font-semibold">TO'LOV QILISH</h1>
                                    <MdArrowOutward size={24} />
                                </div>
                            </div>
                        </div>

                        {/* Monthly Payment Card */}
                        <div className="w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]">
                            <h1 className="text-xl sm:text-[24px] font-bold">OYLIK TO'LOV QILISH</h1>
                            <h1 className="text-2xl sm:text-[32px] mt-4 font-bold">2 000 000 сум/мес.</h1>
                            <div className="w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]">
                                <div className="bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95">
                                    <h1 className="text-lg sm:text-[20px] font-semibold">TO'LOV QILISH</h1>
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
                                    Регистрируясь, вы подтверждаете, что прочитали и согласны с{' '}
                                    <span className="text-[#ADFF00] cursor-pointer hover:underline">Политикой конфиденциальности.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Backend;