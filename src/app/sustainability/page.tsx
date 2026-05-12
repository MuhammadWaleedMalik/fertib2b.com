"use client";

import Link from "next/link";
import { FaLeaf, FaRecycle, FaWind, FaWater, FaMicroscope, FaCertificate } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const sustainabilityData = {
  hero: {
    heading: "Decarbonizing the Future of Agriculture",
    subheading: "FertiB2B is committed to accelerating the transition to sustainable fertilization. We help producers track carbon footprints and buyers source low-carbon inputs.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1727866864812x130705956159009600/jan-kopriva-LTMaAwxanGk-unsplash.webp",
  },
  pillars: [
    {
      icon: FaWind,
      title: "Low-Carbon Nitrogen",
      description: "Supporting the development and trade of blue and green ammonia, significantly reducing the GHG emissions of nitrogen fertilizer production.",
    },
    {
      icon: FaRecycle,
      title: "Circular Phosphorus",
      description: "Promoting phosphorus recovery and recycling from organic waste streams to secure supply and reduce environmental leaching.",
    },
    {
      icon: FaMicroscope,
      title: "Nano-Fertilizers",
      description: "Facilitating the adoption of high-efficiency nano-enabled fertilizers that reduce runoff and improve plant nutrient uptake.",
    },
    {
      icon: FaWater,
      title: "Water Protection",
      description: "Advocating for slow-release technologies and precision application to prevent nutrient leaching into groundwater and oceans.",
    },
    {
      icon: FaCertificate,
      title: "Transparency & ESG",
      description: "Providing standardized carbon footprint reporting for all products listed on our platform, enabling better ESG compliance.",
    },
    {
      icon: FaLeaf,
      title: "Soil Health First",
      description: "Focusing on balanced fertilization programs that replenish soil organic matter and preserve long-term agricultural productivity.",
    },
  ],
};

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sustainabilityData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-[#16251C]/70"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <FaLeaf className="mx-auto mb-8" size={64} style={{ color: ACCENT_COLOR }} />
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {sustainabilityData.hero.heading}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            {sustainabilityData.hero.subheading}
          </p>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Our Sustainability Pillars
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We focus on the most impactful areas to reduce the environmental footprint of global agriculture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {sustainabilityData.pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div key={index} className="group p-8 rounded-3xl bg-gray-50 hover:bg-[#6DB341]/5 transition-colors border border-transparent hover:border-[#6DB341]/20">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all group-hover:bg-[#6DB341] group-hover:text-white"
                    style={{ backgroundColor: PRIMARY_COLOR + "10", color: PRIMARY_COLOR }}
                  >
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Green Quote Section */}
      <section className="py-24 bg-gray-50 overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: PRIMARY_COLOR }}>
            Join the Green Revolution
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Are you producing low-carbon or organic fertilizers? Showcase your products to a global audience of environmentally conscious buyers.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 rounded-full font-bold text-white transition-all hover:shadow-xl"
            style={{ backgroundColor: ACCENT_COLOR }}
          >
            Get Certified & Listed
          </Link>
        </div>
        <FaLeaf className="absolute -bottom-10 -right-10 opacity-[0.03] rotate-12" size={400} />
      </section>
    </div>
  );
}
