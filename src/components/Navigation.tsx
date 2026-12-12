import React from "react";
import { Sparkles, Phone, Instagram, MapPin, ShieldCheck } from "lucide-react";

interface NavigationProps {
  onScrollToSection: (id: string) => void;
}

export default function Navigation({ onScrollToSection }: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-sm">
      {/* Top Banner */}
      <div className="bg-[#8C6D1F] text-[#FAF9F6] text-xs py-2 px-4 text-center tracking-widest font-sans font-medium flex items-center justify-center gap-1.5 uppercase">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#D4AF37]" />
        PAN India Free Shipping on All Orders • Guaranteed GST Bill Included
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-[#D4AF37]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-[#FAF9F6] shadow-sm">
              <div className="absolute inset-0.5 rounded-full border border-[#A68945] opacity-40"></div>
              <span className="font-serif text-2xl font-bold text-[#8C6D1F]">श्री</span>
            </div>
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tighter text-[#8C6D1F]">
                SHREE JI <span className="font-light text-[#2D2926]">JEWELLERS</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-[#A68945] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8C6D1F]" />
                24K Pure Gold Patra Specialists
              </p>
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-[11px] uppercase tracking-widest font-bold text-[#555]">
            <button 
              onClick={() => onScrollToSection("heritage")} 
              className="hover:text-[#8C6D1F] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#D4AF37] after:transition-all"
            >
              Gold Patra?
            </button>
            <button 
              onClick={() => onScrollToSection("catalog")} 
              className="hover:text-[#8C6D1F] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#D4AF37] after:transition-all"
            >
              Our Collection
            </button>
            <button 
              onClick={() => onScrollToSection("estimator")} 
              className="hover:text-[#8C6D1F] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#D4AF37] after:transition-all"
            >
              Order Estimator
            </button>
            <button 
              onClick={() => onScrollToSection("policies")} 
              className="hover:text-[#8C6D1F] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#D4AF37] after:transition-all"
            >
              Policies
            </button>
          </nav>

          {/* Social / Contact Headers */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="https://instagram.com/Shreejijewellers07"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-[#D4AF37]/40 bg-[#FAF9F6] hover:bg-[#F2F0E9] hover:border-[#8C6D1F] text-[#8C6D1F] transition-all shadow-sm"
              title="Visit Instagram"
            >
              <Instagram className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </a>
            <a
              href="tel:+917009100501"
              className="flex items-center gap-2 px-4 py-2 rounded-sm bg-[#8C6D1F] text-white hover:bg-[#735716] transition-all font-sans text-xs sm:text-xs font-bold uppercase tracking-widest shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden lg:inline">Call Studio:</span>
              <span>7009100501</span>
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
