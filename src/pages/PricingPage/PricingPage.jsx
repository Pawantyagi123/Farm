import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import logo from "../../assets/images/croprazelogo.png"

export default function PricingSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);
  const [plan, setPlan] = useState([]);

  const key = "rzp_test_Rd7uUWlBdFbxFx";
 const token = localStorage.getItem("token");
  const fetchPlan = async () => {
   
    try {
      const res = await axios.get("https://user.cropaze.com/api/subsciptions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setPlan(res?.data?.data?.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPlan();
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const cardsPerView = isMobile ? 1 : 3;
  const maxIndex = plan.length - cardsPerView;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Touch handling
  const handleTouchStart = (e) => {
    if (isMobile) setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (isMobile) setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!isMobile || !touchStartX || !touchEndX) return;

    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentIndex < maxIndex) nextSlide();
    if (isRightSwipe && currentIndex > 0) prevSlide();
  };

  useEffect(() => {
    if (!isAutoPlaying || !isMobile) return;
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, isMobile, maxIndex]);

  // const parseAmountToPaise = (label) => {
  //   const num = Number(String(label).replace(/[^0-9.]/g, ""));
  //   return Math.round(num * 100);
  // };


 const checkOutHandler = async (data) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.user_id;
  const token = localStorage.getItem("token"); // assuming you store it here
  if(!token) {
    toast.error("Please log in to subscribe to a plan.");
    return;
  }

  const payload = {
    subscription_id: data?.id,
    plan_id: data?.plan_id,
    user_id: userId,
  };

  try {
    // ✅ Step 1: Call API first
    const res = await axios.post(
      "https://user.cropaze.com/api/subscription/subscribe-plan",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("API Response:", res.data);

    // ✅ Step 2: Only proceed if API is successful
    if ( res?.data?.data?.razorpay_subscription_id) {
     const options = {
  key, // ✅ Your Razorpay key ID (e.g., process.env.REACT_APP_RAZORPAY_KEY)
  subscription_id: res.data.data.razorpay_subscription_id, // ✅ Subscription ID from backend response
  name: "SPH Agro pvt.ltd",
  description: "Auth transaction for subscription",
  // image: logo,
  prefill: {
    name: user?.name || "User",
    email: user?.email || "user@example.com",
    contact: user?.phone || "9999999999",
  },
  theme: {
    color: "#3399cc", 
  },
  handler: function (response) {
    console.log("Payment successful:", response);
    alert(`Payment successful! 
    Payment ID: ${response.razorpay_payment_id}`);
  },
  modal: {
    ondismiss: function () {
      console.log("Payment popup closed by user");
      toast.info("Payment popup closed");
    },
  },
};


      const rzp1 = new Razorpay(options);
      rzp1.open();
    } else {
      console.error("Failed to get Razorpay subscription ID.");
    }
  } catch (error) {
    console.error("Error while subscribing:", error);
   toast.error(error.response?.data?.message)

  }
};



  return (
    <section className="bg-green-50 h-full py-8 px-4 relative" id="price">
      <div className="text-center mb-12">
        <h2 className="text-white text-lg font-medium bg-green-400 w-fit mx-auto px-4 py-2 rounded-full shadow-sm">
          Simple, Transparent Pricing
        </h2>
        <p className="text-3xl md:text-5xl font-bold py-2 bg-gradient-to-r from-green-600 to-black text-transparent bg-clip-text mt-4">
          Pay Only for Your Team Size
        </p>
        <p className="text-gray-600 mt-2">
          No hidden fees, no farm size restrictions. Our employee-based pricing grows with your business.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out py-4"
          style={{
            transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
          }}
        >
          {plan.map((plan) => (
            <div
              key={plan.id}
              className="flex-shrink-0 w-full px-2"
              style={{ flex: `0 0 ${100 / cardsPerView}%` }}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div className="flex flex-col justify-center border border-gray-200 rounded-2xl p-6 shadow-md h-full hover:-translate-y-1 hover:shadow-lg hover:scale-100 scale-95 duration-300 hover:shadow-green-300 ease-linear bg-gradient-to-br from-blue-50 via-white to-green-50">
                <div className="flex justify-center mb-4 items-center mx-auto rounded-full w-10 h-10">
                  <span className="text-green-500 text-2xl">💡</span>
                </div>

                <h3 className="text-xl font-semibold text-center text-[#1A2A80]">
                  {plan.name}
                </h3>
                <p className="text-[#7A85C1] text-center text-sm mt-1">
                  {plan.description}
                </p>

                <div className="text-center my-4">
                  <span className="text-5xl font-extrabold text-green-600">
                    {plan.price}/
                  </span>
                  <span className="text-gray-500 ml-1">
                    {plan.payment_frequency}
                  </span>
                </div>

                <ul className="flex-1 space-y-2 text-[#3B38A0]">
                  {plan.features?.map((feature, i) => (
                    <li key={i} className="flex items-center px-3 gap-2">
                      <FaCheck className="text-green-500" /> {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className="group mt-6 mx-auto w-full py-2 px-6 rounded-full font-medium transition cursor-pointer flex items-center justify-center overflow-hidden bg-[#263691] hover:bg-[#1A2A80] text-white"
                  onClick={() => checkOutHandler(plan)}
                >
                  <span className="transform transition-transform duration-700 group-hover:translate-x-[280%]">
                    Start Plan
                  </span>
                  <span className="absolute left-0 opacity-0 -translate-x-3 transition-all duration-700 group-hover:opacity-100 group-hover:translate-x-40">
                    <FaArrowRight size={22} />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {isMobile && (
          <>
            <button
              onClick={prevSlide}
              aria-label="left-slide"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-green-700 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition"
            >
              <FaChevronLeft className="w-5 h-5 text-white" />
            </button>

            <button
              onClick={nextSlide}
              aria-label="right-slide"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-green-700 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition"
            >
              <FaChevronRight className="w-5 h-5 text-white" />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
