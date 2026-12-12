import React, { useState } from "react";
import { SHOP_POLICIES } from "../types";
import { ChevronDown, Award, Gavel } from "lucide-react";

export default function PolicyAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const togglePolicy = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="policies" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#D4AF37]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#8C6D1F] font-sans tracking-[0.2em] text-[10px] uppercase font-bold mb-3 flex items-center justify-center gap-1.5">
            <Award className="w-4 h-4 text-[#8C6D1F]" />
            The Sovereign Guarantee
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#2D2926]">
            Boutique Policies & Trade Commitments
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4"></div>
          <p className="text-stone-600 text-xs sm:text-sm mt-4 font-sans max-w-xl mx-auto leading-relaxed">
            Transparency is our ultimate crown. We maintain absolute ethical standard rules to ensure our patrons feel safe, secure, and confident in their 24K inheritance.
          </p>
        </div>

        {/* GST Stamp Overlay Info Card */}
        <div className="mb-10 p-6 bg-white border border-[#D4AF37]/35 rounded-sm flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 bg-[#FAF9F6] border border-[#8C6D1F] text-[#8C6D1F] rounded-sm flex items-center justify-center font-serif text-base font-bold flex-shrink-0">
            GST
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-[#2D2926]">
              Guaranteed GST Tax Bill Provided
            </h4>
            <p className="text-stone-600 text-xs sm:text-sm mt-1">
              Every single acquisition is legally registered with an authentic invoice bill, proving the 24K pure Gold Patra metal weight specifications. Safe and regulatory-compliant.
            </p>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {SHOP_POLICIES.map((policy, idx) => {
            const isOpen = openIndex === idx;
            // Roman numeral representation
            const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];
            return (
              <div
                key={idx}
                className="bg-white border border-[#D4AF37]/25 rounded-sm overflow-hidden transition-all duration-300 hover:border-[#8C6D1F] shadow-xs"
              >
                {/* Header click bar */}
                <button
                  onClick={() => togglePolicy(idx)}
                  className="w-full flex items-center justify-between p-5 text-left transition-all hover:bg-[#FAF9F6]"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-sm font-bold text-[#8C6D1F] min-w-[20px] italic">
                      {romanNumerals[idx]}.
                    </span>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#2D2926]">
                      {policy.title}
                    </h3>
                  </div>
                  <ChevronDown
                     className={`w-4 h-4 text-[#8C6D1F] transition-transform duration-300 ${
                       isOpen ? "transform rotate-180" : ""
                     }`}
                  />
                </button>

                {/* Content body */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? "max-h-52 border-t border-[#D4AF37]/15" : "max-h-0"
                  }`}
                >
                  <div className="p-5 bg-stone-50/50 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    {policy.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Kaithal Jurisdiction Callout Footer Badge */}
        <div className="mt-12 p-4 bg-[#FAF9F6] border border-[#D4AF37]/30 rounded-sm text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <Gavel className="w-5 h-5 text-[#8C6D1F] flex-shrink-0" />
          <span className="font-sans text-[11px] text-[#2D2926] uppercase tracking-wider font-bold">
            Legal Statement: All Subjects and Disputes belong exclusively to Kaithal Jurisdiction.
          </span>
        </div>

      </div>
    </div>
  );
}
