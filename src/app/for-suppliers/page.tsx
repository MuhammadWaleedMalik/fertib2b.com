"use client";

import Link from "next/link";
import { FaTruckLoading, FaWarehouse, FaCubes, FaClipboardList, FaNetworkWired, FaTools } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const supplierData = {
  hero: {
    heading: "Scale Your Supply & Distribution Network",
    subheading: "Connect with verified producers and institutional buyers. Manage your inventory, logistics, and sales all in one unified digital platform.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1759396614803x786086825346108500/adrian-infernus-BN6iQEVN0ZQ-unsplash.jpg",
  },
  features: [
    {
      icon: FaTruckLoading,
      title: "Logistics Coordination",
      description: "Seamlessly coordinate shipments with our integrated logistics partners, ensuring timely delivery from plant to port to farm.",
    },
    {
      icon: FaWarehouse,
      title: "Inventory Management",
      description: "Monitor stock levels across multiple locations in real-time, reducing waste and optimizing capital allocation.",
    },
    {
      icon: FaNetworkWired,
      title: "Unified CRM",
      description: "Manage your client relationships, sales pipelines, and contracts within a specialized B2B environment.",
    },
    {
      icon: FaCubes,
      title: "Bulk Order Handling",
      description: "Efficiently process large-scale orders with automated documentation and specialized fulfillment workflows.",
    },
    {
      icon: FaClipboardList,
      title: "Tender Participation",
      description: "Get instant notifications for relevant public and private tenders, expanding your contract opportunities.",
    },
    {
      icon: FaTools,
      title: "Wholesale Marketplace",
      description: "Access our exclusive marketplace to source raw materials or sell finished products at competitive B2B rates.",
    },
  ],
};

export default function ForSuppliersPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${supplierData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-[#000000]/50"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {supplierData.hero.heading}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            {supplierData.hero.subheading}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/register?type=supplier"
              className="px-10 py-4 rounded-full font-bold text-white transition-all hover:scale-105"
              style={{ backgroundColor: ACCENT_COLOR }}
            >
              Become a Supplier
            </Link>
            <Link
              href="/marketplace"
              className="px-10 py-4 rounded-full font-bold border-2 border-white hover:bg-white hover:text-black transition-all"
            >
              Browse Marketplace
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
                End-to-End Tools for Input Suppliers
              </h2>
              <p className="text-xl text-gray-600">
                We simplify the complex world of agricultural supply chains, allowing you to focus on what matters: growing your business.
              </p>
            </div>
            <div className="hidden lg:block pb-2">
               <div className="h-1 w-32 bg-[#6DB341]"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supplierData.features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="p-10 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-500 group border border-transparent hover:border-gray-100"
                >
                  <Icon style={{ color: PRIMARY_COLOR }} size={40} className="mb-8 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Distribution Stats */}
      <section className="py-24 bg-[#16251C] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: ACCENT_COLOR }}>500+</p>
              <p className="text-gray-400 uppercase tracking-widest text-sm">Verified Buyers</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: ACCENT_COLOR }}>45</p>
              <p className="text-gray-400 uppercase tracking-widest text-sm">Active Regions</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: ACCENT_COLOR }}>$2B+</p>
              <p className="text-gray-400 uppercase tracking-widest text-sm">Trade Volume</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: ACCENT_COLOR }}>15%</p>
              <p className="text-gray-400 uppercase tracking-widest text-sm">Efficiency Gain</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}