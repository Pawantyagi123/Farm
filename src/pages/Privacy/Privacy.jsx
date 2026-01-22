import React, { useState, useEffect } from 'react';
import { Shield, Eye, Lock, Users, Database, Globe, ChevronDown, ChevronUp, Mail, Phone, MapPin, Check } from 'lucide-react';

export default function Privacy() {
  const [expandedSections, setExpandedSections] = useState({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScrollProgress(progress);

      // Update active section based on scroll position
      const sections = ['data-collection', 'usage', 'sharing', 'security', 'rights', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(currentSection || '');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const privacySections = [
    {
      id: 'data-collection',
      title: 'Information We Collect',
      icon: Database,
      content: [
        'Name, email address, and contact number',
        'Billing and shipping address',
        'Payment method (UPI, card, bank, wallet) and transaction details',
        'Razorpay-generated payment IDs and tokens',
        'IP address and browser/device information for fraud prevention',
        'We do NOT store your credit/debit card number, CVV, or sensitive financial data - these are processed directly by Razorpay via PCI-DSS compliant systems'
      ]
    },
    {
      id: 'usage',
      title: 'Use of Information',
      icon: Eye,
      content: [
        'Process your orders and deliver products/services',
        'Send order confirmations, receipts, and shipping updates',
        'Handle refunds, returns, or disputes',
        'Maintain financial records for compliance and audit purposes',
        'Detect and prevent fraud or unauthorized transactions',
        'Improve our services and user experience'
      ]
    },
    {
      id: 'sharing',
      title: 'Sharing of Information',
      icon: Users,
      content: [
        'Razorpay: For secure payment processing',
        'Delivery/logistics partners: For fulfilling orders',
        'Legal/regulatory authorities as required by law',
        'We do NOT sell, rent, or trade your data to third parties',
        'Any disclosure is strictly for compliance or service fulfillment',
        'Your payment data is shared only with authorized payment processors'
      ]
    },
    {
      id: 'security',
      title: 'Security Measures',
      icon: Lock,
      content: [
        'All payment information is encrypted and transmitted via secure HTTPS protocols',
        'Razorpay is PCI-DSS compliant and follows industry best practices',
        'Payment data is used only for completing transactions',
        'After transactions, payment information is not retained on our servers',
        'Regular security audits and monitoring',
        'Multi-layer fraud detection and prevention systems'
      ]
    },
    {
      id: 'rights',
      title: 'Your Privacy Rights',
      icon: Shield,
      content: [
        'Access your personal data and transaction history',
        'Request corrections to your information',
        'Request deletion of your data (subject to legal requirements)',
        'Opt-out of marketing communications',
        'Withdraw consent for data processing',
        'Review Razorpay\'s Privacy Policy at razorpay.com/privacy/'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center text-white">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">Razorpay Payment Gateway Compliant</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Your privacy and payment security are our top priorities.
          </p>
          <div className="text-sm opacity-75">
            Effective Date: November 8, 2025
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hidden md:block">
          <svg viewBox="0 0 1440 120" className="w-full h-16 fill-green-100">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-green-600" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {privacySections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-all ${
                        activeSection === section.id
                          ? 'bg-green-50 text-green-600 border-l-4 border-green-600'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Introduction */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Protecting Your Privacy & Payment Data
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Cropaze is committed to protecting your privacy and secure handling of your personal and payment data, 
                    especially when you use Razorpay for transactions. This privacy policy explains how we collect, protect, 
                    and use your information to provide you with a safe and seamless experience.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                    <p className="text-sm text-blue-900 font-medium">
                      <strong>Important:</strong> By using our website and initiating a payment via Razorpay, 
                      you consent to the data collection and processing outlined in this policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Privacy Sections */}
            {privacySections.map((section, index) => {
              const Icon = section.icon;
              const isExpanded = expandedSections[section.id];
              
              return (
                <div 
                  key={section.id} 
                  id={section.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full p-8 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                        <Icon className="w-8 h-8 text-green-600" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
                        <p className="text-gray-500 text-sm mt-1">
                          {section.content.length} key points
                        </p>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </button>
                  
                  <div className={`transition-all duration-500 overflow-hidden ${
                    isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-8 pb-8">
                      <div className="grid gap-4 max-h-none">
                        {section.content.map((item, itemIndex) => (
                          <div 
                            key={itemIndex}
                            className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl"
                          >
                            <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Contact Section */}
            <div id="contact" className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl shadow-lg p-8 text-white">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-4">Questions About Your Privacy?</h2>
                <p className="opacity-90">
                  For questions about this Privacy Policy or Razorpay's data handling, feel free to reach out to us.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="opacity-90 text-sm">hello@cropaze.com</p>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="opacity-90 text-sm">+91 9599222799</p>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-xl mb-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-2">Address</h3>
                  <p className="opacity-90 text-sm">301, B-wing, Arvind Chambers, Andheri East, Mumbai - 400069</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Shield className="w-6 h-6 text-green-400" />
              <span className="text-lg font-semibold">Cropaze Privacy</span>
            </div>
            <p className="text-gray-400 mb-6">
              Committed to protecting your privacy and payment security.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Razorpay Privacy</a>
            </div>
            <div className="mt-6 text-xs text-gray-500">
              © 2025 Cropaze | Powered by SPH AGRO PVT LTD. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}