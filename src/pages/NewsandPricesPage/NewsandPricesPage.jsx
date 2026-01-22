import React, { useEffect, useState } from "react";
import { FaLeaf, FaArrowUp, FaArrowDown, FaExternalLinkAlt } from "react-icons/fa";
import { IoMdTrendingUp } from "react-icons/io";

const newsData = [
  {
    tag: "Sustainability",
    trending: true,
    title: "New Sustainable Farming Practices Show 30% Yield Increase",
    desc: "Recent studies reveal innovative techniques that combine traditional wisdom with modern technology...",
    source: "Agricultural Today",
    time: "2 hours ago",
  },
  {
    tag: "Markets",
    trending: true,
    title: "Crop Prices Rise as Global Demand Increases",
    desc: "Market analysis shows significant price improvements for wheat, corn, and soybeans across major exchanges...",
    source: "Farm Market Report",
    time: "4 hours ago",
  },
  {
    tag: "Weather",
    trending: false,
    title: "Weather Patterns Impact Regional Planting Schedules",
    desc: "Meteorologists recommend adjusted planting windows for optimal crop development this season...",
    source: "Weather & Agriculture",
    time: "6 hours ago",
  },
  {
    tag: "Policy",
    trending: false,
    title: "New Agricultural Technology Grants Available",
    desc: "Government announces $2B funding program to support farm modernization and sustainability initiatives...",
    source: "AgriPolicy News",
    time: "8 hours ago",
  },
];

const prices = [
  { crop: "Wheat", price: 7.85, change: 2.3 },
  { crop: "Corn", price: 6.42, change: 1.8 },
  { crop: "Soybeans", price: 14.67, change: -0.5 },
  { crop: "Rice", price: 18.23, change: 3.1 },
];

export default function NewsandPricesPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const cardsPerView = isMobile ? 1 : 3;
  const maxIndex = newsData.length - cardsPerView;

  const nextSlide = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  const handleTouchStart = (e) => isMobile && setTouchStartX(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => isMobile && setTouchEndX(e.targetTouches[0].clientX);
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
  }, [isAutoPlaying, isMobile, maxIndex]);

  return (
    <section className="py-3.5 bg-gradient-to-br from-green-50 via-emerald-50 to-white" id="news-prices">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-white text-lg font-medium bg-green-500 w-fit mx-auto px-5 py-2 rounded-full shadow-md">
            Stay Informed
          </h2>
          <p className="text-4xl md:text-5xl font-extrabold mt-6 bg-gradient-to-r from-green-600 to-black bg-clip-text text-transparent py-2">
            Latest Farming News & Prices
          </p>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Stay updated with real-time agricultural news and live crop prices integrated into your Cropaze dashboard.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* News Section */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="flex items-center gap-2 text-2xl font-bold text-green-700">
                <FaLeaf /> Agricultural News
              </h3>
              <button className="text-green-600 text-sm font-medium hover:underline">
                View All News
              </button>
            </div>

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
                  {newsData.map((news, idx) => (
                    <article
                      key={idx}
                      className="flex-shrink-0 w-full px-2"
                      style={{ flex: "0 0 100%" }}
                    >
                      <div className="p-6 rounded-2xl shadow-md border bg-white/70 backdrop-blur-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <div className="flex gap-2">
                            <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                              {news.tag}
                            </span>
                            {news.trending && (
                              <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded-full text-xs font-medium">
                                Trending
                              </span>
                            )}
                          </div>
                          <span className="text-gray-500 text-xs">{news.time}</span>
                        </div>
                        <h4 className="font-bold text-lg mb-1">{news.title}</h4>
                        <p className="text-gray-600 text-sm">{news.desc}</p>
                        <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                          <span>Source: {news.source}</span>
                          <button className="text-green-600 flex items-center gap-1 p-1.5 rounded-md text-sm hover:bg-green-500 hover:text-white transition-all">
                            Read More <FaExternalLinkAlt size={10} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                {/* Pagination Dots */}
                <div className="flex justify-center items-center mt-4 gap-2">
                  {newsData.map((_, i) => (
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
              <div className="grid grid-cols-1 gap-5">
                {newsData.map((news, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl shadow-md border bg-white/70 backdrop-blur-md hover:shadow-xl hover:scale-105 transition-all duration-500"
                  >
                    <div className="flex items-center justify-between text-sm mb-2">
                      <div className="flex gap-2">
                        <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-medium">
                          {news.tag}
                        </span>
                        {news.trending && (
                          <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded-full text-xs font-medium">
                            Trending
                          </span>
                        )}
                      </div>
                      <span className="text-gray-500 text-xs">{news.time}</span>
                    </div>
                    <h4 className="font-bold text-lg mb-1">{news.title}</h4>
                    <p className="text-gray-600 text-sm">{news.desc}</p>
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                      <span>Source: {news.source}</span>
                      <button className="text-green-600 flex items-center gap-1 p-1.5 rounded-md text-sm hover:bg-green-500 hover:text-white transition-all">
                        Read More <FaExternalLinkAlt size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Prices Section */}
          <div className="w-full md:w-1/3 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-2xl text-green-700 flex items-center gap-2">
                <IoMdTrendingUp /> Live Prices
              </h3>
              <span className="text-gray-500 text-xs">Updated: Now</span>
            </div>
            <div className="border rounded-2xl p-5 bg-gradient-to-br from-green-50 to-white shadow-md">
              <h4 className="font-bold text-lg text-gray-900 mb-3">Crop Prices ($/bushel)</h4>
              <div className="space-y-3">
                {prices.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-3 rounded-md hover:bg-white hover:shadow-md hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{item.crop}</span>
                      <span className="font-bold text-2xl text-green-700">${item.price}</span>
                    </div>
                    <span
                      className={`flex items-center gap-1 text-sm font-medium ${
                        item.change >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {item.change >= 0 ? <FaArrowUp /> : <FaArrowDown />}
                      {item.change}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border rounded-2xl p-5 bg-white/80 backdrop-blur-md shadow-md text-center">
              <h4 className="font-bold mb-2 text-lg">Market Summary</h4>
              <p className="text-gray-600 text-sm mb-4">
                Strong demand driving prices up across major crops. Weather conditions favorable for next quarter.
              </p>
              <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 hover:scale-105 hover:shadow-lg transition-all duration-300">
                View Detailed Analysis
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}