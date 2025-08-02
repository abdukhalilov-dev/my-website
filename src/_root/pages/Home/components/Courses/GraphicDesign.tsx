import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ArrowLeft, Heart } from 'lucide-react';

type CourseData = {
  id: number;
  name: string;
  description: string;
  duration: number;
  price: string;
  full_price: string;
  pay_later: string;
  after_course: string;
  discount: number;
  discount_place: number;
};

const GraphicDesign: React.FC = () => {
  const [phone, setPhone] = useState('+998');
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchCourseData();
  }, []);

  const fetchCourseData = async () => {
    try {
      const response = await axios.get<CourseData[]>('https://abudev1.pythonanywhere.com/api/en/courses/');
      if (response.data.length > 0) {
        setCourseData(response.data[0]);
      } else {
        setError("Course data not found.");
      }
    } catch (error) {
      setError("Error loading course data.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (!value.startsWith('998')) {
      value = '998';
    }
    if (value.length > 12) {
      value = value.slice(0, 12);
    }

    let formattedPhone = `+${value.slice(0, 3)}`;
    if (value.length > 3) formattedPhone += ` (${value.slice(3, 5)})`;
    if (value.length > 5) formattedPhone += ` ${value.slice(5, 8)}`;
    if (value.length > 8) formattedPhone += `-${value.slice(8, 10)}`;
    if (value.length > 10) formattedPhone += `-${value.slice(10, 12)}`;

    setPhone(formattedPhone);
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-[#ADFF00] bg-[#ADFF0038] hover:bg-[#ADFF0060] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            className="flex items-center justify-center w-8 h-8 rounded-full border border-[#ADFF00] bg-[#ADFF0038] hover:bg-[#ADFF0060] transition-colors"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            GRAFIK-DIZAYN
          </h1>
          
          <p className="mt-6 text-base text-gray-600 max-w-2xl mx-auto">
            Grafik dizayn kursimizda siz eng so'nggi dasturlar va zamonaviy texnologiyalardan foydalangan holda professional darajada dizayn yaratishni o'rganasiz.
          </p>

          <button className="mt-6 bg-[#ADFF00] hover:bg-[#9CE600] text-black font-bold py-2 px-6 rounded-lg text-base transition-colors">
            Ro'yxatdan o'tish
          </button>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold text-center mb-6">O'quvchilarimiz qilgan ishlar</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
            {[...Array(18)].map((_, i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={`https://source.unsplash.com/random/200x200?graphic-design&${i}`}
                  alt={`Student work ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-xl font-bold mb-6">PROGRAMMALAR</h2>
          <div className="flex justify-center gap-4">
            {['Lr', 'Ps', 'Ai', 'Fg', 'Ae'].map((program) => (
              <div key={program} className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center text-sm font-semibold">
                {program}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Kurs Narxi</h2>
          <div className="max-w-xl mx-auto space-y-4">
            <div className="bg-[#ADFF0038] p-4 rounded-lg">
              <h3 className="text-lg font-bold">BO'LIB TO'LASH</h3>
              <p className="text-base mt-1">oyiga 1 250 000</p>
              <button className="mt-2 bg-[#ADFF00] hover:bg-[#9CE600] text-black font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                RO'YXATDAN O'TISH
              </button>
            </div>

            <div className="border border-gray-200 p-4 rounded-lg">
              <h3 className="text-lg font-bold">BIRDANIGA TO'LASH</h3>
              <p className="text-base mt-1">3 500 000</p>
              <button className="mt-2 border border-[#ADFF00] hover:bg-[#ADFF0038] text-black font-bold py-2 px-4 rounded-lg text-sm transition-colors">
                TO'LOV QILISH
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-sm mx-auto mb-12 p-4 bg-gray-900 rounded-lg">
          <h3 className="text-lg font-bold text-white mb-3">Записаться на экскурсию</h3>
          <input
            type="tel"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="+998 (__) ___-__-__"
            className="w-full px-3 py-2 rounded-lg bg-white text-black mb-3 text-sm"
          />
          <button className="w-full bg-[#ADFF00] hover:bg-[#9CE600] text-black font-bold py-2 rounded-lg text-sm transition-colors">
            Отправить
          </button>
        </div>
      </div>
    </div>
  );
};

export default GraphicDesign;