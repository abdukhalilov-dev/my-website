import React, { useState } from 'react';
import { MdArrowOutward } from "react-icons/md";
import { ChevronDown, ChevronUp } from 'lucide-react';



const MotionDesign = () => {
    const [phone, setPhone] = useState('+998');
    const [isOpen, setIsOpen] = useState(false);
    // window.scrollTo(0, 0);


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
        // <div>
        //     <div className='w-full flex justify-center'>
        //         <div className='w-full max-w-[1200px]  flex justify-center flex-col items-center'>
        //             <h1 className='text-[128px] font-[700]'>FRON-END</h1>
        //             <div className='w-full max-w-[1000px]'>
        //                 <h2 className='text-[15px] font-[400] text-center'>Front-End – bu veb-sayt yoki ilovaning foydalanuvchilar ko‘radigan va ishlatadigan qismi. Oddiy qilib aytganda, bu veb-sahifaning dizayni, tugmalar, rasm va interaktiv elementlarni yaratish jarayonidir.
        //                 🛠 Asosiy texnologiyalar:.</h2>
        //             </div>
        //             <button className='cursor-pointer text-[32px] mt-10 font-[700] w-[298px] h-[48px] rounded-[10px]  bg-[#ADFF00] '>
        //                 Ro'yxatdan o'tish
        //             </button>
        //         </div>
        //     </div>
        //     <div className='border-b-[1px] border-t-[1px] border-[#adff00] bg-white h-[167px] w-full flex items-center justify-center gap-[92px] mt-[100px]'>
        //         <div
        //             className=" w-[120px] h-[120px] bg-[url('/assets/images/Vscode.jpeg')] bg-cover bg-no-repeat bg-center ">
        //         </div>
        //         <div
        //             className=" w-[120px] h-[120px] bg-[url('/assets/images/Figma.png')] bg-cover bg-no-repeat bg-center ">
        //         </div>
        //         <div
        //             className=" w-[100px] h-[100px] bg-[url('/assets/images/bitbucket.svg')] bg-cover bg-no-repeat bg-center ">
        //         </div>
        //         <div
        //             className=" w-[120px] h-[120px] bg-[url('/assets/images/WebStorm.jpeg')] bg-cover bg-no-repeat bg-center ">
        //         </div>
        //         <div
        //             className=" w-[120px] h-[120px] bg-[url('/assets/images/GitHub.png')] bg-cover bg-no-repeat bg-center ">
        //         </div>
        //     </div>

        //    <div className='w-full mb-[100px] flex justify-center'>
        //                   <div className='w-full max-w-[1200px] mt-[100px] flex justify-center flex-col items-center'>
        //                       <h1 className='text-[128px] font-[700]'>Kurs Narxi</h1>

        //                       <div className='w-[910px] h-[320px] bg-[#ADFF00] rounded-[20px] p-[20px]'>
        //                           <h1 className='font-bold text-[64px] leading-[81.6px]'>BO’LIB TO’LASH </h1>
        //                           <div className='flex mt-2 justify-start items-center gap-10'>
        //                               <h1 className='font-bold text-4xl leading-[45.9px]'>oqing keyin tolang</h1>
        //                           </div>
        //                           <h1 className='text-[32px] mt-2 font-[700] text-[#f22]'>60$ dan</h1>
        //                           <div className='w-[298px] mt-2 h-[74px] rounded-[20px] p-[10px] border-[1px] border-black flex justify-center items-center bg-white'>
        //                               <div className='w-[274px] h-[80px] text-[#1F2E47] rounded-[20px]  flex justify-between items-center p-2 cursor-pointer 
        //                           transform transition duration-200  active:scale-95'>
        //                                   <h1 className='text-[20px] text-center font-[600]'>ROYXATDAN OTISH</h1>
        //                                   <MdArrowOutward size={'30px'} />
        //                               </div>
        //                           </div>
        //                       </div>

        //                       <div className='w-[910px] h-[320px] border-[3px] border-[#67E542] mt-10 rounded-[20px] p-[20px]'>
        //                           <h1 className='text-[24px] font-[700]'>BIRDAN TOLOV QILISH</h1>
        //                           <div className='flex mt-2 justify-start items-center gap-10'>
        //                               <h1 className='text-[18px] font-[400] line-through'>10 000 000</h1>
        //                               <div className='w-[47px] flex justify-center items-center h-[22px] rounded-[100px] bg-[#67E542]'>-5%</div>
        //                           </div>
        //                           <h1 className='text-[32px] mt-2 font-[700]'>9 500 000</h1>
        //                           <div className='w-[298px] mt-2 h-[100px] rounded-[20px] p-[10px]  flex justify-center items-center'>
        //                               <div className='w-[298px] mt-5 h-[100px] rounded-[20px] p-[10px] flex justify-center items-center bg-[#ADFF0038] border-[1px] border-[#ADFF00]'>
        //                                   <div className='w-[274px] h-[80px] text-[#1F2E47] rounded-[20px] bg-[#ADFF00] flex justify-between items-center p-2 cursor-pointer 
        //                           transform transition duration-200  active:scale-95'>
        //                                       <h1 className='text-[20px] text-center font-[600] pl-5'>TOLOV QILISH</h1>
        //                                       <MdArrowOutward size={'30px'} />
        //                                   </div>
        //                               </div>
        //                           </div>
        //                       </div>




        //                       <div className='w-[910px] h-[320px] bg-white border-[3px] border-[#67E542] mt-10 rounded-[20px] p-[20px]'>
        //                           <h1 className='text-[24px] font-[700]'>OYLIK TOLOV QILISH</h1>
        //                           <h1 className='text-[32px] mt-5 font-[700]'>2 000 000 сум/мес.</h1>
        //                           <div className='w-[298px] mt-5 h-[100px] rounded-[20px] p-[10px] flex justify-center items-center bg-[#ADFF0038] border-[1px] border-[#ADFF00]'>
        //                               <div className='w-[274px] h-[80px] text-[#1F2E47] rounded-[20px] bg-[#ADFF00] flex justify-between items-center p-2 cursor-pointer 
        //                           transform transition duration-200  active:scale-95'>
        //                                   <h1 className='text-[20px] text-center font-[600] pl-5'>TOLOV QILISH</h1>
        //                                   <MdArrowOutward size={'30px'} />
        //                               </div>
        //                           </div>
        //                       </div>

        //                       <div className='w-[910px] h-[320px] bg-[#282828] mt-10 rounded-[20px] p-[35px]'>
        //                           <h1 className='text-[36px] font-[700] text-white'>Записаться на экскурсию</h1>
        //                           <div className='flex flex-col gap-2 mt-5'>
        //                               <input
        //                                   placeholder='Ф.И.О'
        //                                   type='text'
        //                                   className='w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white'
        //                               />
        //                               <input
        //                                   placeholder="(XX) XXX XX XX"
        //                                   type="tel"
        //                                   value={phone}
        //                                   onChange={handlePhoneChange}
        //                                   className="w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white placeholder-gray-400"
        //                               />

        //                               <button className='cursor-pointer w-[122px] h-[40px] rounded-[5px] bg-[#ADFF00] text-white text-[16px] font-[400] '>Отправить</button>
        //                               <h1 className='text-[13px] font-[600] text-white mt-5  '>Регистрируясь, вы подтверждаете, что прочитали и согласны с <span className='text-[#ADFF00]'>Политикой конфиденциальности.</span></h1>
        //                           </div>
        //                       </div>
        //                   </div>
        //               </div>
        // </div>
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className='w-full flex justify-center px-4 sm:px-6 lg:px-8'>
                <div className='w-full max-w-[1200px] flex justify-center flex-col items-center py-12 sm:py-16'>
                    <h1 className='text-4xl sm:text-6xl lg:text-[128px] font-bold text-center leading-tight'>MONTION-DIZAYN</h1>
                    <div className='w-full max-w-[1000px] mt-6'>
                        <h2 className='text-sm sm:text-base lg:text-[15px] font-normal text-center'>
                            3D Modellashtirish (3D Modeling) Nima?3D modeling – bu maxsus dasturlar yordamida uch o‘lchamli (3D) obyektlar yaratish jarayonidir. Ushbu obyektlar o‘yinlar, animatsiyalar, filmlar, sanoat dizayni va arxitektura uchun ishlatiladi.
                            🎨 Asosiy 3D modeling yo‘nalishlari:
                        </h2>
                    </div>
                    <button className='cursor-pointer text-xl sm:text-2xl lg:text-[32px] mt-8 sm:mt-10 font-bold w-full sm:w-[298px] h-12 sm:h-[48px] rounded-[10px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors'>
                        Ro'yxatdan o'tish
                    </button>
                </div>
            </div>

            {/* Tools Section */}
            <div className='border-y border-[#adff00] bg-white py-8 w-full mt-12 sm:mt-[100px]'>
                <div className='flex flex-wrap justify-center gap-6 sm:gap-[92px] px-4'>
                    {[ '/assets/images/PS.png', '/assets/images/ai.jpg',
                        '/assets/images/ae.webp', '/assets/images/arn.webp'].map((image, index) => (
                            <div
                                key={index}
                                className="w-[80px] h-[80px] sm:w-[120px] sm:h-[120px] bg-cover bg-no-repeat bg-center rounded-lg"
                                style={{ backgroundImage: `url(${image})` }}
                            />
                        ))}
                </div>
            </div>

            {/* kop soraladigan savollar */}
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
            <div className='w-full flex justify-center px-4 sm:px-6 lg:px-8'>
                <div className='w-full max-w-[1200px] py-12 sm:py-[100px] flex justify-center flex-col items-center'>
                    <h1 className='text-4xl sm:text-6xl lg:text-[128px] font-bold text-center mb-8 sm:mb-12'>Kurs Narxi</h1>

                    {/* Installment Card */}
                    <div className='w-full max-w-[910px] bg-[#ADFF00] rounded-[20px] p-6 sm:p-[20px]'>
                        <h1 className='text-3xl sm:text-4xl lg:text-[64px] font-bold leading-tight'>BO'LIB TO'LASH</h1>
                        <div className='flex mt-4 items-center gap-4 sm:gap-10'>
                            <h1 className='font-bold text-2xl sm:text-4xl'>oqing keyin tolang</h1>
                        </div>
                        <h1 className='text-xl sm:text-[32px] mt-4 font-bold text-[#f22]'>60$ dan</h1>
                        <div className='w-full sm:w-[298px] mt-4 rounded-[20px] p-[10px] border border-black bg-white'>
                            <div className='flex justify-between items-center p-2 cursor-pointer transform transition duration-200 active:scale-95'>
                                <h1 className='text-lg sm:text-[20px] font-semibold'>ROYXATDAN OTISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Full Payment Card */}
                    <div className='w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]'>
                        <h1 className='text-xl sm:text-[24px] font-bold'>BIRDAN TOLOV QILISH</h1>
                        <div className='flex mt-4 items-center gap-4 sm:gap-10'>
                            <h1 className='text-base sm:text-[18px] font-normal line-through'>10 000 000</h1>
                            <div className='px-2 py-1 rounded-full bg-[#67E542] text-sm'>-5%</div>
                        </div>
                        <h1 className='text-2xl sm:text-[32px] mt-4 font-bold'>9 500 000</h1>
                        <div className='w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]'>
                            <div className='bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95'>
                                <h1 className='text-lg sm:text-[20px] font-semibold'>TOLOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Monthly Payment Card */}
                    <div className='w-full max-w-[910px] border-[3px] border-[#67E542] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[20px]'>
                        <h1 className='text-xl sm:text-[24px] font-bold'>OYLIK TOLOV QILISH</h1>
                        <h1 className='text-2xl sm:text-[32px] mt-4 font-bold'>2 000 000 сум/мес.</h1>
                        <div className='w-full sm:w-[298px] mt-6 rounded-[20px] p-[10px] bg-[#ADFF0038] border border-[#ADFF00]'>
                            <div className='bg-[#ADFF00] rounded-[20px] flex justify-between items-center p-4 cursor-pointer transform transition duration-200 active:scale-95'>
                                <h1 className='text-lg sm:text-[20px] font-semibold'>TOLOV QILISH</h1>
                                <MdArrowOutward size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className='w-full max-w-[910px] bg-[#282828] mt-8 sm:mt-10 rounded-[20px] p-6 sm:p-[35px]'>
                        <h1 className='text-2xl sm:text-[36px] font-bold text-white'>Записаться на экскурсию</h1>
                        <div className='flex flex-col gap-4 mt-6'>
                            <input
                                placeholder='Ф.И.О'
                                type='text'
                                className='w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded'
                            />
                            <input
                                placeholder="(XX) XXX XX XX"
                                type="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                                className="w-full sm:w-[400px] h-[40px] p-2 bg-[#2E2E2E] outline-none text-white rounded placeholder-gray-400"
                            />
                            <button className='cursor-pointer w-[122px] h-[40px] rounded-[5px] bg-[#ADFF00] hover:bg-[#9CE600] transition-colors text-black text-base font-normal'>
                                Отправить
                            </button>
                            <p className='text-xs sm:text-[13px] font-semibold text-white mt-4'>
                                Регистрируясь, вы подтверждаете, что прочитали и согласны с <span className='text-[#ADFF00] cursor-pointer hover:underline'>Политикой конфиденциальности.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MotionDesign
