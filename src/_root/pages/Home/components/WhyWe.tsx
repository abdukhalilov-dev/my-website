import { useNavigate } from "react-router-dom";

function WhyWe() {
  const navigate = useNavigate();
  return (
    <section className="w-[90%] md:w-[85%] lg:w-[80%] m-auto">
      <div className="py-4 md:py-6 lg:py-8">
        <div 
          onClick={() => navigate("/about")} 
          className="cursor-pointer transform hover:scale-105 transition-transform duration-300"
        >
          <h1 className="font-bold text-[40px] md:text-[52px] lg:text-[64px] leading-tight md:leading-[48px] text-center mb-[30px] md:mb-[40px] lg:mb-[50px] hover:text-gray-800 transition-colors">
            NEGA BIZ ?
          </h1>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] md:gap-[40px] lg:gap-[60px]">
        {[
          {
            title: "Qays tillarda dars berasiz?",
            content: "Bizning o'quv markazimizda turli tillarda, jumladan, o'zbek, rus va xalqaro tillarida darslar mavjud. Bemalol o'zlashtirsa olsangiz boladi."
          },
          {
            title: "Kimlar uchun mo'ljallangan?",
            content: "Dasturlash sohasida yangi boshlovchilar ham, o'z malakasini oshirishni istagan mutaxassislar ham Ustudy Akademiyasida o'qishlari mumkin."
          },
          {
            title: "Darslar qanday o'tkaziladi?",
            content: "Darslar individual va guruh shaklida olib boriladi. Barcha darslar amaliyotga asoslangan va tajribali ustozlar tomonidan interaktiv usulda o'tiladi."
          },
          {
            title: "O'qituvchilar kimlar?",
            content: "Markazimizda malakali va tajribali o'qituvchilar faoliyat olib boradi."
          },
          {
            title: "Qanday qilib ro'yxatdan o'tish mumkin?",
            content: "Ro'yhatdan o'tish uchun bizga bog'lanishingiz yoki onlayn ariza qoldirishingiz mumkin"
          },
          {
            title: "Darslar qayerda o'tkaziladi?",
            content: "Bizning o'quv markazimiz manzilimizda , lekin onlayn darslarimiz ham mavjud."
          },
          {
            title: "Sertifikat berasizmi?",
            content: "Ha, kurslarni muvaffaqiyatli tamomlagan talabalarga sertifikat beramiz."
          },
          {
            title: "Darslarga yozilish uchun qanday talablar mavjud?",
            content: "Darslarga yozilish uchun maxsus talablar yo'q, asosiy talablarimizdan biri – o'qishga ishtiyoq va muntazam qatnashishdir."
          }
        ].map((item, index) => (
          <div 
            key={index}
            className="bg-[#1E1E1E] text-white rounded-xl h-auto md:h-[400px] lg:h-[450px] p-[20px] md:p-[25px] lg:p-[30px] pb-7 transform hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl"
          >
            <h3 className="text-[20px] md:text-[22px] lg:text-[24px] font-bold pb-4 md:pb-5 lg:pb-7">
              {item.title}
            </h3>
            <p className="text-[15px] md:text-[16px] lg:text-[17px] font-medium text-gray-400 hover:text-gray-300 transition-colors">
              {item.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyWe;