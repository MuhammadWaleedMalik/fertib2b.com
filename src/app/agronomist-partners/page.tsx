"use client";

import Link from "next/link";
import { FaUserMd, FaMicroscope, FaVial, FaChartLine, FaSeedling, FaFileAlt } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const agronomistFeatures = [
  {
    icon: FaVial,
    title: "Soil Analysis",
    description: "Connect with certified labs and agronomists to perform detailed soil testing and nutrient profiling.",
  },
  {
    icon: FaSeedling,
    title: "Customized NPK Blends",
    description: "Work with experts to design the exact fertilizer formulation your soil and crops require for maximum yield.",
  },
  {
    icon: FaChartLine,
    title: "Yield Optimization",
    description: "Leverage data-driven insights to optimize application rates and timing throughout the growing season.",
  },
  {
    icon: FaFileAlt,
    title: "Compliance Reporting",
    description: "Generate professional nutrient management plans and environmental compliance reports automatically.",
  },
  {
    icon: FaMicroscope,
    title: "Disease Monitoring",
    description: "Access specialized advice on plant pathology and nutrient-related deficiency management.",
  },
  {
    icon: FaUserMd,
    title: "Expert Consultations",
    description: "Book one-on-one sessions with specialized agronomists focusing on your specific crop and climate zone.",
  },
];

export default function AgronomistPartnersPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-gray-50 py-24 md:py-32 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight" style={{ color: PRIMARY_COLOR }}>
              Scientific Expertise for Superior Yields
            </h1>
            <p className="text-xl text-gray-600 mb-10">
              FertiB2B connects you with a global network of independent agronomists and soil scientists. Move beyond generic products and embrace precision agriculture.
            </p>
            <div className="flex gap-4">
              <Link
                href="/register?type=agronomist"
                className="px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                Join as an Expert
              </Link>
              <Link
                href="/directory"
                className="px-8 py-4 rounded-full font-bold border-2 border-gray-200 hover:bg-gray-50 transition-all"
              >
                Find an Agronomist
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="aspect-[4/3] bg-gray-200 rounded-[3rem] overflow-hidden">
               <img
                src="https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,fit=cover/f1727866864812x130705956159009600/jan-kopriva-LTMaAwxanGk-unsplash.webp"
                alt="Agronomist working"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              How Our Partners Support You
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our agronomists provide the critical intelligence needed to turn fertilizer inputs into agricultural output.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {agronomistFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="p-10 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 group">
                  <Icon style={{ color: ACCENT_COLOR }} size={40} className="mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partners Logos / Teaser */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.3em] mb-12">Trusted by Leading Institutions</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale">
             <div className="text-2xl font-bold">AGRI-UNIVERSITY</div>
             <div className="text-2xl font-bold">SOIL-LABS GLOBAL</div>
             <div className="text-2xl font-bold">NUTRIENT INSTITUTE</div>
             <div className="text-2xl font-bold">BIO-TECH AGRI</div>
          </div>
        </div>
      </section>
    </div>
  );
}
