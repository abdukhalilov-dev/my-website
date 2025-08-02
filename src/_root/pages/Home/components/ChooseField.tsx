import React from 'react';
import CustomButton from './CustomBtn';
import { ArrowUpRight } from 'lucide-react';
import { t } from 'i18next';

const ChooseField: React.FC = () => {
  return (
    <div className="mx-auto my-20 bg-[#1E1E1E] rounded-2xl w-[1246px] h-[361px] p-8 flex flex-col gap-6 relative">
      {/* Заголовок и текст */}
      <div className="flex flex-col gap-4">
        <h3 className="text-white text-4xl font-semibold leading-[1.2] max-w-[719px]">
        {t("Choose_field-taxt")}
        </h3>
        <p className="text-white text-base leading-[1.2] max-w-[623px]">
          Agar o‘zingizga mos sohani topishda qiynalayotgan bo‘lsangiz, biz sizga yo‘l ko‘rsatishga tayyormiz! Quyidagi tugma orqali ro‘yxatdan o‘tib, sizga mos keladigan yo‘nalishni aniqlashda yordam olishingiz mumkin.
        </p>
        {/* Кнопка */}
        <div className="relative w-[340px] h-[70px] hover:rounded-[15px] hover:bg-[#ADFF0038] hover:border-[1px] hover:border-[#ADFF00] flex items-center justify-center cursor-pointer">
      <div className="absolute w-[320px] h-[47px] rounded-[15px] bg-[#ADFF00] flex items-center justify-center">
       <button className="text-[#000]  flex items-center gap-5">

         
          <p className=' font-bold text-2xl leading-[38.4px] tracking-[0%] text-center'>
          {t("sign_up")}
          </p> <ArrowUpRight className="w-5 h-5 text-[#000]" />
       </button>
       
      </div>
    </div>
      </div>
      {/* Элементы с вопросительными знаками */}
      <div className="absolute top-0 right-[-650px] flex gap-4 items-center justify-center inset-0 pointer-events-none">
        <div className="text-white text-[201px] font-semibold rotate-[-27deg]">?</div>
        <div className="text-white text-[452px] font-semibold">?</div>
        <div className="text-white text-[150px] font-semibold rotate-[37deg]">?</div>
      </div>
    </div>
  );
};

export default ChooseField;
