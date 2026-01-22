import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Widget from "./Widget/Widget";
import ThankYouPopup from "./ThankYouPopup";
import toast from "react-hot-toast";
import axios from "axios";
import useAuth from "../../hooks/useAuth";
import { login, logout, signup } from "../../redux/slice/Auth";
import { useDispatch, useSelector } from "react-redux";
import { Eye, EyeOff } from "lucide-react";

const LoginAndSignupPage = ({
  onClose = () => {},
  setIsAuthModalOpen,
  setShowWidget,
  currentMode,
  setCurrentMode,
  setShowPasswordForm,
}) => {
  const { user, token, loading, error, success } = useSelector(
    (state) => state.auth
  );
  const isAdmin = user?.is_superadmin === true;
  // const [currentMode, setCurrentMode] = useState('signin');
  const [isFlipped, setIsFlipped] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const cardRef = useRef(null);

  const handlePassword = () => {
    setIsAuthModalOpen(false);
    setShowPasswordForm(true);
  };

  // Check if mobile on mount and resize
  useEffect(() => {
    dispatch(logout());
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleSignUp = () => {
    setCurrentMode("signup");
  };

  const handleSignIn = () => {
    setCurrentMode("signin");
  };

  const handleSendLoginCode = async (e) => {
    // right now login using password only

    try {
      e.preventDefault();
      // setLoading(true);
      if (!email) {
        toast("Please enter your email");
        return;
      } else if (!password) {
        toast("Please enter your password");
        return;
      }
      const payload = {
        email: email,
        password: password,
      };
      const res = await dispatch(login(payload)).unwrap();

      // setIsFlipped(true);
      // setTimeout(() => {
      //   setCurrentMode('signin-code');
      //   setIsFlipped(false);
      // }, 300);
      setIsAuthModalOpen(false);
      toast.success(res?.message || "Logged in successfully");
      navigate("/dashboard");
    } catch (err) {
      // setLoading(false);
      // toast.error("Login failed. Please try again.");
      console.log(err);
    }
  };
  const path = "/dashboard";
  useEffect(() => {
    if (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "An error occurred"
      );
      return;
    }

    // Navigate only if we have an authenticated user (token or id)
    if (user && (user.token || user.user_id)) {
      // close modal if open and navigate
      setIsAuthModalOpen(false);
      navigate("/dashboard");
    }
  }, [error, user, navigate]);

  const handleSendVerificationCode = async (e) => {
    e.preventDefault();
    try {
      // setLoading(true);
      if (!email) {
        toast("Please fill in all fields");
        return;
      } else if (!password) {
        toast("Please fill in all fields");
        return;
      }
      const payload = {
        name: name,
        phone: phone,
        email: email,
        password: password,
        is_active: true,
        is_verified: false,
        is_admin: true,
        is_superadmin: false,
      };
      const res = await dispatch(signup(payload)).unwrap();
      toast.success("Signup successful! Please login now.");
      setTimeout(() => {
        setCurrentMode("signin");
        setIsFlipped(false);
      }, 300);
    } catch (err) {
      console.log(err);
      // setLoading(false);
      // toast.error(
      //    "Signup failed. Please try again."
      // );
    }
  };

  const handleBackToSignIn = () => {
    setCurrentMode("signin");
    setVerificationCode("");
  };

  const handleBackToSignUp = () => {
    setCurrentMode("signup");
    setVerificationCode("");
  };

  const handleStartFreeTrial = (e) => {
    e.preventDefault();
    setCurrentMode("signup");
  };

  const handleVerifySignIn = (e) => {
    e.preventDefault();
    if (verificationCode.length === 6) {
      alert("Sign in successful!");
      navigate("/dashboard");
      onClose();
    } else {
      alert("Please enter a valid 6-digit code");
    }
  };

  const handleVerifySignUp = (e) => {
    e.preventDefault();
    if (verificationCode.length === 6) {
      // Show thank you popup instead of alert
      // setShowThankYou(true);
      // onClose()
      setIsAuthModalOpen(false);
      setShowWidget(true);
    } else {
      alert("Please enter a valid 6-digit code");
    }
  };

  const handleCloseThankYou = () => {
    setShowThankYou(false);
    // Open the Widget popup after closing thank you popup
    setShowWidget(true);
  };

  const handleGoHome = () => {
    setShowThankYou(false);
    navigate("/dashboard");
    onClose();
  };

  const SocialIcon = ({ type, children }) => (
    <button
      type="button"
      className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center mx-1 text-gray-500 transition-all duration-300 hover:bg-gray-100"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        alert(`${type} sign-in would be handled here`);
      }}
    >
      {children}
    </button>
  );

  const FacebookIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );

  const InstagramIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );

  const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  );

  // Code verification screens (mobile optimized)
  if (currentMode === "c" || currentMode === "signup-code") {
    const isSignIn = currentMode === "signin-code";

    return (
      <>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="w-full max-w-md mx-auto">
            <div
              ref={cardRef}
              className={`relative bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center transition-all duration-500 select-none cursor-grab active:cursor-grabbing ${
                isFlipped ? "transform rotateY-180" : ""
              }`}
              style={{
                transition: "all 0.3s ease-out",
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all duration-200 z-10"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <span className="text-white text-2xl font-bold">C</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                {isSignIn ? "Check Your Email" : "Verify Your Email"}
              </h1>
              <p className="text-gray-500 mb-8 text-sm sm:text-base px-2">
                We've sent a {isSignIn ? "login" : "verification"} code to{" "}
                {email}
              </p>

              <form
                onSubmit={isSignIn ? handleVerifySignIn : handleVerifySignUp}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="000000"
                  value={verificationCode}
                  onChange={(e) =>
                    setVerificationCode(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all duration-200 text-center text-xl sm:text-2xl tracking-widest"
                  maxLength="6"
                  onClick={(e) => e.stopPropagation()}
                />

                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-600 transition-all duration-200 text-sm sm:text-base"
                  onClick={(e) => e.stopPropagation()}
                >
                  {isSignIn ? "Verify & Sign In" : "Verify & Create Account"}
                </button>

                <button
                  type="button"
                  className="w-full bg-gray-100 text-gray-600 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all duration-200 text-sm sm:text-base"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert("Verification code resent!");
                  }}
                >
                  Resend Code
                </button>
              </form>

              <button
                type="button"
                onClick={isSignIn ? handleBackToSignIn : handleBackToSignUp}
                className="text-gray-500 hover:text-gray-700 text-sm mt-6 transition-colors duration-200"
              >
                ← Back to {isSignIn ? "Sign In" : "Sign Up"}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Mobile Layout
  if (isMobile) {
    return (
      <>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="w-full max-w-sm mx-auto">
            <div
              ref={cardRef}
              className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500 select-none cursor-grab active:cursor-grabbing"
              style={{
                transition: "all 0.3s ease-out",
              }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all duration-200 z-50"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Header Section */}
              <div className="bg-gradient-to-br from-indigo-300 to-green-600 text-white text-center py-8 px-6">
                <h2 className="text-2xl font-bold mb-2">
                  {currentMode === "signup" ? "Join Cropaze" : "Welcome Back"}
                </h2>
                <p className="text-sm opacity-90">
                  {currentMode === "signup"
                    ? "Create your account to get started"
                    : "Sign in to your account"}
                </p>
              </div>

              {/* Form Section */}
              <div className="p-6">
                {/* <div className="flex justify-center mb-4">
                  <SocialIcon type="Facebook">
                    <FacebookIcon />
                  </SocialIcon>
                  <SocialIcon type="Instagram">
                    <InstagramIcon />
                  </SocialIcon>
                  <SocialIcon type="Twitter">
                    <TwitterIcon />
                  </SocialIcon>
                </div> */}
                {currentMode === "signup" ? (
                  <p className="text-xs text-gray-600 text-center mb-6">
                    Start your 14-day free trial today
                  </p>
                ) : (
                  ""
                )}

                <form
                  onSubmit={
                    currentMode === "signup"
                      ? handleSendVerificationCode
                      : handleSendLoginCode
                  }
                  className="space-y-4"
                >
                  {currentMode === "signup" ? (
                    <>
                      <input
                        id="name"
                        type="name"
                        placeholder="Name"
                        autoComplete="false"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                        required
                        // onClick={(e) => e.stopPropagation()}
                      />

                      <input
                        id="signup-email"
                        type="email"
                        placeholder="Email"
                        autoComplete="false"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                        required
                        onClick={(e) => e.stopPropagation()}
                      />
                      {/* {error && (
                    <p className="text-red-500 text-xs text-left">
                      {typeof error === "string"
                        ? error
                        : error?.message || "An error occurred"}
                    </p>
                  )}   */}
                      <input
                        type="tel"
                        id="phone"
                        placeholder="Number"
                        autoComplete="false"
                        value={phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                          if (value.length <= 10) setPhone(value);
                        }}
                        maxLength={10}
                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                        required
                      />

                      <div className="relative w-full">
                        <input
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password"
                          className="w-full px-4 py-3 pr-12 bg-gray-50 rounded-lg text-sm outline-none
               transition-all duration-300 focus:bg-gray-100"
                          required
                        />

                        <button
                          type="button"
                          onClick={togglePassword}
                          className="absolute right-3 top-1/2 flex justify-end -translate-y-1/2 
               text-gray-500 hover:text-gray-700"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <input
                        id="login-email"
                        type="email"
                        placeholder="Email"
                        autoComplete="false"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                        required
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="relative w-full">
                        <input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password"
                          className="w-full px-4 py-3 pr-12 bg-gray-50 rounded-lg text-sm outline-none
               transition-all duration-300 focus:bg-gray-100"
                          required
                        />

                        <button
                          type="button"
                          onClick={togglePassword}
                          className="absolute right-3 top-1/2 flex justify-end -translate-y-1/2 
               text-gray-500 hover:text-gray-700"
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          {showPassword ? (
                            <EyeOff size={20} />
                          ) : (
                            <Eye size={20} />
                          )}
                        </button>
                      </div>
                    </>
                  )}

                  {currentMode === "signin" && (
                    <button
                      type="button"
                      onClick={handlePassword}
                      aria-label="show-password-form"
                      className="w-full text-gray-600 mx-auto text-xs text-center transition-colors duration-300 hover:text-purple-600"
                    >
                      Forgot Your Password?
                    </button>
                  )}

                  <button
                    disabled={loading}
                    type="submit"
                    aria-label="form-submit-btn"
                    className="w-full mx-auto rounded-full bg-gradient-to-br from-indigo-300 to-green-600 text-white text-xs font-bold py-3 px-6 tracking-wider uppercase transition-all duration-300 hover:shadow-lg active:scale-95 flex justify-center"
                    // onClick={(e) => e.stopPropagation()}
                  >
                    Submit
                  </button>
                </form>

                {/* Mode Switch */}
                <div className="text-center mt-6 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    {currentMode === "signup"
                      ? "Already have an account?"
                      : "Don't have an account?"}
                  </p>
                  <button
                    type="button"
                    aria-label="form-change-btn"
                    onClick={
                      currentMode === "signup" ? handleSignIn : handleSignUp
                    }
                    className="text-green-600 hover:text-green-700 font-semibold text-sm mt-1 transition-colors duration-300"
                  >
                    {currentMode === "signup" ? "Sign In" : "Start Free Trial"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Desktop Layout
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-hidden">
        <div className="w-full max-w-4xl mx-auto">
          <div
            ref={cardRef}
            className={`relative w-full h-[28rem] bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-700 ease-in-out select-none cursor-grab active:cursor-grabbing ${
              isFlipped ? "transform rotateY-180" : ""
            }`}
            style={{
              transition: "all 0.7s ease-in-out",
            }}
          >
            {/* Sign In Form Container */}
            <div
              className={`absolute top-0 h-full w-1/2 transition-all duration-700 ease-in-out ${
                currentMode === "signup" ? "transform translate-x-full" : ""
              }`}
              style={{ left: 0, zIndex: currentMode === "signin" ? 2 : 1 }}
            >
              <div className="bg-white flex items-center justify-center flex-col px-8 py-5 h-full text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                  Sign In
                </h1>
                {/* <div className="flex mb-4">
                  <SocialIcon type="Facebook">
                    <FacebookIcon />
                  </SocialIcon>
                  <SocialIcon type="Instagram">
                    <InstagramIcon />
                  </SocialIcon>
                  <SocialIcon type="Twitter">
                    <TwitterIcon />
                  </SocialIcon>
                </div> */}
                {/* <span className="text-xs text-gray-600 mb-6">Start your 14-day free trial today</span> */}

                <form
                  onSubmit={handleSendLoginCode}
                  className="w-full space-y-4"
                >
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="false"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100 focus:-translate-y-0.5 focus:shadow-md"
                    required
                    // onClick={(e) => e.stopPropagation()}
                  />
                  <div className="relative w-full">
                    <input
                      id="login-password"
                      autoComplete="false"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                      required
                    />

                    <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handlePassword}
                    aria-label="show-password-form"
                    className="block w-full text-gray-600 text-center  text-xs no-underline my-3 transition-colors duration-300 hover:text-purple-600"
                  >
                    Forgot Your Password?
                  </button>

                  <button
                    disabled={loading}
                    type="submit"
                    aria-label="form-submit-btn"
                    className="rounded-full border-none bg-gradient-to-br from-indigo-300 to-green-600 text-white text-xs font-bold py-3 px-11 tracking-wider uppercase transition-all duration-300 cursor-pointer mt-3 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                    // onClick={(e) => e.stopPropagation()}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>

            {/* Sign Up Form Container */}
            <div
              className={`absolute top-0 h-full w-1/2 transition-all duration-700 ease-in-out ${
                currentMode === "signup"
                  ? "transform translate-x-full opacity-100"
                  : "opacity-0"
              }`}
              style={{ left: 0, zIndex: currentMode === "signup" ? 5 : 1 }}
            >
              <div className="bg-white flex items-center justify-center flex-col px-8 py-5 h-full text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                  Create your Account
                </h1>
                {/* <div className="flex mb-4">
                  <SocialIcon type="Facebook">
                    <FacebookIcon />
                  </SocialIcon>
                  <SocialIcon type="Instagram">
                    <InstagramIcon />
                  </SocialIcon>
                  <SocialIcon type="Twitter">
                    <TwitterIcon />
                  </SocialIcon>
                </div> */}
                <span className="text-xs text-gray-600 mb-6">
                  Start your 14-day free trial today
                </span>

                <form
                  onSubmit={handleSendVerificationCode}
                  className="w-full space-y-4"
                >
                  <input
                    id="name"
                    type="name"
                    autoComplete="false"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                    required
                    // onClick={(e) => e.stopPropagation()}
                  />
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="false"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100 focus:-translate-y-0.5 focus:shadow-md"
                    required
                    // onClick={(e) => e.stopPropagation()}
                  />
                  {/* {error && (
                    <p className="text-red-500 text-xs text-left">
                      {typeof error === "string"
                        ? error
                        : error?.message || "An error occurred"}
                    </p>
                  )}   */}
                  <input
                    type="tel"
                    id="phone"
                    autoComplete="false"
                    placeholder="phone number"
                    value={phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                      if (value.length <= 10) setPhone(value);
                    }}
                    maxLength={10}
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                    required
                  />

                  <div className="relative w-full">
                    <input
                      id="signup-password"
                      autoComplete="false"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg text-sm outline-none transition-all duration-300 focus:bg-gray-100"
                      required
                    />

                    <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>

                  <button
                    disabled={loading}
                    type="submit"
                    className="rounded-full border-none  bg-gradient-to-br from-indigo-300 to-green-600 text-white text-xs font-bold py-3 px-11 tracking-wider uppercase transition-all duration-300 cursor-pointer mt-6 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                    // onClick={(e) => e.stopPropagation()}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>

            {/* Overlay Container */}
            <div
              className={`absolute top-0 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-50 ${
                currentMode === "signup" ? "transform -translate-x-full" : ""
              }`}
              style={{ left: "50%" }}
            >
              <div
                className={`bg-gradient-to-br from-indigo-300 to-green-600 text-white relative h-full transition-transform duration-700 ease-in-out ${
                  currentMode === "signup" ? "transform translate-x-1/2" : ""
                }`}
                style={{ left: "-100%", width: "200%" }}
              >
                {/* Welcome Back Panel (Left) */}
                <div
                  className={`absolute flex items-center justify-center flex-col p-8 text-center top-0 h-full w-1/2 transition-transform duration-700 ease-in-out ${
                    currentMode === "signup"
                      ? "transform translate-x-0"
                      : "transform -translate-x-1/5"
                  }`}
                >
                  <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
                  <p className="text-lg font-light leading-relaxed mb-8 opacity-90 max-w-sm">
                    Enter your personal details to use all of site features
                  </p>
                  <div className="mt-4">
                    <span className="text-white text-sm opacity-90">
                      Already have an account?{" "}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setCurrentMode("signin");
                      }}
                      className="text-purple-800 hover:underline text-md font-semibold no-underline transition-colors duration-300 hover:text-green-200 cursor-pointer bg-transparent border-none ml-1"
                    >
                      Sign In
                    </button>
                  </div>
                </div>

                {/* Hello Friend Panel (Right) */}
                <div
                  className={`absolute flex items-center justify-center flex-col p-8 text-center top-0 h-full w-1/2 right-0 transition-transform duration-700 ease-in-out ${
                    currentMode === "signup"
                      ? "transform translate-x-1/5"
                      : "transform translate-x-0"
                  }`}
                >
                  <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
                  <p className="text-lg font-light leading-relaxed mb-8 opacity-90 max-w-sm">
                    Sign in to your Cropaze account
                  </p>
                  <p className="text-sm">Don't have an account?</p>
                  <button
                    type="button"
                    aria-label="form-change-btn"
                    onClick={handleStartFreeTrial}
                    className="text-purple-800 hover:underline text-md font-semibold no-underline mt-2 transition-colors duration-300 hover:text-red-200 cursor-pointer bg-transparent border-none"
                  >
                    Start Free Trial
                  </button>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all duration-200 z-50"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginAndSignupPage;
