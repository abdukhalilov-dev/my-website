import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Course {
    id: number;
    name: string;
    price: string;
}

const Courses: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);

    useEffect(() => {
        axios.get<Course[]>('http://localhost:8000/api/courses/')
            .then(response => {
                setCourses(response.data);
            })
            .catch(error => {
                console.error("Error fetching data: ", error);
            });
    }, []);

    return (
        <div>
            <h1>Kurslar</h1>
            <ul>
                {courses.map(course => (
                    <li key={course.id}>
                        {course.name} - {course.price}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Courses;
