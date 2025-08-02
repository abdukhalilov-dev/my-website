import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react"; // Иконка стрелки
import { Link } from "react-router-dom";

const Location: React.FC = () => {
    const [time, setTime] = useState<number>(7199); // 01:59:59 в секундах
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(sectionRef, { triggerOnce: true, threshold: 0.3 });

    useEffect(() => {
        if (isInView) {
            const timer = setInterval(() => {
                setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isInView]);

    const formatTime = (seconds: number): string => {
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <motion.div
            ref={sectionRef}
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-between px-6 sm:px-10 py-4 rounded-lg bg-black text-white shadow-lg gap-4 text-center"
        >
            {/* ТЕКСТ */}
            <div className="text-left">
                <p className="text-lg sm:text-xl font-bold">
                    BARCHA KURSLARGA <span className="text-[#fff]">25% CHEGIRMA:</span>
                </p>
                <p className="text-lg font-semibold">200 TA JOY!</p>
            </div>

            {/* ТАЙМЕР */}
            <motion.p
                className="text-3xl sm:text-4xl font-bold"
                animate={isInView ? { scale: [1, 1.2, 1] } : {}}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            >
                {formatTime(time)}
            </motion.p>

            {/* КНОПКА */}
            <Link to="https://t.me/UstudyTestBot" target="_blank">  
            <motion.button
                className="flex items-center gap-2 px-6 py-2 border-2 border-lime-400 rounded-full text-lime-400 font-semibold hover:bg-lime-400 hover:text-black transition duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                >
                BATAFSIL <ArrowRight size={18} />
            </motion.button>
                </Link>
        </motion.div>
    );
};

export default Location;
