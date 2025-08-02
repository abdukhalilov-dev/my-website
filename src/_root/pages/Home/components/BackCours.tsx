import React, { useState, useEffect, FormEvent } from 'react';
import axios from 'axios';

interface Course {
  id: number;
  name: string;
}

const CourseRegistration: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  useEffect(() => {
    axios.get<Course[]>('https://abudev1.pythonanywhere.com/api/uz/courses/?format=json')
      .then(response => {
        setCourses(response.data);
      })
      .catch(error => console.error(error));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const data = {
      name: name,
      phone: phone,
      course: selectedCourse,
    };

    try {
      const response = await axios.post('https://abudev1.pythonanywhere.com/api/register/add/', data);
      console.log('Success:', response.data);
      setSuccessMessage("Siz muvaffaqiyatli ro'yxatdan o'tdingiz!");
      setName('');
      setPhone('');
      setSelectedCourse('');
    } catch (error) {
      console.error("Ro'yxatdan o'tishda xatolik:", error);
    }
  };

  return (
    <div>
      <h2>Course Registration</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Ism:</label>
          <input 
            type="text" 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label>Telefon raqami:</label>
          <input 
            type="text" 
            value={phone} 
            onChange={e => setPhone(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label>Kursni tanlang:</label>
          <select 
            value={selectedCourse} 
            onChange={e => setSelectedCourse(e.target.value)} 
            required
          >
            <option value="">Kursni tanlang</option>
            {courses.map(course => (
              <option key={course.id} value={course.id.toString()}>{course.name}</option>
            ))}
          </select>
        </div>
        <button type="submit">Ro'yxatdan o'tish</button>
      </form>
      {successMessage && <p>{successMessage}</p>}
    </div>
  );
};

export default CourseRegistration;
