"use client";

import React from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

export default function YamahaFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0C2B4E] text-white pt-20 pb-12 px-6 lg:px-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Top CTA Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-16 border-b border-white/10 gap-8">
          <div>
            <span className="text-[#1D546C] bg-white/10 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-widest inline-block mb-3">
              Bespoke Inquiries & VIP Test Rides
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              COMMAND THE TARMAC.
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="px-6 py-3 rounded-full bg-white hover:bg-gray-100 text-[#0C2B4E] font-bold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Configure Paint & Specs
            </button>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Back to top"
            >
              <ArrowUpRight className="w-5 h-5 -rotate-45" />
            </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 text-sm text-white/70">
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Yamaha HalvenMotos
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#lineup" className="hover:text-white transition">
                  Overview & Lineup
                </a>
              </li>
              <li>
                <a href="/compare" className="hover:text-white transition">
                  Model Comparison Matrix
                </a>
              </li>
              <li>
                <a href="/finance" className="hover:text-white transition">
                  Installment & EMI Schemes
                </a>
              </li>
              <li>
                <a href="/showroom" className="hover:text-white transition">
                  Dhaka Experience Center
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Racing & Motorsport
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="hover:text-white transition">
                  Monster Energy Yamaha MotoGP
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  WorldSBK Official Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  EWC Endurance Championship
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  bLU cRU Young Talent Program
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Owner Concierge
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="hover:text-white transition">
                  Bespoke Delivery Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Yamalube® Factory Oils
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Track-day Trackside Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  GYTR® Racing Performance Parts
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Dhaka Flagship
            </h4>
            <div className="space-y-3 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#1D546C] shrink-0 mt-0.5" />
                <span>Plot 12, Progoti Shoroni, Kuril, Dhaka-1229</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1D546C] shrink-0" />
                <span>+880 1700-000000</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1D546C] shrink-0" />
                <span>concierge@yamaha-showroom.com.bd</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026–2027 Yamaha Motor Showroom. Color theme #0C2B4E, #1A3D64, #1D546C.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
