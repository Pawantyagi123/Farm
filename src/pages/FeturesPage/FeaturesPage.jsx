import React, { useEffect, useState } from "react";
import {
  FaChartLine,
  FaUsersCog,
  FaBoxes,
  FaMobileAlt,
  FaCloud,
  FaHeadset,
  FaFeather,
  FaNewspaper,
} from "react-icons/fa";
import { FaSackDollar } from "react-icons/fa6";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./feature.css";

const features = [
  {
    icon: (
      <FaChartLine size={30} className="text-green-600" aria-hidden="true" />
    ),
    title: "Real-time Farm Analytics",
    desc: "Track and analyze your farm's performance with AI-powered insights and predictive tools.",
  },
  {
    icon: (
      <FaUsersCog size={30} className="text-green-600" aria-hidden="true" />
    ),
    title: "Smart Workforce Management",
    desc: "Easily schedule tasks, track working hours, and reduce labor costs efficiently.",
  },
  {
    icon: <FaBoxes size={30} className="text-green-600" aria-hidden="true" />,
    title: "Inventory & Supply Control",
    desc: "Keep an eye on your farming supplies with automated alerts for low inventory.",
  },
  {
    icon: (
      <FaMobileAlt size={30} className="text-green-600" aria-hidden="true" />
    ),
    title: "Mobile Farming Dashboard",
    desc: "Access all your farm data anytime, anywhere on any device.",
  },
  {
    icon: <FaCloud size={30} className="text-green-600" aria-hidden="true" />,
    title: "Secure Cloud Storage",
    desc: "Store farming records safely with cloud backups and 99.9% uptime.",
  },
  {
    icon: <FaHeadset size={30} className="text-green-600" aria-hidden="true" />,
    title: "24/7 Farming Support",
    desc: "Get expert help whenever you need it from our dedicated support team.",
  },
  {
    icon: <FaFeather size={30} className="text-green-600" aria-hidden="true" />,
    title: "AI-Powered Farm Insights",
    desc: "Get data-driven recommendations for crops, irrigation, and harvest planning.",
  },
  {
    icon: (
      <FaNewspaper size={30} className="text-green-600" aria-hidden="true" />
    ),
    title: "Latest Agriculture News",
    desc: "Stay informed with the newest trends, tips, and agricultural market updates.",
  },
  {
    icon: (
      <FaSackDollar size={30} className="text-green-600" aria-hidden="true" />
    ),
    title: "Live Crop Prices",
    desc: "Monitor real-time crop prices and sell your produce at the right time.",
  },
];

export default function FeaturesPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const maxIndex = features.length - 1;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);



    const nextSlide = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };
 
  // Handle touch events for mobile sliding
  const handleTouchStart = (e) => {
    if (isMobile) {
      setTouchStartX(e.targetTouches[0].clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (isMobile) {
      setTouchEndX(e.targetTouches[0].clientX);
    }
  };

  const handleTouchEnd = () => {
    if (!isMobile || !touchStartX || !touchEndX) return;
    
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentIndex < maxIndex) {
      nextSlide();
    }
    if (isRightSwipe && currentIndex > 0) {
      prevSlide();
    }
  };

    useEffect(() => {
    if (!isAutoPlaying || !isMobile) return;
    const interval = setInterval(() => {
      nextSlide()
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isMobile, maxIndex]);

  return (
    <section
      id="features"
      className="bg-gradient-to-br from-green-100 via-white to-green-50 py-10 relative"
      aria-label="Farm management software features"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <header className="text-center mb-10">
          <h2 className="text-white text-lg font-medium bg-green-400 w-fit mx-auto px-4 py-2 rounded-full shadow-sm">
            Comprehensive Farm Features
          </h2>
          <p className="text-3xl md:text-5xl font-bold py-2 bg-gradient-to-r from-green-600 to-black text-transparent bg-clip-text mt-4">
            Everything Your Farm Needs, All in One Place
          </p>
          <p className="text-lg md:text-xl mt-4 w-[100%] md:w-[70%] mx-auto text-center text-green-700">
            From real-time analytics to workforce management, Cropaze equips
            modern farmers with advanced tools for higher productivity and
            profitability.
          </p>
        </header>

        {/* Mobile: Slider */}
        {isMobile ? (
          <div className="relative overflow-hidden py-3">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {features.map((feature, index) => (
                <article
                  key={index}
                  className="flex-shrink-0 w-full px-2"
                  style={{ flex: "0 0 100%" }}
                >
                  <div className="relative group rounded-sm rounded-tl-3xl rounded-br-3xl p-6 flex flex-col gap-4 shadow-lg shadow-green-200 overflow-hidden bg-white">
                    {/* Hover Background */}
                    <div className="absolute top-0 right-0 w-0 h-0 rounded-bl-md bg-green-400 opacity-90 transition-all duration-1000 ease-in-out group-hover:w-full group-hover:h-full"></div>

                    {/* Card Content */}
                    <div className="relative z-10 flex flex-col gap-4">
                      <div className="w-14 h-14 flex items-center justify-center bg-green-100 rounded-xl shadow-sm group-hover:scale-110 transform transition duration-300">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-green-800 group-hover:text-white transition">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 group-hover:text-white transition">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center items-center mt-4 gap-2">
              {features.map((_, i) => (
                <span
                  key={i}
                  className={`rounded-full transition-all duration-300 ease-in-out cursor-pointer ${
                    i === currentIndex
                      ? "bg-green-600 w-3 h-3 scale-110 shadow-md shadow-green-300"
                      : "bg-gray-300 w-2 h-2 hover:bg-gray-400"
                  }`}
                  onClick={() => setCurrentIndex(i)}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <article
                key={index}
                className="md:feature-animation relative group rounded-sm rounded-tl-3xl rounded-br-3xl p-6 flex flex-col gap-4 shadow-lg shadow-green-200 overflow-hidden bg-white"
              >
                <div className="absolute top-0 right-0 w-0 h-0 rounded-bl-md bg-green-400 opacity-90 transition-all duration-1000 ease-in-out group-hover:w-full group-hover:h-full"></div>

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="w-14 h-14 flex items-center justify-center bg-green-100 rounded-xl shadow-sm group-hover:scale-110 transform transition duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-green-800 group-hover:text-white transition">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-white transition">
                    {feature.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
