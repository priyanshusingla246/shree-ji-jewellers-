import React, { useState } from "react";
import { Layers, CheckCircle2, ShieldAlert, Sparkles } from "lucide-react";

type JewelryType = "patra" | "plating" | "solid";

export default function InteractiveLayers() {
  const [selectedType, setSelectedType] = useState<JewelryType>("patra");

  return (
    <div id="heritage" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[#8C6D1F] font-sans tracking-[0.25em] text-[10px] uppercase font-bold mb-3 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
            The Mastercraft Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2D2926] mb-6">
            Understanding Pure <span className="text-[#8C6D1F] italic font-light">Gold Patra</span> Jewelry
          </h2>
          <p className="text-[#A68945] font-serif italic text-base sm:text-lg">
            "सोने के परत वाले गहने - कोई पॉलिश नहीं, कोई पानी नहीं, पूरी असली परत पूरे 24 कैरेट सोने की।"
          </p>
          <p className="font-sans text-sm text-[#555] mt-4 leading-relaxed max-w-2xl mx-auto">
            Traditional Indian "Gold Patra" involves pressure-welding a heavy, durable physical sheet of pure 24K gold foil onto a resilient heart core. It is the perfect royal alternative to prohibitively expensive solid gold and short-lived artificial plating.
          </p>
        </div>

        {/* Dynamic Selector Buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedType("patra")}
            className={`px-5 py-3 rounded-sm font-sans text-xs sm:text-sm tracking-widest uppercase font-bold transition-all border ${
              selectedType === "patra"
                ? "bg-[#8C6D1F] text-white border-[#D4AF37] shadow-md scale-105"
                : "bg-white text-[#555] border-[#D4AF37]/30 hover:border-[#8C6D1F] hover:text-[#2D2926]"
            }`}
          >
            ⭐ Shree Ji Gold Patra
          </button>
          <button
            onClick={() => setSelectedType("plating")}
            className={`px-5 py-3 rounded-sm font-sans text-xs sm:text-sm tracking-widest uppercase font-bold transition-all border ${
              selectedType === "plating"
                ? "bg-amber-950 text-amber-200 border-amber-800 shadow-inner"
                : "bg-white text-[#555] border-[#D4AF37]/30 hover:border-[#8C6D1F] hover:text-[#2D2926]"
            }`}
          >
            Cheap Plating (पानी/पॉलिश)
          </button>
          <button
            onClick={() => setSelectedType("solid")}
            className={`px-5 py-3 rounded-sm font-sans text-xs sm:text-sm tracking-widest uppercase font-bold transition-all border ${
              selectedType === "solid"
                ? "bg-stone-800 text-[#FAF9F6] border-stone-700"
                : "bg-white text-[#555] border-[#D4AF37]/30 hover:border-[#8C6D1F] hover:text-[#2D2926]"
            }`}
          >
            Solid 24K Gold
          </button>
        </div>

        {/* Comparison Showcase Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-[#D4AF37]/30 p-6 sm:p-10 rounded-lg relative overflow-hidden shadow-sm">
          
          {/* Left Column: Exploded Layers Cross Section Graphic */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center py-6 sm:py-0 border-r border-[#D4AF37]/10 pr-0 lg:pr-8">
            <h3 className="text-[#8C6D1F] font-serif text-sm tracking-widest uppercase mb-8 text-center font-bold">
              Internal Layer Architecture
            </h3>
            
            <div className="relative w-full max-w-[280px] h-[220px] flex flex-col justify-center items-center gap-3">
              {selectedType === "patra" && (
                <>
                  {/* Layer 1: Gold Patra Sheet */}
                  <div className="w-full bg-gradient-to-r from-[#D4AF37] via-[#FAF9F6] to-[#A68945] text-[#2D2926] font-sans text-xs font-bold text-center py-3.5 rounded-sm shadow-sm border border-[#D4AF37]/80 cursor-help relative group">
                    Outer 24K Solid Gold Patra Sheet (Thick Foil)
                    <span className="block text-[9px] font-semibold text-[#8C6D1F] mt-0.5">Will never wash off • Only real gold touches skin</span>
                  </div>
                  
                  {/* Connection lines */}
                  <div className="w-0.5 h-6 bg-[#D4AF37]"></div>

                  {/* Layer 2: Core Metal */}
                  <div className="w-10/12 bg-gradient-to-r from-[#FAF9F6] to-[#EBE9E1] text-[#2D2926] font-sans text-xs font-bold text-center py-3.5 rounded-sm shadow-xs border border-[#D4AF37]/30">
                    Internal Jeweler Resilient Core Alloy
                    <span className="block text-[9px] font-light text-gray-500 mt-0.5">High strength • Durable shape & weight</span>
                  </div>
                </>
              )}

              {selectedType === "plating" && (
                <>
                  {/* Plating Layer */}
                  <div className="w-full bg-amber-50 text-amber-900 font-sans text-xs font-semibold text-center py-2.5 rounded-sm border border-dashed border-red-300 transform scale-95 opacity-80">
                    Micron Gold Plating (पानी की परत / पॉलिश)
                    <span className="block text-[9px] font-medium text-red-600 mt-0.5">Only 0.05 microns thick • Fades rapidly in weeks</span>
                  </div>
                  
                  <div className="w-0.5 h-6 bg-red-350"></div>

                  {/* Core Steel / Brass */}
                  <div className="w-full bg-stone-100 text-[#555] font-sans text-xs font-semibold text-center py-3 rounded-sm border border-stone-200 transform scale-95 opacity-80">
                    Base Steel or Cheap Iron Alloy
                    <span className="block text-[9px] text-red-500 mt-0.5">Subject to rust & skin irritation</span>
                  </div>
                </>
              )}

              {selectedType === "solid" && (
                <div className="w-full h-32 flex items-center justify-center bg-gradient-to-r from-[#D4AF37] via-[#FAF9F6] to-[#A68945] text-[#2D2926] font-sans text-xs font-bold text-center rounded-sm shadow-md border-2 border-[#8C6D1F] relative">
                  <div>
                    100% Solid 24K Gold Everywhere
                    <span className="block text-[10px] text-[#8C6D1F] mt-1 font-semibold">Price starts at ₹75,000+ per few grams</span>
                    <span className="block text-[9px] text-red-800/90 font-bold mt-1 uppercase tracking-wider">🚫 Soft (bends), risk of theft</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 text-center">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#A68945] text-xs rounded-full font-mono font-medium">
                <Layers className="w-3.5 h-3.5 text-[#8C6D1F]" />
                Selected: {selectedType === "patra" ? "Dual-Layer Composite" : selectedType === "plating" ? "Washed Layer" : "Single Solid"}
              </span>
            </div>
          </div>

          {/* Right Column: Comparative Explanation & Benefits */}
          <div className="lg:col-span-7">
            {selectedType === "patra" && (
              <div className="space-y-6">
                <div className="inline-block bg-[#8C6D1F]/10 border border-[#D4AF37]/40 text-[#8C6D1F] px-3 py-1 rounded-sm text-xs font-sans font-bold uppercase tracking-widest">
                  Golden Standard of Shree Ji
                </div>
                <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#2D2926] flex items-center gap-2">
                  <span>Pure 24K Gold Patra: Daily Grace, Zero Worry</span>
                </h4>
                
                <p className="text-sm text-[#444] leading-relaxed font-sans">
                  Our special 24K Gold Patra craftsmanship is fully customized for daily wearers. We press an authentic, pure 24-karat gold foil directly over the resilient core. Excellent gold density ensures it never chips or peels away.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="flex items-start gap-2.5 bg-[#FAF9F6] border border-[#D4AF37]/20 p-3 rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-wider font-bold text-[#8C6D1F]">Daily Freedom</p>
                      <p className="text-gray-600 text-xs mt-1">Water, soap, sweat, or perfume pose absolutely zero issue.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#FAF9F6] border border-[#D4AF37]/20 p-3 rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-wider font-bold text-[#8C6D1F]">Skin Friendly Touch</p>
                      <p className="text-gray-600 text-xs mt-1">Hypoallergenic. Only luxury 24K pure gold will brush your neck/wrists.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#FAF9F6] border border-[#D4AF37]/20 p-3 rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-wider font-bold text-[#8C6D1F]">50% Exchange Value</p>
                      <p className="text-gray-600 text-xs mt-1">Holds solid value. Get 50% exchange value credit within 5 full years.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 bg-[#FAF9F6] border border-[#D4AF37]/20 p-3 rounded-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-sans text-[11px] uppercase tracking-wider font-bold text-[#8C6D1F]">GST Invoice Verified</p>
                      <p className="text-gray-600 text-xs mt-1">Proper tax invoice provided with guaranteed purity stamps.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedType === "plating" && (
              <div className="space-y-6">
                <div className="inline-block bg-red-50 border border-red-200 text-red-800 px-3 py-1 rounded-sm text-xs font-sans font-bold uppercase tracking-widest">
                  Not Recommended (पानी/पॉलिश)
                </div>
                <h4 className="text-xl sm:text-2xl font-serif font-bold text-red-950">
                  Standard Fluid Plating / Water-Gold Wash
                </h4>
                
                <p className="text-sm text-[#444] leading-relaxed font-sans">
                  Ordinary street-level jewelry uses an electrical gold-water spray or basic polish. This microscopic fluid layer is highly fragile and contains practically zero real metal weight.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 bg-red-50/50 border border-red-100 p-3 rounded-sm">
                    <ShieldAlert className="w-5 h-5 text-red-650 flex-shrink-0" />
                    <p className="text-red-850 font-sans text-xs">
                      <strong>Turns Black / Green:</strong> Exposing it to hot water, soap, or intense perspiration strips the coating within weeks.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 bg-red-50/50 border border-red-100 p-3 rounded-sm">
                    <ShieldAlert className="w-5 h-5 text-red-650 flex-shrink-0" />
                    <p className="text-red-850 font-sans text-xs">
                      <strong>Zero Resale Value:</strong> No jeweler provides any buyback, exchange policies, or bills for water-gilded ornaments.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedType === "solid" && (
              <div className="space-y-6">
                <div className="inline-block bg-stone-100 border border-stone-300 text-stone-800 px-3 py-1 rounded-sm text-xs font-sans font-bold uppercase tracking-widest">
                  Highly Expensive Standard
                </div>
                <h4 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                  Solid 24 Karat Jewelry
                </h4>
                
                <p className="text-sm text-stone-750 leading-relaxed font-sans">
                  The absolute luxury benchmark. However, pure 24-karat gold is incredibly soft, meaning items like bangles or rings can bend out of shape through light physical work.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="bg-stone-50 p-3 rounded-sm border border-stone-200 text-xs">
                    <p className="font-bold text-red-800 font-sans uppercase text-[10px]">Prohibitively Impractical</p>
                    <p className="text-stone-600 mt-1">A typical elegant visual Ranihaar set will easily cost upwards of ₹3,00,000 to ₹5,00,000.</p>
                  </div>
                  <div className="bg-stone-50 p-3 rounded-sm border border-stone-200 text-xs">
                    <p className="font-bold text-red-800 font-sans uppercase text-[10px]">Theft & Safety Hazards</p>
                    <p className="text-stone-600 mt-1">High-value jewelry cannot be worn daily outdoors safely due to prominent snatching and theft risks.</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
