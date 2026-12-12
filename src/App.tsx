import React, { useState } from "react";
import Navigation from "./components/Navigation";
import InteractiveLayers from "./components/InteractiveLayers";
import ProductCatalog from "./components/ProductCatalog";
import RoyalEstimator from "./components/RoyalEstimator";
import PolicyAccordion from "./components/PolicyAccordion";
import AddressBlock from "./components/AddressBlock";
import { Sparkles, Trophy, Award, BadgeAlert, ArrowRight, ShieldCheck, MapPin } from "lucide-react";

// Import the generated background image
// @ts-ignore
import heroBg from "./assets/images/jewellery_hero_bg_1781458137791.jpg";

export default function App() {
  const [selectedInquiryItem, setSelectedInquiryItem] = useState<string>("");

  // Smooth scroll handler to target section
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Callback when a user clicks "Request Estimate" on catalog
  const handleCatalogSelect = (itemName: string) => {
    setSelectedInquiryItem(itemName);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2D2926] font-sans selection:bg-[#D4AF37] selection:text-[#FAF9F6]">
      
      {/* 1. Header Navigation */}
      <Navigation onScrollToSection={handleScrollTo} />

      {/* 2. Majestic Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-[#D4AF37]/30 bg-white">
        {/* Background Image with Royal Shroud/Overlay */}
        <div className="absolute inset-0 z-0 bg-white/40">
          <img
            src={heroBg}
            alt="Shree Ji Jewellers Royal Golden Display"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-20 scale-105 transform transition duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-[#FAF9F6]/90"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/80 via-transparent to-[#FAF9F6]/80"></div>
        </div>

        {/* Hero Content Frame */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          
          {/* Imperial Seals ornament */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-sm bg-[#8C6D1F]/5 border border-[#D4AF37] text-[#8C6D1F] text-[10px] tracking-widest font-sans font-bold uppercase shadow-sm">
              <Award className="w-4 h-4 text-[#8C6D1F]" />
              Sovereign 24 Karat Craft
            </span>
          </div>

          {/* Majestic Main Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#2D2926] leading-none uppercase">
            SHREE JI <span className="text-[#8C6D1F] italic font-light">JEWELLERS</span>
          </h1>
          
          <h2 className="font-serif text-lg sm:text-2xl mt-4 text-[#8C6D1F] max-w-2xl mx-auto tracking-wide italic">
            "सोने के परत वाले गहने — पूरी असली परत, पूरे 24 कैरेट सोने की"
          </h2>

          <p className="font-sans text-xs sm:text-sm text-stone-600 max-w-xl mx-auto mt-6 leading-relaxed">
            Discover Kaithal's premier boutique specializing exclusively in high-end <strong>Gold Patra Premium Jewelry</strong>. Hand-sheeted in pure 24-karat gold, our stunning dailywear ornaments resist water, soaps, and perspiration seamlessly. Your skin touches only pure gold. We provide zero exchange without bills and a guaranteed 50% exchange within 5 years.
          </p>

          {/* Calls To Action */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleScrollTo("catalog")}
              className="px-8 py-3.5 rounded-sm bg-[#8C6D1F] hover:bg-[#735716] text-white font-sans font-bold text-xs uppercase tracking-widest transition-all shadow-sm hover:scale-105 cursor-pointer"
            >
              Browse Royal Catalog
            </button>
            <button
              onClick={() => handleScrollTo("estimator")}
              className="px-8 py-3.5 rounded-sm bg-white hover:bg-[#FAF9F6] text-[#8C6D1F] border border-[#D4AF37] transition-all font-sans font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              Calculate Price Estimates
            </button>
          </div>

          {/* Quick core metrics columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto pt-8 border-t border-[#D4AF37]/25 font-sans">
            <div className="flex flex-col items-center p-4 bg-[#FAF9F6] rounded-sm border border-[#D4AF37]/20 shadow-xs">
              <span className="text-xl sm:text-2xl font-bold text-[#8C6D1F]">₹4,500+</span>
              <span className="text-[10px] uppercase tracking-widest text-[#A68945] font-bold mt-1">Starting Ornaments Pair</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-[#FAF9F6] rounded-sm border border-[#D4AF37]/20 shadow-xs">
              <div className="flex items-center gap-1.5 text-[#8C6D1F]">
                <span className="text-xl sm:text-2xl font-bold">50%</span>
                <span className="text-[10px] font-bold uppercase tracking-wide">Exchange</span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#A68945] font-bold mt-1">Value Guaranteed For 5 Years</span>
            </div>
            <div className="flex flex-col items-center p-4 bg-[#FAF9F6] rounded-sm border border-[#D4AF37]/20 shadow-xs">
              <span className="text-xl sm:text-2xl font-bold text-[#8C6D1F]">PAN India</span>
              <span className="text-[10px] uppercase tracking-widest text-[#A68945] font-bold mt-1">Insured Shipping Free</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Interactive Gold Patra Layer Explainer */}
      <InteractiveLayers />

      {/* 4. Elegant Product Showcase Section */}
      <ProductCatalog onSelectItem={handleCatalogSelect} />

      {/* 5. Pricing Dynamic Calculator Section */}
      <RoyalEstimator
        preselectedItemName={selectedInquiryItem}
        onClearPreselected={() => setSelectedInquiryItem("")}
      />

      {/* 6. Legal Trade sovereign Guidelines & Accordion */}
      <PolicyAccordion />

      {/* 7. Showroom Location, Contact Numbers & Payments */}
      <AddressBlock />

      {/* 8. Elegant Royal Footer */}
      <footer className="bg-[#FAF9F6] py-12 border-t border-[#D4AF37]/35 text-center font-sans">
        <div className="max-w-7xl mx-auto px-4 text-xs">
          <p className="text-[#8C6D1F] font-serif tracking-[0.2em] uppercase font-bold text-sm mb-1.5">
            SHREE JI JEWELLERS
          </p>
          <p className="text-stone-600 text-[10px] uppercase tracking-wider mb-4 font-semibold">
            Committee Chowk Khanda Chowk • Opposite Govt Boys School • Kaithal 136027
          </p>
          <div className="w-16 h-0.5 bg-[#8C6D1F] mx-auto mb-6"></div>
          <p className="text-stone-500 mb-2">
            © 2026 Shree Ji Jewellers. All Sovereign Rights Reserved.
          </p>
          <p className="text-stone-400 text-[9px] uppercase tracking-widest font-bold">
            Committed to Delivering Certified Durability & Perfect Craftsmanship Globally.
          </p>
        </div>
      </footer>

    </div>
  );
}
