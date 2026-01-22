import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "How does Cropaze help me manage my farm better?",
    answer:
      "Cropaze combines all your farm management needs in one platform - from tracking crops and inventory to managing your workforce and finances. Our AI-powered insights help you make data-driven decisions to increase productivity and profitability.",
  },
  {
    question: "Is my farm data secure with Cropaze?",
    answer:
      "Absolutely. We use enterprise-grade security with 256-bit encryption and store all data in secure cloud servers. Your farm data is protected and backed up automatically, so you never have to worry about losing important information.",
  },
  {
    question: "Can I use Cropaze on my mobile device?",
    answer:
      "Yes! Cropaze is fully responsive and works seamlessly on smartphones, tablets, and desktop computers. You can manage your farm operations from anywhere, whether you're in the field or in the office.",
  },
  {
    question: "How much does Cropaze cost?",
    answer:
      "We offer flexible pricing plans based on your farm size and number of employees. Start with our free trial to explore all features, then choose a plan that fits your needs. No long-term contracts required.",
  },
  {
    question: "Do I need technical knowledge to use Cropaze?",
    answer:
      "Not at all! Cropaze is designed for farmers, not tech experts. Our intuitive interface makes it easy to track your crops, manage inventory, and view reports. Plus, we provide 24/7 support to help you get started.",
  },
  {
    question: "Can Cropaze integrate with my existing farm equipment?",
    answer:
      "Cropaze is designed to work with most modern farm equipment and sensors. Our team can help you set up integrations during onboarding to ensure seamless data collection from your existing systems.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-br from-green-50 via-white to-green-100 min-h-screen pt-2 px-6" id="faq">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-green-600 to-black text-transparent bg-clip-text">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          Everything you need to know about Cropaze and how it helps you grow.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <div
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-800 hover:text-green-600 transition-colors"
            >
              <span className="text-lg">{faq.question}</span>
              <FaChevronDown
                className={`text-gray-500 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180 text-green-600" : ""
                }`}
              />
            </div>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index
                  ? "grid-rows-[1fr] opacity-100 p-5 pt-0"
                  : "grid-rows-[0fr] opacity-0 p-0"
              }`}
            >
              <div className="overflow-hidden text-gray-600 text-base leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative gradient divider */}
      <div className="mt-16 flex justify-center">
        <div className="h-1 w-32 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-full"></div>
      </div>
    </section>
  );
}
