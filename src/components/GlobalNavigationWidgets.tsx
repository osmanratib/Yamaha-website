"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageSquare, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#lineup", label: "Lineup" },
  { href: "/compare", label: "Compare" },
  { href: "/finance", label: "Finance" },
  { href: "/showroom", label: "Showroom" },
];

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-3 right-3 md:right-auto md:top-4 md:left-1/2 md:-translate-x-1/2 z-50 transition-all duration-300 pointer-events-auto ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border border-[#1A3D64]/20 shadow-2xl md:scale-95"
          : "bg-white/85 backdrop-blur-md border border-[#1A3D64]/15 shadow-lg"
      } rounded-full px-3 py-1.5 md:px-6 md:py-2.5`}
    >
      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 text-xs font-bold text-[#0C2B4E] whitespace-nowrap">
        {NAV_LINKS.map((item) => (
          <Link key={item.href} href={item.href} className="hover:text-[#1D546C] transition">
            {item.label}
          </Link>
        ))}

        <Link
          href="#book"
          className="px-4 py-1.5 rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold transition shadow-md shadow-[#0C2B4E]/25"
        >
          Book Ride
        </Link>
      </div>

      {/* Mobile Compact Bar */}
      <div className="flex md:hidden items-center gap-2 text-xs font-bold text-[#0C2B4E]">
        <Link
          href="#book"
          onClick={() => setMobileOpen(false)}
          className="px-3.5 py-1.5 rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold transition shadow-sm whitespace-nowrap"
        >
          Book Ride
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="w-8 h-8 rounded-full bg-[#0C2B4E]/5 hover:bg-[#0C2B4E]/10 text-[#0C2B4E] flex items-center justify-center transition"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden absolute right-0 top-full mt-2 w-48 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#1A3D64]/15 shadow-2xl p-2 flex flex-col gap-1 text-xs font-bold text-[#0C2B4E]">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl hover:bg-[#0C2B4E]/5 hover:text-[#1D546C] transition"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#book"
            onClick={() => setMobileOpen(false)}
            className="mt-1 px-3.5 py-2.5 rounded-xl bg-[#0C2B4E] text-white text-center hover:bg-[#1A3D64] transition"
          >
            Book Ride
          </Link>
        </div>
      )}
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
