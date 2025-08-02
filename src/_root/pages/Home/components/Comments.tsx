import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { useState, useEffect } from "react";

function Comments() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedComments, setExpandedComments] = useState<Record<number, boolean>>({});
  const [visibleComments, setVisibleComments] = useState(2);

  const comments = [
    {
      text: "Men Riskitillayev Afruzbek. Men hozirda ustudyning frontend kursida oqiyapman. Men bu yerda otilayotgan darslar yoqyapti va do'stlarimga ustudyda o'qishni tavsiya qilaman.",
      name: "Riskitillayev Afruzbek",
      role: "Frontend Developer",
    },
    {
      text: "Men Yoldoshev Shohruh. Men hozirda frontend kursida oqiyapman. Ustudyni bitirganimdan so'ng men Uzinfocom kampaniyasiga ishga kirmoqchiman. Men ustudy oqishni hammaga maslahat beraman",
      name: "Yoldoshev Shoxruh",
      role: "Frontend Developer",
    },
    {
      text: "Men Grafik dizaynerlik kursida oqidim va 3chi oyida stajirovkaga qabul qilindim ustudyga rahmat va hozirda 10 milion oylikda ishlayapman hammmaga maslahat beraman",
      name: "Jurayev Muslimbek",
      role: "Grafik Dizayn",
    },
    {
      text: "Men Backend kursida oqidim va 5 oyida ishga kirdim rahmat kottakon",
      name: "Michael S",
      role: "Backend Developer",
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleComments(1);
      } else {
        setVisibleComments(2);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + visibleComments) % comments.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex - visibleComments + comments.length) % comments.length
    );
  };

  const toggleExpand = (index: number) => {
    setExpandedComments((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="reviews-container py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center mb-[100px] sm:mb-[150px] bg-green-100">
      <h2 className="title text-3xl sm:text-4xl md:text-[54px] font-bold text-center text-black mb-8">
        IZOHLAR
      </h2>
      
      <div className="relative w-full max-w-4xl">
        {/* Background container */}
        <div className="absolute w-full min-h-[400px] sm:min-h-[450px] bg-green-200 rounded-lg transform -skew-y-2">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=800')] bg-no-repeat bg-cover bg-center opacity-10 rounded-lg" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-300 via-transparent to-green-500 opacity-50" />
        </div>

        {/* Comments grid */}
        <div className="relative z-10 pt-[80px] sm:pt-[100px] px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {comments.slice(currentIndex, currentIndex + visibleComments).map((comment, index) => (
              <div
                key={index}
                className="transform transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-white p-6 rounded-xl shadow-xl backdrop-blur-lg bg-opacity-95 h-full flex flex-col justify-between">
                  <div>
                    <p className={`text-gray-700 text-lg ${
                      !expandedComments[index] ? "line-clamp-3" : ""
                    }`}>
                      {comment.text}
                    </p>
                    {comment.text.length > 150 && (
                      <button
                        onClick={() => toggleExpand(index)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-3 transition-colors duration-200"
                      >
                        {expandedComments[index] ? "Yashirish" : "Ko'proq"}
                      </button>
                    )}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white">
                          <User size={20} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{comment.name}</p>
                          <p className="text-sm text-gray-600">{comment.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="absolute gap-[16px] bottom-[-60px] left-0 right-0 flex justify-center space-x-4 z-20">
          <button
            onClick={prevSlide}
            className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 group"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform duration-200"  />
          </button>
          <button
            onClick={nextSlide}
            className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-100 transition duration-300 group"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Comments;
