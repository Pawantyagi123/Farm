// import React, { useEffect, useState, useRef } from "react";
// import {
//   FaBullseye,
//   FaChartLine,
//   FaFileAlt,
//   FaBrain,
//   FaGlobe,
//   FaClock,
// } from "react-icons/fa";

// const benefits = [
//   {
//     icon: <FaBullseye className="w-7 h-7 text-white" />,
//     title: "Better Crop Planning",
//     desc: "Data-driven insights help you plan optimal planting schedules and crop rotations for maximum yield.",
//     stat: "25% increase in yield planning accuracy",
//   },
//   {
//     icon: <FaChartLine className="w-7 h-7 text-white" />,
//     title: "Improved Efficiency",
//     desc: "Streamlined workflows and automated processes reduce manual work and boost productivity.",
//     stat: "40% reduction in administrative time",
//   },
//   {
//     icon: <FaFileAlt className="w-7 h-7 text-white" />,
//     title: "Reduced Paperwork",
//     desc: "Go completely digital with automated record-keeping and compliance reporting.",
//     stat: "95% less paper-based documentation",
//   },
//   {
//     icon: <FaBrain className="w-7 h-7 text-white" />,
//     title: "Smart Decision-Making",
//     desc: "AI-powered insights and real-time data help you make informed decisions quickly.",
//     stat: "60% faster decision-making process",
//   },
//   {
//     icon: <FaGlobe className="w-7 h-7 text-white" />,
//     title: "Anywhere Access",
//     desc: "Monitor and manage your farm operations from anywhere with cloud-based access.",
//     stat: "24/7 farm monitoring capability",
//   },
//   {
//     icon: <FaClock className="w-7 h-7 text-white" />,
//     title: "Time Savings",
//     desc: "Automated processes and integrated systems save hours of manual work every day.",
//     stat: "8+ hours saved per week",
//   },
// ];

// const stats = [
//   { value: "$12,000", label: "Average annual savings" },
//   { value: "3.2x", label: "ROI in first year" },
//   { value: "6 months", label: "Average payback period" },
//   { value: "98%", label: "Customer satisfaction" },
// ];

// export default function BenefitsPage() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
//   const [touchStartX, setTouchStartX] = useState(0);
//   const [touchEndX, setTouchEndX] = useState(0);
//   const [isVisible, setIsVisible] = useState({});
//   const cardRefs = useRef([]);

//   const maxIndex = benefits.length - 1;

//   useEffect(() => {
//     const checkMobile = () => setIsMobile(window.innerWidth < 768);
//     checkMobile();
//     window.addEventListener("resize", checkMobile);
//     return () => window.removeEventListener("resize", checkMobile);
//   }, []);

//   // Intersection Observer for scroll animations
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = entry.target.dataset.index;
//             setIsVisible(prev => ({ ...prev, [index]: true }));
//           }
//         });
//       },
//       { threshold: 0.5, rootMargin: '0px 0px -5% 0px' }
//     );

//     cardRefs.current.forEach((ref) => {
//       if (ref) observer.observe(ref);
//     });

//     return () => observer.disconnect();
//   }, []);

//   const nextSlide = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
//   const prevSlide = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

//   const handleTouchStart = (e) => {
//     if (isMobile) setTouchStartX(e.targetTouches[0].clientX);
//   };
//   const handleTouchMove = (e) => {
//     if (isMobile) setTouchEndX(e.targetTouches[0].clientX);
//   };
//   const handleTouchEnd = () => {
//     if (!isMobile || !touchStartX || !touchEndX) return;
//     const distance = touchStartX - touchEndX;
//     if (distance > 50) nextSlide();
//     if (distance < -50) prevSlide();
//   };

//   useEffect(() => {
//     if (!isAutoPlaying || !isMobile) return;
//     const interval = setInterval(nextSlide, 3000);
//     return () => clearInterval(interval);
//   }, [isAutoPlaying, isMobile]);

//   return (
//     <section className="relative pt-6 pb-20 bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100  overflow-hidden" id="benefits">
      
//             {/* Clean background without clouds */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Minimal background effects */}
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

