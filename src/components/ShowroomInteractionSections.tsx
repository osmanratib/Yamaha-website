"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { BIKES } from "@/data/bikes";
import { calculateEMI, formatBDT } from "@/lib/emi";
import { ArrowRight, Calculator, Calendar, CheckCircle2, Phone, Sparkles, Send } from "lucide-react";

export function CompareStrip() {
  const router = useRouter();
  const [bike1, setBike1] = useState(BIKES[0].slug);
  const [bike2, setBike2] = useState(BIKES[1].slug);

  const handleCompare = () => {
    router.push(`/compare?bikes=${bike1},${bike2}`);
  };

  return (
    <section className="bg-white py-16 px-6 lg:px-16 text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div data-gsap="scale-in" className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 bg-white border border-[#1A3D64]/15 rounded-3xl p-6 md:p-8 shadow-lg">
        <div>
          <span className="text-xs uppercase font-extrabold text-[#1D546C] tracking-wider block mb-1">
            Head to Head Matchup
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-[#0C2B4E]">Compare Any Two Models</h3>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <select
            value={bike1}
            onChange={(e) => setBike1(e.target.value)}
            className="w-full sm:w-48 px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-xs font-semibold focus:outline-none focus:border-[#1D546C] shadow-sm"
          >
            {BIKES.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>

          <span className="text-xs font-bold text-[#1A3D64] uppercase">VS</span>

          <select
            value={bike2}
            onChange={(e) => setBike2(e.target.value)}
            className="w-full sm:w-48 px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-xs font-semibold focus:outline-none focus:border-[#1D546C] shadow-sm"
          >
            {BIKES.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleCompare}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0C2B4E] hover:bg-[#1A3D64] text-white text-xs font-bold uppercase tracking-wider transition shadow-md shadow-[#0C2B4E]/20 whitespace-nowrap"
          >
            Compare Now
          </button>
        </div>
      </div>
    </section>
  );
}

export function EMITeaser() {
  const [selectedBike, setSelectedBike] = useState(BIKES[0].slug);
  const currentBike = BIKES.find((b) => b.slug === selectedBike) || BIKES[0];
  const [downPayment, setDownPayment] = useState(Math.round(currentBike.price * 0.3));
  const [tenure, setTenure] = useState(36);

  const principal = Math.max(0, currentBike.price - downPayment);
  const emiCalc = calculateEMI(principal, 10.5, tenure);

  return (
    <section className="py-24 px-6 lg:px-16 bg-white text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div data-gsap="fade-left" className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D546C]/10 border border-[#1D546C]/20 text-[#1D546C] text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" /> Finance Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0C2B4E]">
            Check Your Monthly Payment
          </h2>
          <p className="text-[#1A3D64] text-sm leading-relaxed">
            Flexible low-interest installment schemes provided by our banking partners in Bangladesh. Adjust tenure and initial deposit below.
          </p>

          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-2">
                Choose Model
              </label>
              <select
                value={selectedBike}
                onChange={(e) => {
                  setSelectedBike(e.target.value);
                  const nb = BIKES.find((b) => b.slug === e.target.value);
                  if (nb) setDownPayment(Math.round(nb.price * 0.3));
                }}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm font-semibold focus:outline-none focus:border-[#1D546C] shadow-sm"
              >
                {BIKES.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name} — {formatBDT(b.price)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-[#1A3D64] uppercase">Down Payment Deposit</span>
                <span className="text-[#0C2B4E] font-mono">{formatBDT(downPayment)}</span>
              </div>
              <input
                type="range"
                min={Math.round(currentBike.price * 0.1)}
                max={Math.round(currentBike.price * 0.7)}
                step={5000}
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full accent-[#0C2B4E] cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-2">
                Tenure Period (Months)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[12, 24, 36, 48].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTenure(t)}
                    className={`py-2.5 rounded-xl text-xs font-bold uppercase transition ${
                      tenure === t
                        ? "bg-[#0C2B4E] text-white shadow-md shadow-[#0C2B4E]/25"
                        : "bg-white text-[#1A3D64] hover:bg-[#0C2B4E]/5 border border-[#1A3D64]/20"
                    }`}
                  >
                    {t} Mo
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* EMI Result Card */}
        <div data-gsap="fade-right" className="lg:col-span-6 bg-gradient-to-br from-[#0C2B4E] to-[#1A3D64] border border-[#1D546C]/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden text-center text-white">
          <div className="text-xs uppercase font-bold tracking-widest text-white/70 mb-2">
            Estimated Monthly Payment
          </div>
          <div className="text-4xl sm:text-6xl font-black text-white font-mono mb-6">
            {formatBDT(emiCalc.monthlyPayment)}
            <span className="text-xs text-white/60 font-normal"> /month</span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left border-t border-white/15 pt-6 text-xs text-white/80">
            <div>
              <span className="text-white/60 block mb-1">Bike Price</span>
              <span className="font-bold text-white text-sm">{formatBDT(currentBike.price)}</span>
            </div>
            <div>
              <span className="text-white/60 block mb-1">Down Payment</span>
              <span className="font-bold text-white text-sm">{formatBDT(downPayment)}</span>
            </div>
            <div>
              <span className="text-white/60 block mb-1">Total Loan Interest</span>
              <span className="font-bold text-white text-sm">{formatBDT(emiCalc.totalInterest)}</span>
            </div>
            <div>
              <span className="text-white/60 block mb-1">Total Payable</span>
              <span className="font-bold text-white text-sm">{formatBDT(emiCalc.totalPayable + downPayment)}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href={`/book?bike=${currentBike.slug}&loan=true`}
              className="flex-1 py-3.5 rounded-xl bg-white hover:bg-gray-100 text-[#0C2B4E] font-bold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Apply For Loan & Test Ride
            </a>
          </div>
          <p className="text-[10px] text-white/50 mt-3">
            *Final loan eligibility and monthly rates are decided upon bank verification.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FlipCardBookingForm() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    bike: BIKES[0].name,
    date: "",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFlipped(true);
  };

  return (
    <section id="book" className="py-28 px-6 lg:px-16 bg-white text-[#0C2B4E] border-t border-[#0C2B4E]/10">
      <div className="max-w-3xl mx-auto">
        <div data-gsap="heading" className="text-center mb-12">
          <span className="text-xs uppercase font-extrabold text-[#1D546C] tracking-wider block mb-2">
            Priority VIP Pass
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0C2B4E]">
            Book A Test Ride
          </h2>
          <p className="text-[#1A3D64] text-sm mt-2">
            Experience the throttle response in person at our Dhaka flagship showroom.
          </p>
        </div>

        {/* 3D Flip Card Container */}
        <div data-gsap="scale-in" className="relative w-full min-h-[460px] [perspective:1200px]">
          <div
            className={`w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${
              isFlipped ? "[transform:rotateY(180deg)]" : ""
            }`}
          >
            {/* Front Face: Form */}
            <div className="w-full bg-white border border-[#1A3D64]/15 rounded-3xl p-8 sm:p-10 shadow-2xl [backface-visibility:hidden]">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Osman Ratib"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm focus:outline-none focus:border-[#1D546C] shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-1.5">
                      Phone Number (BD)
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="017xxxxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm focus:outline-none focus:border-[#1D546C] shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-1.5">
                      Select Bike
                    </label>
                    <select
                      value={formData.bike}
                      onChange={(e) => setFormData({ ...formData, bike: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm focus:outline-none focus:border-[#1D546C] shadow-sm"
                    >
                      {BIKES.map((b) => (
                        <option key={b.slug} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      required
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm focus:outline-none focus:border-[#1D546C] shadow-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-[#1A3D64] mb-1.5">
                    Optional Note / Specific Questions
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ask about color availability, registration fees, or trade-in..."
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A3D64]/25 text-[#0C2B4E] text-sm focus:outline-none focus:border-[#1D546C] shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold text-sm uppercase tracking-wider transition shadow-lg shadow-[#0C2B4E]/25 flex items-center justify-center gap-2"
                >
                  Confirm Test Ride <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Back Face: Confirmation Card */}
            <div className="absolute inset-0 w-full h-full bg-[#0C2B4E] border border-[#1D546C]/40 rounded-3xl p-8 sm:p-10 shadow-2xl [transform:rotateY(180deg)] [backface-visibility:hidden] flex flex-col items-center justify-center text-center text-white">
              <div className="w-16 h-16 rounded-full bg-[#1D546C]/30 text-white flex items-center justify-center mb-4 border border-[#1D546C]/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Test Ride Reserved!</h3>
              <p className="text-white/80 text-sm max-w-md mb-6">
                Thank you <span className="font-bold text-white">{formData.name}</span>. Your slot for the{" "}
                <span className="font-bold text-[#1D546C]">{formData.bike}</span> has been confirmed for {formData.date || "your selected date"}.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                <a
                  href={`https://wa.me/8801700000000?text=Hello%20Yamaha%20Showroom,%20I%20have%20booked%20a%20test%20ride%20for%20${encodeURIComponent(formData.bike)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2"
                >
                  Chat on WhatsApp
                </a>
                <button
                  onClick={() => setIsFlipped(false)}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Book Another
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
