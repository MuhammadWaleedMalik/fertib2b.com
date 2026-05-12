"use client";

import Link from "next/link";
import { FaShip, FaTruck, FaBox, FaMapMarkedAlt, FaFileContract, FaSearchLocation } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const logisticsFeatures = [
  {
    icon: FaShip,
    title: "Ocean Freight",
    description: "Access competitive rates for bulk and container shipments through our network of verified maritime carriers.",
  },
  {
    icon: FaTruck,
    title: "Last-Mile Delivery",
    description: "Coordinate regional distribution from ports to local warehouses or directly to large-scale agricultural enterprises.",
  },
  {
    icon: FaMapMarkedAlt,
    title: "Real-time Tracking",
    description: "Monitor your cargo's location and status at every stage of the journey with our integrated tracking dashboard.",
  },
  {
    icon: FaBox,
    title: "Warehousing Solutions",
    description: "Find and book secure storage facilities in strategic locations to optimize your supply chain and reduce lead times.",
  },
  {
    icon: FaFileContract,
    title: "Customs Compliance",
    description: "Simplify international trade with automated documentation and expert guidance on local regulations and tariffs.",
  },
  {
    icon: FaSearchLocation,
    title: "Route Optimization",
    description: "Leverage AI-driven insights to identify the fastest and most cost-effective shipping routes for your products.",
  },
];

export default function LogisticsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-[#16251C] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Seamless Logistics for Global Fertilizer Trade
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              FertiB2B integrates with leading logistics providers to ensure your products arrive safely, on time, and at the best possible price.
            </p>
            <Link
              href="/contact?subject=logistics"
              className="inline-block px-10 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: ACCENT_COLOR }}
            >
              Get a Shipping Quote
            </Link>
          </div>
        </div>
        {/* Abstract Background Elements */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ backgroundColor: ACCENT_COLOR }}></div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Integrated Supply Chain Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We remove the complexity of moving bulk fertilizer across borders, providing you with full visibility and control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {logisticsFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group p-10 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-gray-100">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: PRIMARY_COLOR + "10", color: PRIMARY_COLOR }}
                  >
                    <Icon size={28} />
                  </div>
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

      {/* Global Coverage Teaser */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
               <div className="relative">
                  <div className="aspect-video bg-gray-200 rounded-3xl overflow-hidden flex items-center justify-center">
                     <FaMapMarkedAlt size={100} className="text-gray-300" />
                     <p className="absolute text-gray-400 font-medium italic">Interactive trade map coming soon...</p>
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block border border-gray-50">
                     <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Active Vessels</p>
                     <p className="text-3xl font-bold" style={{ color: PRIMARY_COLOR }}>124</p>
                  </div>
               </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
                Global Coverage, Local Expertise
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our logistics network covers all major fertilizer trading hubs, from the Arabian Gulf to the Gulf of Mexico. We work with local experts who understand the specific requirements of handling agricultural inputs.
              </p>
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <h4 className="font-bold text-gray-800 mb-2">Major Ports</h4>
                    <p className="text-sm text-gray-500">200+ ports served worldwide</p>
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800 mb-2">Documentation</h4>
                    <p className="text-sm text-gray-500">100% digital BL & CO</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
