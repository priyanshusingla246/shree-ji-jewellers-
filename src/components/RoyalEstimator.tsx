import React, { useState, useEffect } from "react";
import { PRODUCTS, Product } from "../types";
import { ShoppingBag, Send, Truck, Sparkles, AlertCircle, RefreshCw } from "lucide-react";

interface EstimatorProps {
  preselectedItemName?: string;
  onClearPreselected: () => void;
}

export default function RoyalEstimator({ preselectedItemName, onClearPreselected }: EstimatorProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [thicknessPreset, setThicknessPreset] = useState<"standard" | "royal">("standard");
  const [quantity, setQuantity] = useState<number>(1);
  const [pincode, setPincode] = useState<string>("");
  const [shippingResult, setShippingResult] = useState<string>("");
  const [isCalculating, setIsCalculating] = useState<boolean>(false);

  // If parent preselects an item, match it
  useEffect(() => {
    if (preselectedItemName) {
      const found = PRODUCTS.find((p) => p.name.toLowerCase().includes(preselectedItemName.toLowerCase()) || preselectedItemName.toLowerCase().includes(p.name.toLowerCase()));
      if (found) {
        setSelectedProduct(found);
      }
      onClearPreselected();
      // Scroll to estimator section
      const section = document.getElementById("estimator");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [preselectedItemName, onClearPreselected]);

  // Handle pincode simulation
  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value.replace(/\D/g, "").slice(0, 6);
    setPincode(code);

    if (code.length === 6) {
      setIsCalculating(true);
      setTimeout(() => {
        setIsCalculating(false);
        // Standard high-end Indian delivery estimates
        if (code.startsWith("13")) {
          setShippingResult("✓ Local Express Delivery (Kaithal / Haryana NCR) within 24 to 48 hours via premium courier.");
        } else if (code.startsWith("11") || code.startsWith("12") || code.startsWith("14")) {
          setShippingResult("✓ Premium Fast Speed Air Shipping available. Delivery within 2-3 working days.");
        } else {
          setShippingResult("✓ Insured Air Cargo Service available. Delivery within 3-5 working days across PAN India.");
        }
      }, 500);
    } else {
      setShippingResult("");
    }
  };

  // Base range calculation
  const getSubtotalRange = () => {
    const isMasterpiece = selectedProduct.category === "masterpieces";
    const multiplier = thicknessPreset === "royal" ? 1.15 : 1.0; // standard vs extra thick
    
    const baseMin = isMasterpiece ? 19500 : 4500;
    const baseMax = isMasterpiece ? 25000 : 7500;

    const min = Math.round(baseMin * multiplier * quantity);
    const max = Math.round(baseMax * multiplier * quantity);

    return `₹${min.toLocaleString("en-IN")} - ₹${max.toLocaleString("en-IN")}`;
  };

  // WhatsApp compose
  const composeWhatsAppLink = () => {
    const messageText = `👑 *SHREE JI JEWELLERS (KAITHAL)* 👑
------------------------------------
*Pranam Shree Ji Jewellers!*
I am exploring your royal 24K Gold Patra collection and would like to request high-resolution photos and details for the following estimate:*

• *Product:* ${selectedProduct.name} (${selectedProduct.hindiName})
• *Gold Thickness:* ${thicknessPreset === "royal" ? "Imperial Extra-Thick 24K layer (+15% Gold Weight)" : "Standard 24K Gold Patra layer"}
• *Quantity:* ${quantity} ${quantity > 1 ? "Units" : "Unit"}
• *Estimate Price Range:* ${getSubtotalRange()}
• *Inquiry Pincode:* ${pincode || "PAN India"}
• *Free Air Shipping Request:* Yes, please apply.
------------------------------------
Please send corresponding real patterns on this chat! Thank you.`;

    const encoded = encodeURIComponent(messageText);
    return `https://wa.me/917009100501?text=${encoded}`;
  };

  return (
    <div id="estimator" className="py-16 sm:py-24 bg-gradient-to-b from-[#FAF9F6] to-white border-b border-[#D4AF37]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[#8C6D1F] font-sans tracking-[0.25em] text-[10px] uppercase font-bold mb-3">
            Royal Estimate Draft
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#2D2926]">
            Interactive Price Estimator
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-4"></div>
          <p className="text-stone-600 text-sm mt-4 font-sans max-w-xl mx-auto leading-relaxed">
            Customize your 24-Karat gold layered choice, view starting price variations, check PIN code carrier speed, and directly message our representative in seconds.
          </p>
        </div>

        {/* Configuration Core Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Card Left: Choices */}
          <div className="lg:col-span-7 bg-white border border-[#D4AF37]/30 p-6 sm:p-8 rounded-sm flex flex-col justify-between shadow-xs">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#2D2926] mb-6 pb-4 border-b border-[#D4AF37]/15 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#8C6D1F]" />
                Configure Your Ornament
              </h3>

              {/* Selection list */}
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#8C6D1F] font-sans mb-2.5">
                    1. Choose Royal Collection Item
                  </label>
                  <select
                    value={selectedProduct.id}
                    onChange={(e) => {
                      const match = PRODUCTS.find((p) => p.id === e.target.value);
                      if (match) setSelectedProduct(match);
                    }}
                    className="w-full bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2D2926] rounded-sm px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#8C6D1F] transition"
                  >
                    {PRODUCTS.map((prod) => (
                      <option key={prod.id} value={prod.id}>
                        {prod.name} ({prod.hindiName}) - {prod.category === "solitaires" ? "Solitaire Collection" : "Masterpieces"}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Thickness Preset */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#8C6D1F] font-sans mb-2.5">
                    2. Select Gold Patra Layer Weight Density
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setThicknessPreset("standard")}
                      className={`flex flex-col items-start p-4 rounded-sm border text-left transition-all ${
                        thicknessPreset === "standard"
                          ? "bg-[#FAF9F6] border-[#8C6D1F] ring-1 ring-[#8C6D1F]"
                          : "bg-white border-[#D4AF37]/25 hover:border-[#8C6D1F]"
                      }`}
                    >
                      <span className="font-sans font-bold text-[#2D2926] text-sm">Regular Double Layer</span>
                      <span className="text-stone-600 text-[11px] mt-1">Sturdy everyday protection layer, 100% skin safe, long term resale value.</span>
                    </button>
                    <button
                      onClick={() => setThicknessPreset("royal")}
                      className={`flex flex-col items-start p-4 rounded-sm border text-left transition-all ${
                        thicknessPreset === "royal"
                          ? "bg-[#FAF9F6] border-[#8C6D1F] ring-1 ring-[#8C6D1F]"
                          : "bg-white border-[#D4AF37]/25 hover:border-[#8C6D1F]"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="font-sans font-bold text-[#2D2926] text-sm">Imperial Extra Thick</span>
                        <span className="bg-[#8C6D1F] text-white font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">Elite</span>
                      </div>
                      <span className="text-stone-600 text-[11px] mt-1">+15% heavy pure gold plating sheet on top. Spectacular deeper golden luster.</span>
                    </button>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#8C6D1F] font-sans mb-2.5">
                    3. Order Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-[#D4AF37]/35 rounded-sm overflow-hidden bg-[#FAF9F6]">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2.5 text-[#8C6D1F] hover:bg-stone-100 text-lg font-bold transition-colors"
                      >
                        -
                      </button>
                      <span className="px-6 py-2 bg-white text-[#2D2926] font-sans font-bold text-base min-w-[50px] text-center border-x border-[#D4AF37]/20">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        className="px-4 py-2.5 text-[#8C6D1F] hover:bg-stone-100 text-lg font-bold transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-xs text-stone-500 font-sans">
                      {quantity > 1 ? "Pieces selected for royal packaging" : "Single pristine item in heavy royal case."}
                    </span>
                  </div>
                </div>

                {/* ZIP CHECKER */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#8C6D1F] font-sans mb-2">
                    4. PAN India Free Insured Shipping (Enter Pin Code)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. 136027 or 110001"
                      value={pincode}
                      onChange={handlePincodeChange}
                      className="w-full bg-[#FAF9F6] border border-[#D4AF37]/30 text-[#2D2926] rounded-sm pl-10 pr-4 py-2.5 font-sans text-sm focus:outline-none focus:border-[#8C6D1F] focus:ring-1 focus:ring-[#8C6D1F]"
                    />
                    <Truck className="absolute left-3 top-3 w-4.5 h-4.5 text-[#8C6D1F]" />
                  </div>

                  {/* SHIPPING OUTPUT */}
                  {isCalculating ? (
                    <div className="flex items-center gap-2 mt-2 font-sans text-xs text-[#A68945] animate-pulse">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#8C6D1F]" />
                      Mapping secure air cargo logistics route...
                    </div>
                  ) : shippingResult ? (
                    <p className="mt-2 text-xs font-sans text-stone-700 bg-[#FAF9F6] border border-[#D4AF37]/30 p-2.5 rounded-sm flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#8C6D1F] flex-shrink-0" />
                      {shippingResult}
                    </p>
                  ) : (
                    <p className="mt-2 text-[11px] font-sans text-stone-500">
                      Enter your 6-digit postal zip code to verify carrier arrival dates. Secure packaging provided FREE.
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* Micro warning regarding use in loans */}
            <div className="mt-6 p-3 bg-red-50 border border-red-200 rounded-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-700 flex-shrink-0 mt-0.5" />
              <p className="text-[11px] font-sans text-red-950 leading-relaxed">
                <strong>Fashion Jewelry Notice:</strong> This 24K Gold Patra is designed as high-fashion luxury wedding or party wearable ornaments. It cannot be deposited for banks, microfinance loans, or weight-pledged services. Shree Ji Jewellers is not responsible for speculative metal asset storage.
              </p>
            </div>
          </div>

          {/* Card Right: Live Estimate Receipt Draft */}
          <div className="lg:col-span-5 bg-white border-2 border-[#8C6D1F] p-6 sm:p-8 rounded-sm flex flex-col justify-between shadow-md relative overflow-hidden">
            
            {/* Stamp decorative layer */}
            <div className="absolute -right-6 -bottom-6 w-32 h-32 border-4 border-[#8C6D1F]/5 rounded-full flex items-center justify-center pointer-events-none transform rotate-12">
              <span className="font-serif text-[10px] font-bold text-[#8C6D1F]/10 tracking-widest text-center uppercase">Shree Ji<br />Kaithal</span>
            </div>

            <div>
              <div className="text-center mb-6 pb-4 border-b border-[#D4AF37]/20">
                <span className="text-[10px] tracking-widest text-[#A68945] font-sans uppercase font-bold">Inquiry Worksheet</span>
                <h3 className="font-serif text-2xl font-bold text-[#2D2926] mt-1">Estimate Breakdown</h3>
                <p className="text-[10px] font-sans text-[#8C6D1F] mt-0.5 font-semibold">Shree Ji Jewellers • GST Bill Assured</p>
              </div>

              {/* Receipt lines */}
              <div className="space-y-4 font-sans text-xs">
                <div className="flex justify-between items-center text-stone-600">
                  <span>Selected Ornament</span>
                  <span className="font-bold text-[#2D2926]">{selectedProduct.name}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Traditional Title</span>
                  <span className="font-serif italic text-[#8C6D1F] font-bold">{selectedProduct.hindiName}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Quantity Configured</span>
                  <span className="font-bold text-[#2D2926]">{quantity} Piece{quantity > 1 ? "s" : ""}</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Gold Foil Layer</span>
                  <span className="font-bold text-[#2D2926]">
                    {thicknessPreset === "royal" ? "Imperial Thick (+15%)" : "Standard Double"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Insured Shipping (Air)</span>
                  <span className="font-bold text-green-700 tracking-wider">FREE OF CHARGE</span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Government GST Bill</span>
                  <span className="font-bold text-[#8C6D1F]">Included (100% Tax Legal)</span>
                </div>

                <div className="pt-4 border-t border-[#D4AF37]/15 mt-4">
                  <div className="bg-[#FAF9F6] p-4 rounded-sm border border-[#D4AF37]/20">
                    <p className="text-[9px] uppercase tracking-widest text-[#A68945] font-bold mb-1 text-center">Estimated Price Range</p>
                    <p className="text-center font-sans text-2xl sm:text-3xl font-bold text-[#8C6D1F]">
                      {getSubtotalRange()}
                    </p>
                    <p className="text-[9.5px] text-stone-500 text-center mt-1 font-sans">
                      *Dependent on customized design selection and final weight parameters
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Preview Text box */}
              <div className="mt-6 bg-[#FAF9F6] border border-[#D4AF37]/20 p-4 rounded-sm relative">
                <div className="absolute top-2 right-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-ping"></span>
                  <span className="text-[8px] font-sans text-stone-500 font-medium font-bold">Draft Ready</span>
                </div>
                <p className="text-[9px] uppercase tracking-widest text-[#A68945] font-bold mb-2">WhatsApp Enquiry Draft:</p>
                <div className="font-mono text-[10px] text-stone-700 leading-tight space-y-1 select-all select-none whitespace-pre-wrap">
                  👑 SHREE JI JEWELLERS (KAITHAL) 👑
                  {"\n"}Ornament: {selectedProduct.name}
                  {"\n"}Quantity: {quantity} Piece(s)
                  {"\n"}Estimate Price: {getSubtotalRange()}
                  {"\n"}Zip Pincode: {pincode || "136027"}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {/* WhatsApp direct launch button */}
              <a
                href={composeWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-sm bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-sans font-bold uppercase tracking-wider transition-all shadow-sm hover:scale-[1.02] cursor-pointer"
              >
                <Send className="w-4 h-4 fill-current" />
                <span>Message Specialist on WhatsApp</span>
              </a>

              {/* Alternate direct call fallback */}
              <div className="flex items-center justify-between text-stone-500 text-[11px] px-2 font-medium">
                <span>Want to call instead?</span>
                <a href="tel:+917009100501" className="text-[#8C6D1F] hover:text-[#735716] font-bold transition-all underline">
                  Call Support: +91 7009100501
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
