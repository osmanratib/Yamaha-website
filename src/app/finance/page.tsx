import Link from "next/link";
import { EMITeaser } from "@/components/ShowroomInteractionSections";
import { ArrowLeft } from "lucide-react";

export default function FinancePage() {
  return (
    <main className="min-h-screen bg-white text-[#0C2B4E] py-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs uppercase font-bold text-[#1D546C] hover:text-[#0C2B4E] transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Showroom
        </Link>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-[#0C2B4E]">
          Yamaha Motorcycle Finance & EMI
        </h1>
        <p className="text-[#1A3D64] text-sm mb-12">
          Calculate your monthly installments with flexible low-interest bank schemes across Dhaka.
        </p>

        <EMITeaser />
      </div>
    </main>
  );
}
