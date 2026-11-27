import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Clock, MessageSquare, ShieldCheck, Wrench } from "lucide-react";

export default function ShowroomPage() {
  return (
    <main className="min-h-screen bg-white text-[#0C2B4E] py-16 px-6 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#1D546C] hover:text-[#0C2B4E] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Showroom
        </Link>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[#0C2B4E]">
          Yamaha Flagship Showroom & Service
        </h1>
        <p className="text-[#1A3D64] text-sm mb-12">
          Visit us for 3D walkthroughs, genuine Yamalube® servicing, and instant test rides.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6 bg-white border border-[#1A3D64]/15 rounded-3xl p-8 shadow-xl">
            <h2 className="text-xl font-bold text-[#0C2B4E]">Dhaka Central Experience Center</h2>
            
            <div className="space-y-4 text-sm text-[#1A3D64]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1D546C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0C2B4E]">Plot 12, Progoti Shoroni</p>
                  <p className="text-[#1A3D64]">Kuril, Dhaka-1229, Bangladesh</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1D546C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0C2B4E]">Opening Hours</p>
                  <p className="text-[#1A3D64]">Saturday – Thursday: 10:00 AM – 8:30 PM (Friday Closed)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1D546C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0C2B4E]">Showroom Hotline</p>
                  <p className="text-[#1A3D64]">+880 1700-000000 / 09612-YAMAHA</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-[#0C2B4E]/10">
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href="tel:+8801700000000"
                className="flex-1 py-3 rounded-xl bg-[#0C2B4E] hover:bg-[#1A3D64] text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>

          <div className="space-y-6 bg-white border border-[#1A3D64]/15 rounded-3xl p-8 shadow-xl">
            <h2 className="text-xl font-bold text-[#0C2B4E]">Authorized Service Center</h2>
            <div className="space-y-4 text-sm text-[#1A3D64]">
              <div className="flex items-start gap-3">
                <Wrench className="w-5 h-5 text-[#1D546C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0C2B4E]">Yamaha Diagnostic Tool (YDT)</p>
                  <p className="text-[#1A3D64]">Direct computerized FI engine health check and sensor calibration.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#1D546C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#0C2B4E]">100% Genuine Spare Parts</p>
                  <p className="text-[#1A3D64]">Authentic Yamalube lubricants, air filters, brake pads, and sprocket kits.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
