import React, { useState } from "react";
import { Outlet, Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link as ScrollLink } from "react-scroll";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { t } from "i18next";
import { cn } from "@/lib/utils";

const RootLayout: React.FC = () => {
  const { i18n } = useTranslation();

  // Обработчик смены языка
  const handleChangeLanguage = (language: string): void => {
    i18n.changeLanguage(language);
  };

  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-[1512px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <img src="/public/assets/images/logo 1.png" alt="Logo" className="h-10 w-auto" />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "font-bold text-black border-b-2 border-black" : "hover:text-gray-500"
              }
            >
              Biz haqimizda
            </NavLink>
            <ScrollLink
              to="Connect"
              smooth={true}
              duration={500}
              spy={true}
              offset={-80} // Подстрой под твой header
              className="hover:text-gray-500 cursor-pointer"
            >
              Bog'lanish
            </ScrollLink>

            <ScrollLink smooth={true} duration={500} to="comments">
              Izohlar
            </ScrollLink>

            <ScrollLink smooth={true} duration={500} to="Connect">
              Bizning jamoa
            </ScrollLink>

            <div className="w-[80px]">
              <Select
                onValueChange={handleChangeLanguage}
                defaultValue={i18n.language}
              >
                <SelectTrigger className="w-full h-[42px] flex items-center justify-between px-4 rounded-lg bg-gray-100">
                  <SelectValue placeholder={i18n.language.toUpperCase()} />
                </SelectTrigger>
                <SelectContent className="bg-white shadow-lg rounded-lg">
                  <SelectItem value="uz">UZB</SelectItem>
                  <SelectItem value="ru">RUS</SelectItem>
                  <SelectItem value="en">ENG</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <button className="w-[147px] h-[44px] bg-[#ADFF00] text-black font-semibold rounded-lg">
              Kurslar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              className="flex flex-col justify-between w-8 h-6"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              <span
                className={`block w-full h-[3px] bg-black rounded transition-transform duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              ></span>
              <span
                className={`block w-full h-[3px] bg-black rounded transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`}
              ></span>
              <span
                className={`block w-full h-[3px] bg-black rounded transition-transform duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              ></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg py-4">
            <div className="flex flex-col items-center gap-4">
              <NavLink
                to="/about"
                className="text-black text-lg"
                onClick={() => setIsOpen(false)}
              >
                BIZ HAQIMIZDA
              </NavLink>
              <NavLink
                to="/contact"
                className="text-black text-lg"
                onClick={() => setIsOpen(false)}
              >
                KONTAKT
              </NavLink>
              <NavLink
                to="/courses"
                className="text-black text-lg"
                onClick={() => setIsOpen(false)}
              >
                KURSLAR
              </NavLink>
              <button
                className="w-[147px] h-[44px] bg-[#ADFF00] text-black font-semibold rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                Kurslar
              </button>
              <div className="w-[80px]">
                <Select
                  onValueChange={(value) => {
                    handleChangeLanguage(value);
                    setIsOpen(false);
                  }}
                  defaultValue={i18n.language}
                >
                  <SelectTrigger className="w-[85px] flex h-[42px] px-4 bg-gray-100 rounded-lg">
                    <SelectValue placeholder={i18n.language.toUpperCase()} />
                  </SelectTrigger>
                  <SelectContent className="bg-white shadow-lg rounded-lg">
                    <SelectItem value="uz">UZB</SelectItem>
                    <SelectItem value="ru">RUS</SelectItem>
                    <SelectItem value="en">ENG</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="max-w-[1512px] mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div>
          <Outlet />
        </div>
      </div>


      {/* Футер */}
      <footer className="bg-black mt-8 text-white z-50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Страницы</h2>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Главная</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">О нас</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Ивенты</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Курсы</h2>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Frontend</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Backend</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Graphic Design</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Motion Design</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Кибербезопасность</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Контакты</h2>
              <ul className="space-y-2">
                <li><a href="#" className="text-green-500 hover:text-green-400 transition-colors">Telegram</a></li>
                <li><a href="#" className="text-green-500 hover:text-green-400 transition-colors">Instagram</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Язык</h2>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Русский</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">O'zbekcha</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default RootLayout;
