import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Leaf } from 'lucide-react';


const infoCards = [
    {
      icon: <Mail className="w-5 h-5 text-green-600" />,
      title: 'Email Us',
      content: [
        // { label: 'General inquiries:', value: 'hello@cropaze.com', link: 'mailto:hello@cropaze.com' },
        { label: 'Support:', value: 'support@cropaze.com', link: 'mailto:support@cropaze.com' }
      ]
    },
    {
      icon: <Phone className="w-5 h-5 text-green-600" />,
      title: 'Call Us',
      content: [
        { label: 'Sales & Support:', value: '+91 9833443556', link: 'tel:+91 9833443556' },
        { label: 'Emergency Support:', value: '+91 9599222799', link: 'tel:+91 9599222799' }
      ]
    },
    {
      icon: <Clock className="w-5 h-5 text-green-600" />,
      title: 'Business Hours',
      content: [
        { label: 'Mon - Fri:', value: '6:00 AM - 8:00 PM CST' },
        { label: 'Weekends:', value: '8:00 AM - 6:00 PM CST' },
        { label: '*Emergency support 24/7', isNote: true }
      ]
    },
    {
      icon: <MapPin className="w-5 h-5 text-green-600" />,
      title: 'Visit Us',
      address: (
        <>
          <p className="text-gray-900 font-medium">Cropaze Headquarters</p>
          <address className="text-gray-600 not-italic">
            301, B- wing, Arvind Chambers, sai service compound, 194, western Express Highway, Near Natraj Studio, Andheri - East, Mumbai - 400069 
          </address>
        </>
      )
    }
  ];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    farmSize: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    alert('Message sent successfully!');
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      farmSize: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50" id='contact'>
      {/* Header */}
      {/* <div className="bg-white shadow-sm px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Cropaze</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900 font-medium">
              Sign In
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
              Start Free Trial
            </button>
          </div>
        </div>
      </div> */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 pt-10">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center text-white">
           <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <Leaf className="w-5 h-5" />
            <span className="text-sm font-medium">Your Farm Data is Protected</span>
          </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 animate-fadeIn">
            Get in Touch with <span className="underline decoration-lime-300">Cropaze</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Have questions about Cropaze? We’re here to help you transform your farming operations.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hidden md:block">
          <svg viewBox="0 0 1440 120" className="w-full h-16 fill-green-100">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left Column - Contact Info */}
           
        {/* Contact Info Cards */}
        <div className="lg:col-span-2 space-y-6">
          {infoCards.map((card, i) => (
            <div key={i} className=" bg-white p-6  shadow-sm hover:shadow-md rounded-xl hover:scale-105  transition-all duration-300 border border-green-100 card">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shadow-inner">{card.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{card.title}</h3>
              </div>
              <div className="space-y-3">
                {card.content
                  ? card.content.map((c, idx) =>
                      c.isNote ? (
                        <p key={idx} className="text-sm text-green-600">{c.label}</p>
                      ) : (
                        <div key={idx}>
                          <p className="text-gray-600">{c.label}</p>
                          {c.link ? (
                            <a href={c.link} className="font-medium text-gray-900 hover:text-green-600 transition">{c.value}</a>
                          ) : (
                            <p className="text-gray-900 font-medium">{c.value}</p>
                          )}
                        </div>
                      )
                    )
                  : card.address}
              </div>
            </div>
          ))}
        </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-3 bg-gradient-to-br from-blue-50 via-white to-green-50 rounded-lg p-8 shadow-sm border h-fit">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send us a Message</h3>
            <p className="text-gray-600 mb-8">
              Fill out the form below and we'll get back to you as soon as possible.
            </p>

            <div className="space-y-6">
              {/* Name Fields */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="John"
                    required
                    className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Farmer"
                    required
                    className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
              </div>

              {/* Farm Size */}
              <div>
                <label htmlFor="farmSize" className="block text-sm font-medium text-gray-700 mb-2">
                  Farm Size (acres)
                </label>
                <input
                  type="text"
                  id="farmSize"
                  name="farmSize"
                  value={formData.farmSize}
                  onChange={handleInputChange}
                  placeholder="e.g., 500"
                  className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="How can we help you?"
                  required
                  className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us more about your farming needs and how Cropaze can help..."
                  required
                  className="w-full px-4 py-3 outline-none border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors resize-vertical"
                />
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </main>
    
    </div>
  );
};

export default ContactPage;