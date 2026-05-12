"use client";

import Link from "next/link";
import { FaIndustry, FaGlobeAmericas, FaHandshake, FaDatabase, FaMoneyCheckAlt, FaLeaf } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const producerData = {
  hero: {
    heading: "Maximize Your Production & Global Reach",
    subheading: "FertiB2B provides fertilizer producers with a direct pipeline to verified global buyers, streamlined logistics, and real-time market intelligence.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1751460345299x955755870472298600/ricardo-gomez-angel-96TrUSmCfB4-unsplash.webp",
  },
  solutions: [
    {
      icon: FaGlobeAmericas,
      title: "Direct Market Access",
      description: "Bypass traditional intermediaries and sell directly to verified distributors and large-scale agricultural enterprises worldwide.",
    },
    {
      icon: FaDatabase,
      title: "Real-time Analytics",
      description: "Optimize your production cycles based on live demand data, price trends, and inventory levels across different regions.",
    },
    {
      icon: FaHandshake,
      title: "Smart Contracts",
      description: "Secure your transactions with automated smart contracts that ensure timely payments and clear compliance with trade terms.",
    },
    {
      icon: FaMoneyCheckAlt,
      title: "Trade Finance",
      description: "Access flexible financing solutions to manage working capital and mitigate the risks associated with international trade.",
    },
    {
      icon: FaIndustry,
      title: "Supply Chain Optimization",
      description: "Integrated tools for inventory management and demand forecasting to keep your facility running at peak efficiency.",
    },
    {
      icon: FaLeaf,
      title: "Sustainability Tracking",
      description: "Certify and promote your low-carbon fertilizer products to meet the growing global demand for sustainable inputs.",
    },
  ],
};

export default function ForProducersPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${producerData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-[#16251C]/60"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              {producerData.hero.heading}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10">
              {producerData.hero.subheading}
            </p>
            <Link
              href="/register?type=producer"
              className="inline-block px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: ACCENT_COLOR }}
            >
              Partner with Us
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Solutions for Modern Fertilizer Producers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored tools to help you scale your production and dominate the global market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {producerData.solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-accent transition-all group"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform"
                    style={{ backgroundColor: PRIMARY_COLOR + "08" }}
                  >
                    <Icon style={{ color: PRIMARY_COLOR }} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {solution.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {solution.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industrial Quote Section */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <blockquote className="text-2xl md:text-4xl italic font-serif mb-8" style={{ color: PRIMARY_COLOR }}>
            "FertiB2B has fundamentally changed how we forecast international demand. It's an indispensable tool for any serious producer today."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
               <img src="https://i.pravatar.cc/150?u=producer" alt="CEO" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-800">Marco Rossi</p>
              <p className="text-sm text-gray-500">CEO, Global Agri-Chemicals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}