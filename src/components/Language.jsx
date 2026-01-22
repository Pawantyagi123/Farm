import { useEffect, useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

export default function LanguageSwitcher() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    if (window.google?.translate) return;

    // Add CSS to hide Google Translate elements
    const style = document.createElement("style");
    style.innerHTML = `
      /* Hide the Google Translate banner/header */
      .goog-te-banner-frame {
        display: none !important;
      }
      
      /* Reset body top margin that Google Translate adds */
      body {
        top: 0 !important;
      }
      
      /* Hide the Google Translate toolbar */
      .goog-te-banner-frame.skiptranslate {
        display: none !important;
      }
      
      /* Additional hiding for all Google Translate UI elements */
      iframe.goog-te-banner-frame,
      iframe.skiptranslate {
        display: none !important;
      }
      
      /* Ensure body position is not affected */
     .translate {
        position: static !important;
      }
    `;
    document.head.appendChild(style);

  window.googleTranslateElementInit = () => {
  new window.google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: LANGUAGES.map(l => l.code).join(","),
      autoDisplay: false,
    },
    "google_translate_element"
  );

  // 🚫 Force block public pages
  document
    .querySelectorAll(".notranslate")
    .forEach(el => el.setAttribute("translate", "no"));
};


    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;

    document.body.appendChild(script);

    const saved = localStorage.getItem("lang");
    if (saved) setTimeout(() => changeLanguage(saved), 500);

    return () => {
      script.remove();
      style.remove();
    };
  }, []);

  const changeLanguage = (value) => {
    const select = document.querySelector(".goog-te-combo");
    if (!select) return;

    select.value = value;
    select.dispatchEvent(new Event("change"));

    setLang(value);
    localStorage.setItem("lang", value);
  };

  return (
    <>
      {/* Hidden Google container */}
      <div id="google_translate_element" className="hidden" />

      {/* Custom dropdown */}
      <div className="relative">
        <select
        id="language"
          value={lang}
          onChange={(e) => changeLanguage(e.target.value)}
          className="appearance-none cursor-pointer rounded-full bg-white border border-white/20 px-4 py-2 pr-10
                     text-sm text-black backdrop-blur-md focus:outline-none
                     hover:bg-white/80 transition"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code} className="text-black">
              {l.label}
            </option>
          ))}
        </select>

        {/* Dropdown arrow */}
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black text-xs">
          ▼
        </span>
      </div>
    </>
  );
}