//         {/* Heading with icons */}
//         <div className="text-center mb-16">
//           {/* Icon above heading */}
//           {/* <div className="flex justify-center mb-8">
//             <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-lime-500 rounded-3xl flex items-center justify-center shadow-lg transform hover:scale-110 hover:rotate-6 transition-all duration-300">
//               <FaChartLine className="w-12 h-12 text-white" />
//             </div>
//           </div> */}
          
//           <h2 className="text-white text-lg font-medium bg-green-500 backdrop-blur-sm w-fit mx-auto px-4 py-2 rounded-full shadow-sm transform hover:scale-105 transition-all duration-300">
//             Proven Benefits
//           </h2>
//           <p className="text-4xl md:text-5xl font-extrabold mt-6 text-gray animate-fade-in-up">
//             Real Results, Real Impact
//           </p>
//           <p className="text-lg text-gray/90 max-w-2xl mx-auto mt-4 opacity-0 animate-fade-in-delayed">
//             Thousands of farmers have transformed their workflow using Cropaze.
//           </p>
//         </div>

//         {/* Mobile Slider with enhanced animations */}
//         {isMobile ? (
//           <div className="relative overflow-hidden py-3">
//             <div
//               className="flex transition-transform duration-700 ease-out"
//               style={{ transform: `translateX(-${currentIndex * 100}%)` }}
//               onMouseEnter={() => setIsAutoPlaying(false)}
//               onMouseLeave={() => setIsAutoPlaying(true)}
//               onTouchStart={handleTouchStart}
//               onTouchMove={handleTouchMove}
//               onTouchEnd={handleTouchEnd}
//             >
//               {benefits.map((item, idx) => (
//                 <article
//                   key={idx}
//                   className="flex-shrink-0 w-full px-2"
//                   style={{ flex: "0 0 100%" }}
//                 >
//                   <div className="relative bg-white/60 backdrop-blur-lg border border-green-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-3 hover:scale-102 transition-all duration-500 group">
//                     <div className="absolute -top-5 left-5 bg-gradient-to-br from-green-400 to-lime-500 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
//                       {item.icon}
//                     </div>
//                     <h3 className="text-xl font-semibold text-green-700 mt-10 group-hover:text-black transition-colors duration-300">{item.title}</h3>
//                     <p className="text-black mt-2 group-hover:text-gray-900 transition-colors duration-300">{item.desc}</p>
//                     <span className="mt-4 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium group-hover:bg-green-200 group-hover:scale-105 transition-all duration-300">
//                       ↗ {item.stat}
//                     </span>
//                   </div>
//                 </article>
//               ))}
//             </div>
//             {/* Enhanced pagination dots */}
//             <div className="flex justify-center items-center mt-4 gap-2">
//               {benefits.map((_, i) => (
//                 <span
//                   key={i}
//                   className={`rounded-full transition-all duration-500 ease-out cursor-pointer transform hover:scale-125 ${
//                     i === currentIndex
//                       ? "bg-green-600 w-8 h-3 scale-110 shadow-lg shadow-green-300"
//                       : "bg-gray-300 w-3 h-3 hover:bg-green-400"
//                   }`}
//                   onClick={() => setCurrentIndex(i)}
//                 />
//               ))}
//             </div>
//           </div>
//         ) : (
//           /* Desktop Grid with staggered animations */
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
//             {benefits.map((item, idx) => (
//               <div
//                 key={idx}
//                 ref={(el) => (cardRefs.current[idx] = el)}
//                 data-index={idx}
//                 className={`relative bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-2xl group transform transition-all duration-700 ${
//                   isVisible[idx] 
//                     ? 'opacity-100 translate-y-0 scale-100' 
//                     : 'opacity-0 translate-y-8 scale-95'
//                 }`}
//                 style={{ 
//                   transitionDelay: `${idx * 150}ms`,
//                   border: '1px solid rgba(34, 197, 94, 0.1)'
//                 }}
//               >
//                 {/* Gentle hover glow effect */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-green-100/50 to-pink-100/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
//                                     <div className="text-left p-6">
//                     {/* Icon */}
//                     <div className="mb-6">
//                       <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
//                         {item.icon}
//                       </div>
//                     </div>
                    
