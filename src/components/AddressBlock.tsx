import React from "react";
import { MapPin, PhoneCall, Instagram, Clock, CreditCard, Sparkles, Navigation, Send } from "lucide-react";

export default function AddressBlock() {
  return (
    <div id="contact" className="py-16 sm:py-24 bg-white border-b border-[#D4AF37]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Bento Column 1: Store Address Map Card */}
          <div className="lg:col-span-7 bg-white border border-[#D4AF37]/30 p-6 sm:p-10 rounded-sm flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 text-[#8C6D1F] font-sans tracking-widest text-[10px] uppercase font-bold mb-4">
                <Navigation className="w-3.5 h-3.5 text-[#8C6D1F]" />
                Physical Store Location
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D2926] mb-6">
                Visit Our Imperial Showroom
              </h3>

              {/* Detailed Location Address */}
              <div className="space-y-4 font-sans text-sm text-stone-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#2D2926]">Shree Ji Jewellers</p>
                    <p className="mt-1">Committee Chowk, Khanda Chowk</p>
                    <p>Opposite Government Boys Secondary School</p>
                    <p>Kaithal, Haryana - 136027</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <Clock className="w-5 h-5 text-[#8C6D1F] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#2D2926]">Boutique Visiting Hours</p>
                    <p className="mt-1">Monday - Sunday: 10:30 AM to 8:30 PM</p>
                    <p className="text-[11px] text-stone-500 font-medium">(Prior appointment highly recommended for customized or custom Ranihaar orders)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Clean Royal Map Visual Frame */}
            <div className="mt-8 border border-[#D4AF37]/30 rounded-sm overflow-hidden relative group bg-[#FAF9F6] p-5 text-center">
              
              {/* Symbolic high-quality blueprint layout */}
              <div className="relative z-10 py-6">
                <div className="w-12 h-12 rounded-sm bg-white border border-[#D4AF37]/60 mx-auto flex items-center justify-center text-[#8C6D1F] mb-3 shadow-xs">
                  <MapPin className="w-6 h-6 text-[#8C6D1F]" />
                </div>
                <h4 className="font-serif text-[#2D2926] text-sm font-bold">Kaithal Town Central Business Chowk</h4>
                <p className="text-stone-600 text-xs mt-1 max-w-sm mx-auto leading-relaxed">
                  We are situated directly opposite the Government Boys Senior Secondary School, at the confluence of Committee Chowk and Khanda Chowk.
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <a
                    href="https://maps.google.com/?q=Opposite+Government+Boys+School+Kaithal+136027"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-white border border-[#D4AF37] hover:border-[#8C6D1F] text-[#8C6D1F] font-sans text-xs font-bold uppercase transition shadow-2xs"
                  >
                    Open In Google Maps
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bento Column 2: Digital Channels Card */}
          <div className="lg:col-span-5 bg-white border-2 border-[#8C6D1F] p-6 sm:p-10 rounded-sm flex flex-col justify-between shadow-md relative overflow-hidden">
            
            <div>
              <div className="flex items-center gap-2 text-[#8C6D1F] font-sans tracking-widest text-[10px] uppercase font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#8C6D1F]" />
                Connect With Us Digitally
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2D2926] mb-6">
                Digital Lounge & Inquiries
              </h3>

              <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Browse our real-time inventory catalogues, view live gold polish weight results, or coordinate customized packaging securely. Click below to begin instant discussion!
              </p>

              {/* Channel buttons */}
              <div className="space-y-4">
                
                {/* Instagram Direct Link */}
                <a
                  href="https://instagram.com/Shreejijewellers07"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-sm border border-[#D4AF37]/30 bg-[#FAF9F6] hover:bg-white hover:border-[#8C6D1F] transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-sm bg-white border border-[#D4AF37]/35 flex items-center justify-center text-[#8C6D1F]">
                      <Instagram className="w-5 h-5 text-[#8C6D1F]" />
                    </div>
                    <div className="text-left">
                      <p className="font-sans font-bold text-[#2D2926] text-sm">@Shreejijewellers07</p>
                      <p className="text-stone-500 text-[11px] mt-0.5">Explore luxury wedding reels & daily updates</p>
                    </div>
                  </div>
                  <Send className="w-4 h-4 text-[#8C6D1F] transform group-hover:translate-x-1.5 transition-all" />
                </a>

                {/* Telephone Inquiry */}
                <a
                  href="tel:+917009100501"
                  className="flex items-center justify-between p-4 rounded-sm border border-[#D4AF37]/30 bg-[#FAF9F6] hover:bg-white hover:border-[#8C6D1F] transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-sm bg-white border border-[#D4AF37]/35 flex items-center justify-center text-[#8C6D1F]">
                      <PhoneCall className="w-5 h-5 text-[#8C6D1F]" />
                    </div>
                    <div className="text-left">
                      <p className="font-sans font-bold text-[#2D2926] text-sm">+91 7009100501</p>
                      <p className="text-stone-500 text-[11px] mt-0.5">Direct line to Kaithal showroom manager</p>
                    </div>
                  </div>
                  <Send className="w-4 h-4 text-[#8C6D1F] transform group-hover:translate-x-1.5 transition-all" />
                </a>

              </div>
            </div>

            {/* Bottom Payment Accepted Framework */}
            <div className="mt-10 pt-6 border-t border-[#D4AF37]/20">
              <p className="text-[10px] uppercase tracking-widest text-[#A68945] font-bold font-sans mb-3 text-center">
                Supported Sovereign Payment Interfaces
              </p>
              <div className="flex items-center justify-center gap-5">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-sm bg-[#FAF9F6] border border-[#D4AF37]/30 flex items-center justify-center" title="UPI Apps, BHIM, PhonePe, Paytm">
                    <span className="font-sans text-[11px] font-black uppercase text-[#8C6D1F]">UPI</span>
                  </div>
                  <span className="text-[9px] font-sans text-stone-500 font-bold">Instant UPI</span>
                </div>
                
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-sm bg-[#FAF9F6] border border-[#D4AF37]/30 flex items-center justify-center text-[#8C6D1F]" title="All Major Credit/Debit Cards">
                    <CreditCard className="w-5 h-5 text-[#8C6D1F]" />
                  </div>
                  <span className="text-[9px] font-sans text-stone-500 font-bold">Card Systems</span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-sm bg-[#FAF9F6] border border-[#D4AF37]/30 flex items-center justify-center text-[#8C6D1F]" title="Corporate Banking Systems / RTGS / NEFT">
                    <span className="font-sans text-[9px] font-bold">NET</span>
                  </div>
                  <span className="text-[9px] font-sans text-stone-500 font-bold">Corporate Net</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
