import React from 'react';

const Locate: React.FC = () => {
    return (
        <div className='container mx-auto px-4 mt-[60px] md:mt-[90px] lg:mt-[122px]'>
            {/* Header Section */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 pb-6 md:pb-[45px]">
                <img src="/public/assets/images/LocateGoogle.png" alt="" />
                <h1 className="font-bold text-4xl md:text-5xl lg:text-[64px] leading-tight text-center md:text-left">
                    Manzilimiz
                </h1>
            </div>

            {/* Address Link */}
            <a 
                href="https://www.google.com/maps/place/Raqamli+texnologiyalar+vazirligi/@41.3420075,69.337479,327m/data=!3m1!1e3!4m6!3m5!1s0x38aef5a58c63cbfd:0xcb882f0ad7acf773!8m2!3d41.3422894!4d69.3368565!16s%2Fg%2F11vhc__mdv?entry=ttu&g_ep=EgoyMDI1MDIxMS4wIKXMDSoJLDEwMjExNDUzSAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer" 
                className="block text-xl md:text-2xl lg:text-4xl font-semibold leading-snug tracking-tight text-black transition-colors duration-200 underline decoration-solid  mb-6 md:mb-[45px]"
            >
                Toshkent shahar, Mirzo Ulugʻbek tumani, Muminov koʻchasi, 4A
            </a>

            {/* Map Container */}
            <div className="relative w-full h-[300px] md:h-[450px] lg:h-[624px] rounded-xl overflow-hidden shadow-lg">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d846.4961458771581!2d69.33747900854114!3d41.34200751889991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38aef5a58c63cbfd%3A0xcb882f0ad7acf773!2sRaqamli%20texnologiyalar%20vazirligi!5e1!3m2!1sru!2s!4v1739473818904!5m2!1sru!2s"
                    className="absolute inset-0 w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
};

export default Locate;