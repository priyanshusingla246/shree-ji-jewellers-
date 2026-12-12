import React, { useState } from "react";
import { PRODUCTS, CATEGORIES, Product } from "../types";
import { Sparkles, ShoppingBag, Send, ArrowRight, ShieldCheck, Check } from "lucide-react";

interface CatalogProps {
  onSelectItem: (productName: string) => void;
}

export default function ProductCatalog({ onSelectItem }: CatalogProps) {
  const [activeTab, setActiveTab] = useState<"solitaires" | "masterpieces">("solitaires");

  const filteredProducts = PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <div id="catalog" className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#FAF9F6] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#8C6D1F] font-sans tracking-[0.25em] text-[10px] uppercase font-bold mb-3">
            Pure Elegance Collection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2D2926]">
            Royal Catalog & Pricing
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4"></div>
          <p className="text-[#A68945] text-xs sm:text-sm mt-4 font-sans uppercase tracking-widest font-semibold">
            Starts from {activeTab === "solitaires" ? "₹4,500 - ₹7,500" : "₹19,500 - ₹25,000"} • Guaranteed GST Bill Included.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-sm border border-[#D4AF37]/30 flex group shadow-sm">
            <button
              onClick={() => setActiveTab("solitaires")}
              className={`px-6 py-2.5 rounded-sm text-xs sm:text-xs tracking-widest uppercase font-bold font-sans transition-all duration-300 ${
                activeTab === "solitaires"
                  ? "bg-[#8C6D1F] text-white shadow-sm"
                  : "text-[#555] hover:text-[#2D2926]"
              }`}
            >
              👑 Solitaires & Ornaments
            </button>
            <button
              onClick={() => setActiveTab("masterpieces")}
              className={`px-6 py-2.5 rounded-sm text-xs sm:text-xs tracking-widest uppercase font-bold font-sans transition-all duration-300 ${
                activeTab === "masterpieces"
                  ? "bg-[#8C6D1F] text-white shadow-sm"
                  : "text-[#555] hover:text-[#2D2926]"
              }`}
            >
              ⚜️ Imperial Masterpieces
            </button>
          </div>
        </div>

        {/* Active Tab Meta Info */}
        <div className="text-center mb-10 max-w-xl mx-auto">
          <h3 className="text-[#2D2926] font-serif text-xl sm:text-2xl font-bold">
            {CATEGORIES[activeTab].title}
          </h3>
          <p className="text-[#A68945] text-xs sm:text-sm mt-1.5 font-sans">
            {CATEGORIES[activeTab].sub}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-sm overflow-hidden border border-[#D4AF37]/30 hover:border-[#8C6D1F] transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md relative"
            >
              {/* Product Visual Area - Handcrafted Pattern Accent */}
              <div className="h-44 bg-gradient-to-br from-[#FAF9F6] via-white to-[#EBE9E1] flex flex-col justify-center items-center relative overflow-hidden p-4 border-b border-[#D4AF37]/15">
                
                {/* Royal geometric backdrop */}
                <div className="absolute inset-4 border border-[#D4AF37]/10 rounded pointer-events-none group-hover:border-[#8C6D1F]/20 transition-all"></div>
                <div className="absolute w-24 h-24 rounded-full border border-[#D4AF37]/5 group-hover:scale-125 transition-all duration-700"></div>

                {/* Unique Crown / Ornament Motif Icon representing each item */}
                <div className="relative z-10 w-16 h-16 rounded-full bg-white border border-[#D4AF37]/30 flex items-center justify-center p-3 text-[#8C6D1F] group-hover:text-[#2D2926] group-hover:border-[#8C6D1F] group-hover:scale-110 transition-all shadow-sm">
                  <Sparkles className="w-6 h-6 animate-pulse" />
                </div>

                <div className="absolute bottom-2 left-3 z-10">
                  <span className="text-[10px] uppercase font-sans font-bold tracking-widest text-white bg-[#8C6D1F] px-2 py-0.5 rounded-sm">
                    24K Gold Clad
                  </span>
                </div>
              </div>

              {/* Product Inclusions */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif text-lg font-bold text-[#2D2926] group-hover:text-[#8C6D1F] transition-colors">
                      {product.name}
                    </h4>
                  </div>
                  <p className="text-[10px] text-[#A68945] uppercase tracking-widest font-sans font-bold mb-3">
                    {product.hindiName}
                  </p>
                  <p className="text-stone-650 text-xs font-sans leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                {/* Bottom Pricing & CTA */}
                <div className="pt-4 border-t border-[#D4AF37]/15">
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#A68945] font-sans font-bold">
                      Start Range
                    </span>
                    <span className="font-sans text-md font-bold text-[#8C6D1F]">
                      {product.startingRange}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectItem(product.name)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[#FAF9F6] hover:bg-[#8C6D1F] text-[#8C6D1F] hover:text-white border border-[#D4AF37] hover:border-[#8C6D1F] transition-all duration-300 text-xs font-sans font-bold tracking-widest uppercase"
                  >
                    <span>Request Estimate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-16 bg-[#FAF9F6] border border-[#D4AF37]/35 p-6 sm:p-8 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-full border border-[#D4AF37]/35">
              <ShieldCheck className="w-6 h-6 text-[#8C6D1F]" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-[#2D2926]">
                Skin Safety Assurance: 100% Guaranteed 24K Touch
              </h4>
              <p className="text-stone-600 text-xs sm:text-sm mt-1 max-w-xl">
                Because we use high-density physical gold sheets, other core alloys are deeply enclosed. Your skin comes into absolute contact with pure 24-Karat Gold. Perfect even for sensitive skin type.
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectItem("Ladies Ranihaar")}
            className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-sm bg-[#8C6D1F] text-white font-sans font-bold text-xs uppercase tracking-widest hover:bg-[#735716] transition-all cursor-pointer shadow-sm"
          >
            <span>Explore Queen's Ranihaar</span>
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          </button>
        </div>

      </div>
    </div>
  );
}
