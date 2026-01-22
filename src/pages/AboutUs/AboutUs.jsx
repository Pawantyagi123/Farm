import React, { useState, useEffect, useRef } from 'react';

const AboutUs = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const [journeyVisibleItems, setJourneyVisibleItems] = useState([]);
  const journeyRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisibleItems([0]);
    }, 500);

    const timers = [1, 2, 3].map(index =>
      setTimeout(() => {
        setVisibleItems(prev => [...prev, index]);
      }, 500 + (index * 800))
    );

    return () => {
      clearTimeout(timer);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Enhanced Journey section scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            // Add a longer delay for each item to create a slow cascading effect
            setTimeout(() => {
              setJourneyVisibleItems(prev => {
                if (!prev.includes(index)) {
                  return [...prev, index];
                }
                return prev;
              });
            }, index * 600); // Slower staggered animation
          }
        });
      },
      {
        threshold: 0.1, // Trigger earlier when 10% visible
        rootMargin: '100px 0px -50px 0px' // Start animation earlier, end later
      }
    );

    const items = journeyRef.current?.querySelectorAll('[data-index]');
    items?.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const journeySteps = [
    {
      date: '2013',
      title: 'The Beginning',
      description: 'TechVision Solutions was founded with a simple yet ambitious vision: to bridge the gap between innovative technology and practical business solutions. Starting in a small office with just three passionate developers, we began our journey by helping local businesses embrace digital transformation.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      date: '2017',
      title: 'Expanding Horizons',
      description: 'As our reputation grew, so did our team and capabilities. We expanded our services to include cloud solutions and cybersecurity, helping over 100 companies modernize their IT infrastructure. This year marked our transition from a local startup to a regional technology partner.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      date: '2020',
      title: 'Digital Resilience',
      description: 'The global pandemic challenged businesses worldwide, but it also accelerated digital adoption. We pivoted quickly to help organizations maintain continuity through remote work solutions, digital collaboration tools, and enhanced cybersecurity measures. Our rapid response helped over 500 clients navigate unprecedented challenges.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      date: '2024',
      title: 'Innovation Leadership',
      description: 'Today, TechVision Solutions stands as a leader in technological innovation. With a team of over 150 professionals, we\'ve delivered solutions to more than 1,000 clients across various industries. We continue to push boundaries with AI integration, advanced analytics, and next-generation cloud architectures.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100">
      {/* Section 1: GREEN - Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-6xl mx-auto px-5 py-24 text-center text-white">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <span className="text-sm font-medium">Your Farm Data is Protected</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Corpaze
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Innovating Tomorrow, Today
          </p>
          <div className=" opacity-75">
            Cropaze is a digital platform designed to empower farmers by providing a comprehensive solution for managing and analyzing their crop data. It enables farmers to maintain detailed records of their crops, from planting to harvest, helping them gain a deeper understanding of their agricultural practices. By providing tools for data analysis, Cropaze allows farmers to identify trends, optimize their methods, and ultimately achieve higher, more consistent yields.
            <br />
            <br />

            Beyond individual crop management, the platform includes features for monitoring and maintaining soil conditions. This helps farmers make informed decisions about fertilization and irrigation, ensuring the long-term health and productivity of their land.
            <br />
            <br />
            A key feature of Cropaze is its focus on community. It facilitates a network where farmers can connect, share knowledge, and collaborate. This collective strength helps users learn from one another's experiences, share best practices, and build a supportive community that benefits all members. By leveraging technology to foster both individual growth and a strong network, Cropaze aims to revolutionize how farmers manage their operations and secure a more prosperous future.
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hidden md:block">
          <svg viewBox="0 0 1440 120" className="w-full h-16 fill-green-100">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
          </svg>
        </div>
      </div>

      {/* Section 2: WHITE - What We Do Section */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-5">
          <section>
            <h2 className="text-3xl md:text-4xl text-gray-800 text-center mb-12 font-bold drop-shadow-md">
              What We Do
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '💻',
                  title: 'Software Development',
                  description: 'Custom software solutions tailored to your business needs. We build scalable, robust applications using the latest technologies and best practices.'
                },
                {
                  icon: '🚀',
                  title: 'Digital Transformation',
                  description: 'Helping businesses evolve and adapt to digital landscapes. We guide organizations through seamless technology adoption and process optimization.'
                },
                {
                  icon: '🎯',
                  title: 'Strategic Consulting',
                  description: 'Expert guidance to align technology with business objectives. Our consultants provide insights that drive growth and competitive advantage.'
                },
                {
                  icon: '🔒',
                  title: 'Cybersecurity',
                  description: 'Comprehensive security solutions to protect your digital assets. We implement robust security measures and provide ongoing monitoring and support.'
                },
                {
                  icon: '☁️',
                  title: 'Cloud Solutions',
                  description: 'Seamless migration and optimization for cloud platforms. We help businesses leverage cloud technologies for improved efficiency and scalability.'
                },
                {
                  icon: '📊',
                  title: 'Data Analytics',
                  description: 'Turn your data into actionable insights. Our analytics solutions help you make informed decisions and identify new opportunities for growth.'
                }
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 shadow-2xl hover:transform hover:-translate-y-3 transition-all duration-300 relative overflow-hidden group border border-gray-100"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-lime-500 to-green-600"></div>
                  <div className="text-5xl mb-5 text-indigo-500 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Section 3: GREEN - Enhanced Our Journey Section with Reduced Spacing */}
      <div className="bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 py-12" ref={journeyRef}>
        <div className="max-w-6xl mx-auto px-5">
          <section>
            <h2 className="text-3xl md:text-4xl text-gray-800 text-center mb-10 font-bold drop-shadow-md">
              Our Journey
            </h2>

            {journeySteps.map((story, index) => (
              <div
                key={index}
                data-index={index}
                className={`flex flex-col lg:flex-row items-center mb-10 gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
              >
                {/* Content Section - Slower scroll animations */}
                <div className={`flex-1 px-5 transition-all duration-[2000ms] ease-out ${journeyVisibleItems.includes(index)
                  ? 'translate-x-0 opacity-100 translate-y-0'
                  : index % 2 === 0
                    ? '-translate-x-20 opacity-0 translate-y-8'
                    : 'translate-x-20 opacity-0 translate-y-8'
                  }`}>
                  <div className={`text-emerald-600 text-sm font-medium mb-2 tracking-wider uppercase transition-all duration-[1500ms] delay-500 ${journeyVisibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    {story.date}
                  </div>
                  <h3 className={`text-2xl md:text-3xl text-gray-800 mb-3 font-bold transition-all duration-[1500ms] delay-1000 ${journeyVisibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    {story.title}
                  </h3>
                  <p className={`text-gray-700 text-base md:text-lg leading-relaxed transition-all duration-[1500ms] delay-[1500ms] ${journeyVisibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    {story.description}
                  </p>
                </div>

                {/* Image Section - Slower scroll animations */}
                <div className={`flex-1 max-w-md lg:max-w-lg transition-all duration-[2000ms] ease-out delay-700 ${journeyVisibleItems.includes(index)
                  ? 'translate-x-0 opacity-100 scale-100 translate-y-0'
                  : index % 2 === 0
                    ? 'translate-x-20 opacity-0 scale-95 translate-y-8'
                    : '-translate-x-20 opacity-0 scale-95 translate-y-8'
                  }`}>
                  <div className="relative group overflow-hidden rounded-2xl">
                    <img
                      src={story.image}
                      alt={`${story.title} story`}
                      className={`w-full h-64 object-cover shadow-2xl transition-all duration-[1200ms] group-hover:scale-110 ${journeyVisibleItems.includes(index) ? 'scale-100' : 'scale-105'
                        }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                    <div className={`absolute bottom-4 left-4 right-4 text-white transform transition-all duration-700 ${journeyVisibleItems.includes(index) ? 'translate-y-0 opacity-0 group-hover:opacity-100' : 'translate-y-4 opacity-0'
                      }`}>
                      <p className="text-sm font-medium">{story.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Section 4: WHITE - Footer */}
      {/* <div className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-5">
          <footer className="text-center text-gray-600 text-opacity-80">
            <p>&copy; 2025 Corpaze. Building the future, one solution at a time.</p>
          </footer>
        </div>
      </div> */}
    </div>
  );
};

export default AboutUs;