import React, { useState, useEffect } from 'react';
import CropazeSplitAuthForm from '../../auth/LoginAndSignupPage';
import { Link, useNavigate } from 'react-router-dom';
import "./navbar.css"
import Widget from '../../auth/Widget/Widget';
import ThankYouPopup from '../../auth/ThankYouPopup';
import logo from "../../../assets/images/croprazelogo.png"
import useAuth from '../../../hooks/useAuth';
import { useSelector } from 'react-redux';
import { User } from "lucide-react";
import { FaTimes } from 'react-icons/fa';
import LanguageSwitcher from '../../Language';
import PassReset from '../../auth/PassReset';
import { IoMdMenu } from 'react-icons/io';
import { FiMenu } from 'react-icons/fi';

export const Navbar = () => {
  const { user, token, loading, error } = useSelector((state) => state.auth);
  // const isAdmin = user?.is_superadmin === true
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [currentMode, setCurrentMode] = useState('signin');
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const handleCloseThankYou = () => setShowThankYou(false);
  const [loadingState, setLoadingState] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // For dropdown
  const navigate = useNavigate()
  const navItems = [
    { name: 'Features', id: 'features' },
    { name: 'Why Cropaze', id: 'why-cropaze' },
    { name: 'Benefits', id: 'benefits' },
    // { name: 'News & Prices', id: 'news-prices' },
    { name: 'Pricing', id: 'price' },
    { name: 'Faq', id: 'faq' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
    setActiveSection(sectionId);
  };

  // Enhanced scroll effects
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);

      const sections = navItems.map(item => item.id);
      const navbarHeight = 80;

      // If we're at the very top of the page, set home as active
      if (scrollPosition < 100) {
        setActiveSection('home');
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= navbarHeight + 50) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCloseWidget = () => {
    setShowWidget(false);
    // onClose(); // Close the main auth form after widget is closed
  };

  const handleGoHome = () => {
    setShowThankYou(false);
    navigate("/dashboard");
    onClose();
  };
  const handleNavigation = (sectionId) => {
    navigate("/")
    if (sectionId === 'home' || sectionId === '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
    } else if (sectionId === 'contact') {
      navigate('/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('contact');
    } else {
      // Check if we're on the home page
      if (window.location.pathname !== '/') {
        // Navigate to home first, then scroll to section after navigation
        navigate('/');
        // Use setTimeout to wait for navigation to complete
        setTimeout(() => {
          scrollToSection(sectionId);
          setActiveSection(sectionId);
        }, 100);
      } else {
        // We're already on home page, just scroll
        scrollToSection(sectionId);
        setActiveSection(sectionId);
      }
    }

    setIsMobileMenuOpen(false);
  };
const route = "/dashboard"
  const handleDashboard = (path) => {
       navigate(path)
  }
  // Handle logo click specifically
  const handleLogoClick = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
    setIsMobileMenuOpen(false);
  };

  const handleSignIn = () => {
    setIsAuthModalOpen(true);
    setCurrentMode('signin');
    setIsMobileMenuOpen(false); // Close mobile menu when opening modal
  };

  const handleSignUp = () => {
    setIsAuthModalOpen(true);
    setCurrentMode('signup');
    setIsMobileMenuOpen(false); // Close mobile menu when opening modal
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const isActiveSection = (sectionId) => {
    return activeSection === sectionId;
  };

  // Close modal when clicking outside
  const handleModalBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeAuthModal();
    }
  };

  // Close modal on escape key and mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isAuthModalOpen) {
          closeAuthModal();
        }
        if (isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (token) {
      setLoadingState(true);
    }
  }, [token]);


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.clear()
    setLoadingState(false);
    setIsOpen(false);
    window.location.href = "/";
     window.location.reload();
    // navigate("/");
  }


  return (
    <div>
      {/* Enhanced Fixed Navbar - Transparent initially, colored when scrolled */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
        ? 'bg-green-600/95 backdrop-blur-lg shadow-lg border-b border-green-500/50'
        : 'bg-transparent backdrop-blur-none shadow-none border-b border-transparent'
        }`}>
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo with dynamic colors based on scroll state */}
            <div className="flex items-center w-100">
              <img src={logo} alt="cropaze-logo" className=' w-36 rounded-md' onClick={handleLogoClick} />
            </div>

            {/* Enhanced Desktop Navigation with modern hover effects */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-center space-x-1">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNavigation(item.id)}
                    className={`relative px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg group ${isActiveSection(item.id)
                      ? 'text-white'
                      : 'text-white/90 hover:text-white'
                      }`}
                  >
                    <span className="relative z-10">{item.name}</span>

                    {/* Animated background on hover */}
                    <div className={`absolute inset-0 rounded-lg transform scale-0 group-hover:scale-100 transition-transform duration-300 ${isActiveSection(item.id) ? 'scale-100' : ''
                      }`}></div>

                    {/* Active indicator */}
                    <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-white rounded-full transition-all duration-300 ${isActiveSection(item.id) ? 'w-3/4' : 'w-0 group-hover:w-1/2'
                      }`}></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Sign In & Sign Up Buttons - Desktop */}
            {/* <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={handleSignIn}
                className="relative text-white/90 hover:text-white px-5 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg group overflow-hidden"
              >
                <span className="relative z-10">Sign In</span>
                <div className="absolute inset-0 bg-white/10 transform scale-0 group-hover:scale-100 transition-transform duration-300 rounded-lg"></div>
              </button>

              <button
                onClick={handleSignUp}
                className="relative bg-white text-green-600 hover:text-green-700 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 group overflow-hidden"
              >
                <span className="relative z-10">Start Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-white transform translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
            </div> */}


            <div className="hidden lg:flex items-center space-x-4 relative">
              <div>
              {/* <LanguageSwitcher/> */}
            </div>
              {!loadingState ? (
                <>
                  <button
                  aria-label='login-btn'
                    onClick={handleSignIn}
                    className="w-full text-center px-4 py-3 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
                  >
                    Sign In
                  </button>
                  {/* <button
                    onClick={handleSignUp}
                    className="w-full bg-white text-green-600 hover:text-green-700 hover:bg-gray-50 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  >
                    Start Free Tria
                  </button> */}
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-base font-medium  text-white transition-all duration-300"
                  >
                    <User className="w-5 h-5" />
                    Hi {user?.name.toUpperCase()}
                  </button>

                  {/* Dropdown */}
                  {isOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200">
                      <button
                       onClick={() => handleDashboard(route)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-xl"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-b-xl"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Enhanced Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 group"
                aria-expanded="false"
              >
               <FiMenu size={24}/>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Navigation Menu */}
      <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${isMobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        {/* Menu Content */}
        <div className={`absolute top-0 right-0 h-full w-full max-w-sm bg-green-600 shadow-2xl transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
          {/* Header */}
          <div className="w-full flex items-center justify-between  border-b border-green-500/50">
            <div className="flex items-center space-x-3 mx-auto" onClick={handleLogoClick}>
              <img src={logo} alt="cropaze-logo" className="w-40 h-36 rounded-md" />
            </div>

            <button
            aria-label='navbar-close-btn'
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 absolute top-0 right-0 w-full flex justify-end  rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <FaTimes size={24}/>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-6 py-4 space-y-1 flex-1 overflow-y-auto">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.id)}
                className={`flex items-center w-full text-left px-4 py-4 text-base font-medium transition-all duration-300 rounded-xl group ${isActiveSection(item.id)
                  ? 'text-white bg-white/20 shadow-sm'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="relative flex-1">
                  {item.name}
                  <div className={`absolute -bottom-1 left-0 h-0.5 bg-white rounded-full transition-all duration-300 ${isActiveSection(item.id) ? 'w-full' : 'w-0 group-hover:w-3/4'
                    }`}></div>
                </span>
                {isActiveSection(item.id) && (
                  <div className="w-2 h-2 bg-white rounded-full ml-2"></div>
                )}
              </button>
            ))}
          </div>

          {/* Auth Buttons */}
          {/* <div className="p-6 space-y-3 border-t border-green-500/50">
            <button
              onClick={handleSignIn}
              className="w-full text-center px-4 py-3 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
            >
              Sign In
            </button>
            <button
              onClick={handleSignUp}
              className="w-full bg-white text-green-600 hover:text-green-700 hover:bg-gray-50 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            >
              Start Free Trial
            </button>
          </div> */}
          <div className="p-6 space-y-3 border-t border-green-500/50 relative">
          <div className='w-full'>
              {/* <LanguageSwitcher/> */}
            </div>
            {!loadingState ? (
              <>
                <button
                  onClick={handleSignIn}
                  className="w-full text-center px-4 py-3 text-base font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  Sign In
                </button>
                <button
                  onClick={handleSignUp}
                  className="w-full bg-white text-green-600 hover:text-green-700 hover:bg-gray-50 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                  Start Free Trial
                </button>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setIsOpen((prev) => !prev)}
                  className="flex items-center gap-2 w-full px-4 py-3 rounded-xl text-base font-medium bg-white text-green-600 hover:bg-gray-50 transition-all duration-300"
                >
                  <User className="w-5 h-5" />
                  Hi {user?.name}
                </button>

                {/* Dropdown */}
                {isOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200">
                    <button
                      onClick={() => handleDashboard(route)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-xl"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-b-xl"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Authentication Modal */}
      {isAuthModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={handleModalBackdropClick}
        >
          {/* Blurred Background Overlay */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

          {/* Modal Content */}
          <div className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <div className="animate-modal-in">
              <CropazeSplitAuthForm onClose={closeAuthModal} setShowPasswordForm={setShowPasswordForm} setIsAuthModalOpen={setIsAuthModalOpen} setShowWidget={setShowWidget} setCurrentMode={setCurrentMode} currentMode={currentMode} />
            </div>
          </div>
        </div>
      )}

      {showWidget && <Widget onClose={handleCloseWidget} setShowThankYou={setShowThankYou} />}

      {showThankYou && (
        <ThankYouPopup
          onClose={handleCloseThankYou}
          onGoHome={handleGoHome}
        />
      )}

     {showPasswordForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    {/* Blurred Background Overlay */}
    <div
      className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      onClick={() => setShowPasswordForm(false)}
    />

    {/* Modal Content */}
    <div
      className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="animate-modal-in">
        <PassReset
          setShowPasswordForm={setShowPasswordForm}
          setIsAuthModalOpen={setIsAuthModalOpen}
        />
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default Navbar;