//                     {/* Heading */}
//                     <h3 className="text-xl font-semibold text-green-700 mb-3 group-hover:text-black transition-colors duration-300">
//                       {item.title}
//                     </h3>
                    
//                     {/* Content */}
//                     <p className="text-black mb-4 group-hover:text-gray-900 transition-colors duration-300 leading-relaxed">
//                       {item.desc}
//                     </p>
                    
//                     {/* Stat */}
//                     <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium group-hover:bg-green-200 group-hover:scale-105 transition-all duration-300">
//                       ↗ {item.stat}
//                     </span>
//                   </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Stats Section with enhanced animations - UPDATED COLORS */}
//         <div className="bg-green-200 backdrop-blur-lg shadow-lg border-b border-green-500/50 rounded-2xl p-10 text-center shadow-lg relative overflow-hidden border border-white/20 group">
//           {/* Subtle background animation */}
//           <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-lime-200/10 animate-pulse" />
          
//           <div className="relative z-10">
//             <h2 className="text-3xl font-bold text-green-800 mb-10 transform group-hover:scale-105 group-hover:text-gray-600 transition-all duration-300">
//               Calculate Your Potential Savings
//             </h2>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//               {stats.map((stat, idx) => (
//                 <div 
//                   key={idx} 
//                   className="transform hover:scale-110 transition-all duration-500 hover:-translate-y-2 stat-item"
//                   style={{
//                     animationDelay: `${idx * 200}ms`,
//                   }}
//                 >
//                   <p className="text-3xl font-bold text-green-800 group-hover:text-gray-600 transition-all duration-300">
//                     {stat.value}
//                   </p>
//                   <p className="text-green-700 mt-1 group-hover:text-gray-500 transition-colors duration-300">{stat.label}</p>
//                 </div>
//               ))}
//             </div>
//             <p className="text-green-600 text-sm mt-6 max-w-2xl mx-auto opacity-80 group-hover:opacity-100 group-hover:text-gray-500 transition-all duration-300">
//               Based on data from 10,000+ farms. Results vary depending on farm size and processes.
//             </p>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes float {
//           0%, 100% { 
//             transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); 
//           }
//           25% { 
//             transform: translateY(-15px) translateX(10px) rotate(90deg) scale(1.1); 
//           }
//           50% { 
//             transform: translateY(-30px) translateX(0px) rotate(180deg) scale(1.2); 
//           }
//           75% { 
//             transform: translateY(-15px) translateX(-10px) rotate(270deg) scale(1.1); 
//           }
//         }
        
//         @keyframes drift {
//           0% { 
//             transform: translateY(0px) translateX(0px) scale(1);
//             opacity: 0.3;
//           }
//           25% { 
//             transform: translateY(-20px) translateX(15px) scale(1.1);
//             opacity: 0.6;
//           }
//           50% { 
//             transform: translateY(-10px) translateX(30px) scale(1.2);
//             opacity: 0.4;
//           }
//           75% { 
//             transform: translateY(-25px) translateX(45px) scale(1.1);
//             opacity: 0.5;
//           }
//           100% { 
//             transform: translateY(0px) translateX(60px) scale(1);
//             opacity: 0.3;
//           }
//         }
        
//         @keyframes moveRight {
//           0% { 
//             transform: translateX(-150px) scale(0.8);
//             opacity: 0;
//           }
//           10% {
//             opacity: 0.4;
//           }
//           90% {
//             opacity: 0.4;
//           }
//           100% { 
//             transform: translateX(calc(100vw + 150px)) scale(1.2);
//             opacity: 0;
//           }
//         }
        
//         @keyframes moveLeft {
//           0% { 
//             transform: translateX(150px) scale(1.2);
//             opacity: 0;
//           }
//           10% {
//             opacity: 0.4;
//           }
//           90% {
//             opacity: 0.4;
//           }
//           100% { 
//             transform: translateX(calc(-100vw - 150px)) scale(0.8);
//             opacity: 0;
//           }
//         }
        
