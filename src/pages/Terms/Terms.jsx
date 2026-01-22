import React, { useState, useEffect } from 'react';
import { Shield, Eye, Lock, Users, Database, Globe, ChevronDown, ChevronUp, Mail, Phone, MapPin, Check, Leaf } from 'lucide-react';

export default function Terms() {
  const [expandedSections, setExpandedSections] = useState({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.pageYOffset / totalHeight) * 100;
      setScrollProgress(progress);

      // Update active section based on scroll position
      const sections = ['introduction', 'license', 'accounts', 'data-privacy', 'service-availability', 'payment-terms'];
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

  const termsSections = [
    {
      id: 'introduction',
      title: 'Introduction',
      icon: Leaf,
      content: [
        'Welcome to GreenHarvest Farm Solutions agricultural services',
        'These Terms govern your use of our farming consultation platform',
        'By accessing our services, you accept and agree to these terms',
        'If you disagree with any terms, please discontinue use of our services',
        'We reserve the right to modify these terms with advance notice',
        'Continued use after changes constitutes acceptance of new terms'
      ]
    },
    {
      id: 'license',
      title: 'Agricultural Services License',
      icon: Shield,
      content: [
        'Permission granted to access farming consultation services temporarily',
        'We reserve the right to withdraw services without prior notice',
        'You may not redistribute our proprietary farming techniques',
        'Unauthorized use for illegal agricultural activities is prohibited',
        'Reverse engineering of our farming methodologies is forbidden',
        'All materials remain our intellectual property and cannot be copied'
      ]
    },
    {
      id: 'accounts',
      title: 'Farmer Accounts',
      icon: Users,
      content: [
        'Account information must be accurate, complete, and current at all times',
        'You are responsible for safeguarding your password and account security',
        'All activities under your account are your sole responsibility',
        'Maintain confidentiality of account credentials at all times',
        'Restrict access to your computer and farming management devices',
        'Notify us immediately of any unauthorized account access'
      ]
    },
    {
      id: 'data-privacy',
      title: 'Agricultural Data and Privacy',
      icon: Database,
      content: [
        'We collect crop yields, soil conditions, and weather pattern data',
        'Farming practices and equipment usage information is processed',
        'Data is used to improve services and provide better recommendations',
        'Your farming data remains confidential and secure',
        'No sharing with third parties without your explicit consent',
        'Data sharing only occurs when legally required by authorities'
      ]
    },
    {
      id: 'service-availability',
      title: 'Service Availability',
      icon: Globe,
      content: [
        'Services available seasonally and may be affected by weather conditions',
        'Peak season availability: March through October annually',
        'Limited services offered during November through February',
        'Emergency agricultural consultations available year-round',
        'Equipment availability may impact service delivery schedules',
        'We strive for consistent service but cannot guarantee uninterrupted access'
      ]
    },
    {
      id: 'payment-terms',
      title: 'Payment and Liability',
      icon: Lock,
      content: [
        'Payment due according to agreed schedule for agricultural services',
        'Late payments may result in service suspension and additional fees',
        'All fees are non-refundable except in cases of our service failure',
        'Agricultural activities involve inherent risks beyond our control',
        'We cannot guarantee specific crop yields or financial outcomes',
        'Our liability is limited to the amount paid for our services'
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
            <Leaf className="w-5 h-5" />
            <span className="text-sm font-medium">Your Farm Data is Protected</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Terms and Conditions
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Please read these terms carefully before using our farming services.
          </p>
          <div className="text-sm opacity-75">
            Last updated: August 22, 2025 • Farming Season 2025
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hidden md:block">
          <svg viewBox="0 0 1440 120" className="w-full h-16 fill-green-100">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,69.3C960,85,1056,107,1152,112C1248,117,1344,107,1392,101.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          
          {/* Section 1 - Introduction */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              1. Introduction
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Welcome to GreenHarvest Farm Solutions. These Terms and Conditions ("Terms", "Terms and Conditions") govern 
              your use of our agricultural services and website operated by GreenHarvest Farm Solutions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using our farming services, you accept and agree to be bound by the terms and provision of this 
              agreement. If you do not agree to abide by the above, please do not use our services.
            </p>
          </div>

          {/* Section 2 - Agricultural Services License */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              2. Agricultural Services License
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Permission is granted to access our farming consultation services on a temporary basis, and we reserve the right to 
              withdraw or amend the service we provide without notice. We will not be liable if for any reason our service is 
              unavailable at any time or for any period.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">You must not:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>redistribute our proprietary farming techniques without authorization</li>
              <li>use our services for illegal agricultural activities</li>
              <li>attempt to reverse engineer our farming methodologies</li>
              <li>remove any copyright or other proprietary notations from materials</li>
              <li>transfer materials to another person or mirror materials on any other server</li>
            </ul>
          </div>

          {/* Section 3 - Farmer Accounts */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              3. Farmer Accounts
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              When you create a farmer account with us, you must provide information that is accurate, complete, and current at all times. 
              You are responsible for safeguarding the password and for all activities that occur under your account.
            </p>
            <div className="bg-green-50 border-l-4 border-green-600 p-4 my-6">
              <p className="text-green-800">
                <strong>Important:</strong> You are solely responsible for maintaining the confidentiality of your account credentials 
                and for restricting access to your computer or device.
              </p>
            </div>
          </div>

          {/* Section 4 - Agricultural Data and Privacy */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              4. Agricultural Data and Privacy
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We collect and process agricultural data including but not limited to crop yields, soil conditions, weather patterns, 
              and farming practices. This information is used to improve our services and provide better recommendations.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Your farming data will be kept confidential and will not be shared with third parties without your explicit consent, 
              except as required by law.
            </p>
          </div>

          {/* Section 5 - Service Availability */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              5. Service Availability
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our farming consultation services are available seasonally and may be affected by weather conditions, equipment availability, 
              and agricultural cycles. We strive to provide consistent service but cannot guarantee uninterrupted access.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Peak season: March - October</li>
              <li>Limited services: November - February</li>
              <li>Emergency consultations available year-round</li>
            </ul>
          </div>

          {/* Section 6 - Payment Terms */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-green-600">
              6. Payment Terms
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Payment for our agricultural services is due according to the agreed schedule. Late payments may result in service 
              suspension and additional fees.
            </p>
            <p className="text-gray-700 leading-relaxed">
              All fees are non-refundable except in cases of service failure on our part or as required by applicable consumer protection laws.
            </p>
          </div>

          {/* Section 7 - Limitation of Liability */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              7. Limitation of Liability
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Agricultural activities involve inherent risks including weather variability, pest issues, and market fluctuations. 
              While we provide expert guidance, we cannot guarantee specific crop yields or financial outcomes.
            </p>
            <div className="bg-green-50 border-l-4 border-green-600 p-4 my-6">
              <p className="text-green-800">
                <strong>Notice:</strong> Our liability is limited to the amount paid for our services. We are not responsible for 
                crop failures due to factors beyond our control.
              </p>
            </div>
          </div>

          {/* Section 8 - Termination */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              8. Termination
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, 
              including but not limited to a breach of the Terms.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Upon termination, your right to use the service will cease immediately, but data retention policies will remain in effect.
            </p>
          </div>

          {/* Section 9 - Governing Law */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              9. Governing Law
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              These Terms shall be interpreted and governed by the laws of the State of Agriculture Valley, without regard to its 
              conflict of law provisions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Any disputes arising from these terms will be resolved through binding arbitration in accordance with agricultural industry standards.
            </p>
          </div>

          {/* Section 10 - Changes to Terms */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-green-600 mb-4 pb-2 border-b-2 border-green-600">
              10. Changes to Terms
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, 
              we will try to provide at least 30 days notice prior to any new terms taking effect.
            </p>
            <p className="text-gray-700 leading-relaxed">
              What constitutes a material change will be determined at our sole discretion. Continued use of our service after changes 
              constitutes acceptance of new terms.
            </p>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Contact Our Farm Support Team</h3>
            <p className="mb-6">If you have any questions about these Terms and Conditions, please contact us:</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="mb-2"><strong>Email:</strong> <a href="mailto:support@greenharvest.com" className="underline">support@greenharvest.com</a></p>
                <p className="mb-2"><strong>Phone:</strong> +1 (555) FARM-HELP</p>
              </div>
              <div>
                <p className="mb-2"><strong>Address:</strong> 456 Agriculture Lane, Farm Valley, State 54321</p>
                <p><strong>Office Hours:</strong> Monday - Friday, 8:00 AM - 6:00 PM (Farming Season)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      {/* <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Leaf className="w-6 h-6 text-green-400" />
              <span className="text-lg font-semibold">GreenHarvest Terms</span>
            </div>
            <p className="text-gray-400 mb-6">
              Clear terms for transparent farming partnerships and agricultural excellence.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Service Agreement</a>
            </div>
            <div className="mt-6 text-xs text-gray-500">
              © 2025 GreenHarvest Farm Solutions. All rights reserved. Trusted by farmers worldwide.
            </div>
          </div>
        </div>
      </footer> */}
    </div>
  );
}