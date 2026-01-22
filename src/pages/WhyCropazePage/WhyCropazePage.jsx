import React, { useState, useEffect } from 'react';
import { Leaf, Users, Award, Heart, Truck, Shield, Globe, TrendingUp } from 'lucide-react';

const WhyCropazePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [currentMobileCard, setCurrentMobileCard] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Testimonials auto-scroll
    const testimonialInterval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % testimonials.length);
    }, 3000);

    // Mobile cards auto-scroll
    const mobileCardInterval = setInterval(() => {
      setCurrentMobileCard(prev => (prev + 1) % features.length);
    }, 3000);

    // Scroll event listener for cards animation
    const handleScroll = () => {
      const cardsSection = document.getElementById('features-section');
      if (cardsSection) {
        const rect = cardsSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        // Trigger animation when section is 30% visible
        if (rect.top <= windowHeight * 0.9 && rect.bottom >= 0) {
          setCardsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Check initial position
    handleScroll();

    return () => {
      clearInterval(testimonialInterval);
      clearInterval(mobileCardInterval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const features = [
    {
      icon: Leaf,
      title: "100% Organic",
      description: "Certified organic farming practices with no harmful chemicals or pesticides",
      color: "from-green-400 to-emerald-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Decades of combined experience in sustainable agriculture and farming",
      color: "from-blue-400 to-cyan-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Award-winning produce that meets the highest quality standards",
      color: "from-yellow-400 to-orange-600",
      bgColor: "bg-yellow-50"
    },
    {
      icon: Heart,
      title: "Community First",
      description: "Supporting local communities and promoting sustainable livelihoods",
      color: "from-pink-400 to-rose-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Farm-to-table freshness with reliable and efficient delivery systems",
      color: "from-purple-400 to-violet-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Shield,
      title: "Guaranteed Fresh",
      description: "100% freshness guarantee with quality assurance at every step",
      color: "from-indigo-400 to-blue-600",
      bgColor: "bg-indigo-50"
    }
  ];

  const stats = [
    { number: "50+", label: "Years Experience", icon: TrendingUp },
    { number: "10k+", label: "Happy Customers", icon: Users },
    { number: "500+", label: "Organic Products", icon: Leaf },
    { number: "25+", label: "Awards Won", icon: Award }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Restaurant Owner",
      content: "The quality of their organic produce has transformed our menu. Our customers can taste the difference!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Home Chef",
      content: "Fresh, organic, and delivered right to my door. The convenience and quality are unmatched.",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "Nutritionist",
      content: "I recommend their organic produce to all my clients. The nutritional value is exceptional.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 overflow-hidden" id="why-cropaze">
      {/* Hero Section */}
      <div className="relative pt-8 pb-20 sm:pt-12 sm:pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-blue-600/10 backdrop-blur-sm"></div>
        <div className={`relative max-w-7xl mx-auto text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-green-600 to-black text-transparent bg-clip-text">
            Why Cropaze?
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            Discover what makes our organic farming approach the trusted choice for thousands of customers worldwide
          </p>
          
          {/* Floating Elements - Hidden on mobile */}
          <div className="hidden sm:block absolute -top-10 -left-10 w-20 h-20 bg-green-200 rounded-full opacity-60 animate-bounce" style={{animationDelay: '0s'}}></div>
          <div className="hidden sm:block absolute -top-5 -right-10 w-12 h-12 bg-blue-200 rounded-full opacity-60 animate-bounce" style={{animationDelay: '1s'}}></div>
          <div className="hidden sm:block absolute -bottom-10 left-1/4 w-16 h-16 bg-yellow-200 rounded-full opacity-60 animate-bounce" style={{animationDelay: '2s'}}></div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-16 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-14 sm:mb-15">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-center">
                <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-green-600" />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div id="features-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-0 sm:py-0">
        {/* Mobile: Single Card with Auto/Manual Navigation */}
        <div className="sm:hidden">
          <div className="relative h-80 mb-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 transform ${
                  index === currentMobileCard 
                    ? 'opacity-100 translate-x-0' 
                    : index < currentMobileCard 
                      ? 'opacity-0 -translate-x-full' 
                      : 'opacity-0 translate-x-full'
                } ${cardsVisible ? 'scale-100' : 'scale-95'}`}
              >
                <div className={`group relative overflow-hidden rounded-xl p-6 h-full transition-all duration-700 transform cursor-pointer ${feature.bgColor} hover:scale-105 hover:shadow-2xl`}>
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  {/* Icon */}
                  <div className="relative mb-6 z-10">
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} shadow-lg transform transition-all duration-500`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-800 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Hover Effect Border */}
                  <div className={`absolute inset-0 border-2 bg-gradient-to-r ${feature.color} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`}></div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mb-4">
            {features.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentMobileCard(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentMobileCard 
                    ? 'bg-green-600 scale-125 shadow-lg' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: Grid Layout */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            // Calculate delay: first 3 cards (0-2), then next 3 cards (3-5)
            const isFirstRow = index < 3;
            const baseDelay = isFirstRow ? index * 300 : 1000 + (index - 3) * 300;
            
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl p-8 transition-all duration-700 transform cursor-pointer ${feature.bgColor} hover:scale-105 hover:shadow-2xl ${cardsVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
                style={{ transitionDelay: `${baseDelay}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}></div>
                
                {/* Icon */}
                <div className="relative mb-6 z-10">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} shadow-lg transform transition-all duration-500 ${hoveredCard === index ? 'scale-110 rotate-6' : 'scale-100 rotate-0'}`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                    {feature.description}
                  </p>
                </div>
                
                {/* Hover Effect Border */}
                <div className={`absolute inset-0 border-2 bg-gradient-to-r ${feature.color} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none -z-10`}></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-8 sm:py-8 mt-8">
        <div className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8 sm:mb-12">
            What Our Customers Say
          </h2>
          
          <div className="relative h-64">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 transform ${
                  index === currentSlide 
                    ? 'opacity-100 translate-x-0' 
                    : index < currentSlide 
                      ? 'opacity-0 -translate-x-full' 
                      : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
                  <div className="flex justify-center mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg sm:text-xl">★</span>
                    ))}
                  </div>
                  <blockquote className="text-base sm:text-lg md:text-xl italic mb-4 sm:mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="font-semibold text-base sm:text-lg">{testimonial.name}</div>
                  <div className="text-white/80 text-sm sm:text-base">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 sm:space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Ready to Experience the Difference?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 px-2">
            Join thousands of satisfied customers who trust us for their organic produce needs
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mx-auto">
            <button className=" mx-auto md:mx-0 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base">
              Shop Now
            </button>
            <button className="mx-auto md:mx-0 border-2 border-green-600 text-green-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-green-600 hover:text-white transform hover:scale-105 transition-all duration-300 text-sm sm:text-base">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Add scrollbar hide styles */}
      <style>{`
        .scrollbar-hide {
          -webkit-overflow-scrolling: touch;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default WhyCropazePage;