//         @keyframes fade-in-up {
//           0% { 
//             opacity: 0; 
//             transform: translateY(30px); 
//           }
//           100% { 
//             opacity: 1; 
//             transform: translateY(0); 
//           }
//         }
        
//         @keyframes fade-in-delayed {
//           0% { opacity: 0; }
//           60% { opacity: 0; }
//           100% { opacity: 1; }
//         }
        
//         .animate-fade-in-up {
//           animation: fade-in-up 1s ease-out forwards;
//         }
        
//         .animate-fade-in-delayed {
//           animation: fade-in-delayed 2s ease-out forwards;
//         }
        
//         .scale-102 {
//           transform: scale(1.02);
//         }
//       `}</style>
//     </section>
//   );
// }

























import React, { useEffect, useState, useRef } from "react";
import {
  FaBullseye,
  FaChartLine,
  FaFileAlt,
  FaBrain,
  FaGlobe,
  FaClock,
} from "react-icons/fa";

const benefits = [
  {
    icon: <FaBullseye className="w-7 h-7 text-white" />,
    title: "Better Crop Planning",
    desc: "Data-driven insights help you plan optimal planting schedules and crop rotations for maximum yield.",
    stat: "25% increase in yield planning accuracy",
  },
  {
    icon: <FaChartLine className="w-7 h-7 text-white" />,
    title: "Improved Efficiency",
    desc: "Streamlined workflows and automated processes reduce manual work and boost productivity.",
    stat: "40% reduction in administrative time",
  },
  {
    icon: <FaFileAlt className="w-7 h-7 text-white" />,
    title: "Reduced Paperwork",
    desc: "Go completely digital with automated record-keeping and compliance reporting.",
    stat: "95% less paper-based documentation",
  },
  {
    icon: <FaBrain className="w-7 h-7 text-white" />,
    title: "Smart Decision-Making",
    desc: "AI-powered insights and real-time data help you make informed decisions quickly.",
    stat: "60% faster decision-making process",
  },
  {
    icon: <FaGlobe className="w-7 h-7 text-white" />,
    title: "Anywhere Access",
    desc: "Monitor and manage your farm operations from anywhere with cloud-based access.",
    stat: "24/7 farm monitoring capability",
  },
  {
    icon: <FaClock className="w-7 h-7 text-white" />,
    title: "Time Savings",
    desc: "Automated processes and integrated systems save hours of manual work every day.",
    stat: "8+ hours saved per week",
  },
];

