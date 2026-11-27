"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 pointer-events-auto ${
        scrolled
          ? "py-2 px-5 bg-white/90 backdrop-blur-xl border border-[#1A3D64]/20 shadow-2xl scale-95 rounded-full"
          : "py-2.5 px-6 bg-white/70 backdrop-blur-md border border-[#1A3D64]/15 shadow-lg rounded-full"
      }`}
    >
      <div className="flex items-center gap-6 text-xs font-bold text-[#0C2B4E]">
        <Link href="#lineup" className="hover:text-[#1D546C] transition">
          Lineup
        </Link>
        <Link href="/compare" className="hover:text-[#1D546C] transition">
          Compare
        </Link>
        <Link href="/finance" className="hover:text-[#1D546C] transition">
          Finance
        </Link>
        <Link href="/showroom" className="hover:text-[#1D546C] transition">
          Showroom
        </Link>

        <Link
          href="#book"
          className="px-4 py-1.5 rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold transition shadow-md shadow-[#0C2B4E]/25"
        >
          Book Ride
        </Link>
      </div>
    </nav>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href="https://wa.me/8801700000000?text=Hello%20Yamaha%20Showroom,%20I%20want%20to%20inquire%20about%20bikes"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform duration-300"
      aria-label="Chat on WhatsApp"
    >
      <MessageSquare className="w-6 h-6 fill-current" />
    </a>
  );
}
