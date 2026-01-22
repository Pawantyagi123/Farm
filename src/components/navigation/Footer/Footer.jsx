import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./footer.css";
import logo from "../../../assets/images/croprazelogo.png"

const Footer = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert("Thank you for subscribing!");
      setEmail("");
    }
  };

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  };

  const handleCompanyLinks = (data) => {
    console.log(data, "data");
    switch (data) {
      case "contact":
        return navigate("/contact");
      case "about":
        return navigate("/about");
      case "term":
        return navigate("/terms");
      case "privacy":
        return navigate("/privacy");
      default:
        return navigate("/");
    }
  };

  const handleScroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            {/* Company Info */}
            <div className="footer-section">
              
               <div className="w-full">
              <img src={logo} alt="cropaze-logo" className=' w-26 h-32 ' />
            </div>
              <p>
                Smart farm management platform that helps farmers grow more and
                work less.
              </p>
              <div className="social-links">
                <a href="https://x.com/cropaze" className="social-link" aria-label="Twitter">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/cropaze" className="social-link" aria-label="LinkedIn">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@Cropaze" className="social-link" aria-label="youtube">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                  >
                    <path d="M23.498 6.186a2.965 2.965 0 0 0-2.085-2.098C19.593 3.5 12 3.5 12 3.5s-7.593 0-9.413.588a2.965 2.965 0 0 0-2.085 2.098A30.222 30.222 0 0 0 0 12a30.222 30.222 0 0 0 .502 5.814 2.965 2.965 0 0 0 2.085 2.098C4.407 20.5 12 20.5 12 20.5s7.593 0 9.413-.588a2.965 2.965 0 0 0 2.085-2.098A30.222 30.222 0 0 0 24 12a30.222 30.222 0 0 0-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61581288241905" className="social-link" aria-label="facebook">
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                  >
                    <path d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.991 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.412c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.492 0-1.954.926-1.954 1.875v2.25h3.328l-.531 3.47h-2.797v8.385C19.612 22.954 24 17.991 24 12z" />
                  </svg>
                </a>
                <a href="https://www.instagram.com/cropaze_/" className="social-link" aria-label="instagram">
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                  >
                    <path
                      fill="none"
                      stroke="#EEEEEE"
                      strokeWidth="2"
                      d="M16 2H8C4.686 2 2 4.686 2 8v8c0 3.314 2.686 6 6 6h8c3.314 0 6-2.686 6-6V8c0-3.314-2.686-6-6-6z"
                    />

                    <circle
                      fill="none"
                      stroke="#EEEEEE"
                      strokeWidth="2"
                      cx="12"
                      cy="12"
                      r="3.5"
                    />

                    <circle
                      fill="none"
                      stroke="#EEEEEE"
                      strokeWidth="2"
                      cx="17.5"
                      cy="6.5"
                      r="1"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Support */}
            <div className="footer-section">
              <h3>Support</h3>
              <ul className="footer-links">
                <li>
                 <a href="/contact" target="_blank">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="/contact" target="_blank"  >
                    Contact Us
                  </a>
                </li>
                
              </ul>
            </div>

            {/* Company */}
            <div className="footer-section">
              <h3>Company</h3>
              <ul className="footer-links">
                <li>
                  <a href="/about" target="_blank" >
                    About
                  </a>
                </li>
                
                <li>
                  <a href="/privacy" target="_blank" >
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="/term" target="_blank" >
                    Terms
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3>Contact Info</h3>
              <ul className="footer-contact-list">
                <li className="contact-item">
                  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="16" rx="2"/>
                    <path d="M3 8l9 6 9-6"/>
                  </svg>
                  <a href="mailto:hello@cropaze.com">hello@cropaze.com</a>
                </li>
                 <li className="contact-item">
                  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <a href="tel:+919599222799">+91 9599222799</a>
                </li>
                <li className="contact-item">
                  <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>301, B-wing, Arvind Chambers, Sai Service Compound, 194, Western Express Highway, Near Natraj Studio, Andheri - East, Mumbai - 400069</span>
                </li>
                
               
              </ul>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <div className="footer-bottom-left">
              <p>&copy; Powered by SPH AGRO PVT LTD </p>
            </div>
            <div className="footer-bottom-right">
              
                <div
  className="made-with-love"
  onClick={() => window.open("https://www.aiiqa.com/", "_blank")}
  style={{ cursor: "pointer" }}
>
                Created by <span className="heart">❤</span> CODE2TECH
                INNOVATION PVT LTD
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