export default function BenefitsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const cardRefs = useRef([]);

  const maxIndex = benefits.length - 1;

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            setIsVisible(prev => ({ ...prev, [index]: true }));
          }
        });
      },
      { threshold: 0.5, rootMargin: '0px 0px -5% 0px' }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  const handleTouchStart = (e) => {
    if (isMobile) setTouchStartX(e.targetTouches[0].clientX);
  };
  const handleTouchMove = (e) => {
    if (isMobile) setTouchEndX(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (!isMobile || !touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
  };

  useEffect(() => {
    if (!isAutoPlaying || !isMobile) return;
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isMobile]);

  return (
    <section className="relative pt-6 pb-20 bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100  overflow-hidden" id="benefits">
      
            {/* Clean background without clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Minimal background effects */}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Heading with icons */}
        <div className="text-center mb-16">
          
          <h2 className="text-white text-lg font-medium bg-green-500 backdrop-blur-sm w-fit mx-auto px-4 py-2 rounded-full shadow-sm transform hover:scale-105 transition-all duration-300">
            Proven Benefits
          </h2>
          <p className="text-4xl md:text-5xl font-extrabold mt-6 text-gray animate-fade-in-up">
            Real Results, Real Impact
          </p>
          <p className="text-lg text-gray/90 max-w-2xl mx-auto mt-4 opacity-0 animate-fade-in-delayed">
            Thousands of farmers have transformed their workflow using Cropaze.
          </p>
        </div>

        {/* Mobile Slider with enhanced animations */}
        {isMobile ? (
          <div className="relative overflow-hidden py-3">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {benefits.map((item, idx) => (
                <article
                  key={idx}
                  className="flex-shrink-0 w-full px-2"
                  style={{ flex: "0 0 100%" }}
                >
                  <div className="relative  backdrop-blur-lg border border-green-100 rounded-2xl p-6 shadow-md group">
                    <div className="absolute -top-3 left-5 bg-gradient-to-br from-green-400 to-lime-500 w-14 h-14 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-green-700 mt-10 group-hover:text-black transition-colors duration-300">{item.title}</h3>
                    <p className="text-black mt-2 group-hover:text-gray-900 transition-colors duration-300">{item.desc}</p>
                    <span className="mt-4 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium group-hover:bg-green-200 group-hover:scale-105 transition-all duration-300">
                      ↗ {item.stat}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            {/* Enhanced pagination dots */}
            <div className="flex justify-center items-center mt-4 gap-2">
              {benefits.map((_, i) => (
                <span
                  key={i}
                  className={`rounded-full transition-all duration-500 ease-out cursor-pointer transform hover:scale-125 ${
                    i === currentIndex
                      ? "bg-green-600 w-8 h-3 scale-110 shadow-lg shadow-green-300"
                      : "bg-gray-300 w-3 h-3 hover:bg-green-400"
                  }`}
                  onClick={() => setCurrentIndex(i)}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop Grid with staggered animations */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((item, idx) => (
              <div
                key={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                data-index={idx}
                className={`relative bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-2xl group transform transition-all duration-700 ${
                  isVisible[idx] 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-8 scale-95'
                }`}
                style={{ 
                  transitionDelay: `${idx * 150}ms`,
                  border: '1px solid rgba(34, 197, 94, 0.1)'
                }}
              >
                {/* Gentle hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-100/50 to-pink-100/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="text-left p-6">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-lime-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
                      {item.icon}
                    </div>
                  </div>
                  
                  {/* Heading */}
                  <h3 className="text-xl font-semibold text-green-700 mb-3 group-hover:text-black transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  {/* Content */}
                  <p className="text-black mb-4 group-hover:text-gray-900 transition-colors duration-300 leading-relaxed">
                    {item.desc}
                  </p>
                  
                  {/* Stat */}
                  <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium group-hover:bg-green-200 group-hover:scale-105 transition-all duration-300">
                    ↗ {item.stat}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style >{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg) scale(1); 
          }
          25% { 
            transform: translateY(-15px) translateX(10px) rotate(90deg) scale(1.1); 
          }
          50% { 
            transform: translateY(-30px) translateX(0px) rotate(180deg) scale(1.2); 
          }
          75% { 
            transform: translateY(-15px) translateX(-10px) rotate(270deg) scale(1.1); 
          }
        }
        
        @keyframes drift {
          0% { 
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.3;
          }
          25% { 
            transform: translateY(-20px) translateX(15px) scale(1.1);
            opacity: 0.6;
          }
          50% { 
            transform: translateY(-10px) translateX(30px) scale(1.2);
            opacity: 0.4;
          }
          75% { 
            transform: translateY(-25px) translateX(45px) scale(1.1);
            opacity: 0.5;
          }
          100% { 
            transform: translateY(0px) translateX(60px) scale(1);
            opacity: 0.3;
          }
        }
        
        @keyframes moveRight {
          0% { 
            transform: translateX(-150px) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% { 
            transform: translateX(calc(100vw + 150px)) scale(1.2);
            opacity: 0;
          }
        }
        
        @keyframes moveLeft {
          0% { 
            transform: translateX(150px) scale(1.2);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% { 
            transform: translateX(calc(-100vw - 150px)) scale(0.8);
            opacity: 0;
          }
        }
        
        @keyframes fade-in-up {
          0% { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          100% { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes fade-in-delayed {
          0% { opacity: 0; }
          60% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        
        .animate-fade-in-delayed {
          animation: fade-in-delayed 2s ease-out forwards;
        }
        
        .scale-102 {
          transform: scale(1.02);
        }
      `}</style>
    </section>
  );
}