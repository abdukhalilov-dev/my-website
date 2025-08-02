import React, { useState, useEffect, FormEvent } from "react";
import axios from "axios";
import "react-phone-input-2/lib/style.css";

interface Course {
  id: number;
  name: string;
}

const RegistrationForm: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("+998");
  const [selectedCourse, setSelectedCourse] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  useEffect(() => {
    axios
      .get<Course[]>("https://abudev1.pythonanywhere.com/api/uz/courses/?format=json")
      .then((response) => setCourses(response.data))
      .catch((error) => console.error(error));
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (!value.startsWith("998")) {
      value = "998";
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const data = { name, phone, course: selectedCourse };

    try {
      await axios.post("https://abudev1.pythonanywhere.com/api/register/add/", data);
      setSuccessMessage("Siz muvaffaqiyatli ro'yxatdan o'tdingiz!");
      setName("");
      setPhone("+998");
      setSelectedCourse("");
    } catch (error) {
      console.error("Ro'yxatdan o'tishda xatolik:", error);
    }
  };

  return (
    <div  className="w-full max-w-[910px] mx-auto bg-[#282828] mt-10 rounded-[20px] p-6 sm:p-8 md:p-[35px]">
    <h1 className="text-[28px] sm:text-[32px] md:text-[36px] font-[700] text-white">
      Записаться на экскурсию
    </h1>
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-5">
      <input
        placeholder="Ф.И.О"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full sm:w-[400px] h-[45px] p-3 bg-[#2E2E2E] outline-none text-white placeholder-gray-400 rounded-md"
        required
      />
      <input
        placeholder="(XX) XXX XX XX"
        type="tel"
        value={phone}
        onChange={handlePhoneChange}
        className="w-full sm:w-[400px] h-[45px] p-3 bg-[#2E2E2E] outline-none text-white placeholder-gray-400 rounded-md"
        required
      />
      <select
        value={selectedCourse}
        onChange={(e) => setSelectedCourse(e.target.value)}
        className="w-full sm:w-[400px] h-[45px] p-3 bg-[#2E2E2E] outline-none text-white rounded-md"
        required
      >
        <option value="">Курсни танланг</option>
        {courses.map((course) => (
          <option key={course.id} value={course.id.toString()}>
            {course.name}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="cursor-pointer w-full sm:w-[150px] h-[45px] rounded-md bg-[#ADFF00] text-black text-[16px] font-[500] mt-2"
      >
        Отправить
      </button>
      {successMessage && <p className="text-white mt-3">{successMessage}</p>}
      <p className="text-[13px] font-[600] text-white mt-5">
        Регистрируясь, вы подтверждаете, что прочитали и согласны с
        <span className="text-[#ADFF00] cursor-pointer"> Политикой конфиденциальности.</span>
      </p>
    </form>
  </div>
  
  );
};

export default RegistrationForm;
