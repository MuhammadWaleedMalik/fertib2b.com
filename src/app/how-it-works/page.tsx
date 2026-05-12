"use client";

import Link from "next/link";
import { FaUserPlus, FaSearch, FaHandshake, FaShip, FaCheckDouble, FaArrowRight } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const steps = [
  {
    icon: FaUserPlus,
    title: "Onboarding & Verification",
    description: "Register your business and undergo our comprehensive KYC/KYB verification process to join the community of verified trade partners.",
  },
  {
    icon: FaSearch,
    title: "Discovery & RFQ",
    description: "Browse the directory or marketplace for products. Create a Request for Quotation (RFQ) specifying your requirements, volume, and destination.",
  },
  {
    icon: FaCheckDouble,
    title: "Offer Comparison",
    description: "Receive multiple bids from verified producers. Compare offers based on price, quality specifications, payment terms, and delivery timelines.",
  },
  {
    icon: FaHandshake,
    title: "Negotiation & Contracting",
    description: "Finalize terms through our secure platform. Generate digital sales contracts and secure payments through our trade finance partners.",
  },
  {
    icon: FaShip,
    title: "Logistics & Fulfillment",
    description: "Track your shipment in real-time. Our logistics dashboard keeps all parties informed until the product is safely delivered.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8" style={{ color: PRIMARY_COLOR }}>
            A Simpler Way to Trade
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            FertiB2B digitizes the entire fertilizer procurement cycle, from discovery to delivery. Learn how we make global trade more efficient and transparent.
          </p>
          <div className="w-24 h-1 bg-[#6DB341] mx-auto"></div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute left-[50%] top-0 bottom-0 w-px bg-gray-100 -translate-x-1/2"></div>

            <div className="space-y-24">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isEven = index % 2 === 0;
                return (
                  <div key={index} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${isEven ? "" : "lg:flex-row-reverse"}`}>
                    <div className="lg:w-1/2 flex justify-center">
                      <div
                        className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] flex items-center justify-center text-white relative z-10 shadow-2xl"
                        style={{ backgroundColor: PRIMARY_COLOR }}
                      >
                        <Icon size={48} className="md:size-60" />
                        <div
                          className="absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl"
                          style={{ backgroundColor: ACCENT_COLOR }}
                        >
                          {index + 1}
                        </div>
                      </div>
                    </div>
                    <div className={`lg:w-1/2 text-center ${isEven ? "lg:text-left" : "lg:text-right"}`}>
                      <h3 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
                        {step.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Step / CTA */}
      <section className="py-24 bg-[#16251C] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-10">
            Get Started in Minutes
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Joining the FertiB2B ecosystem is free. Start building your profile and connecting with global trade partners today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/register"
              className="group px-10 py-5 rounded-full font-bold text-white transition-all flex items-center gap-3"
              style={{ backgroundColor: ACCENT_COLOR }}
            >
              Create Your Account <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
