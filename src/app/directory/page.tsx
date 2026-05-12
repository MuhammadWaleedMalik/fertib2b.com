"use client";

import { FaSearch, FaFilter, FaCheckCircle, FaMapMarkerAlt, FaTag } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const partners = [
  {
    name: "AgriCorp International",
    type: "Producer",
    location: "Saudi Arabia",
    products: ["Urea", "Ammonia", "DAP"],
    verified: true,
    logo: "https://i.pravatar.cc/150?u=agricorp",
  },
  {
    name: "GreenSupply Ltd.",
    type: "Distributor",
    location: "Netherlands",
    products: ["NPK Blends", "Organic Fertilizer"],
    verified: true,
    logo: "https://i.pravatar.cc/150?u=greensupply",
  },
  {
    name: "EuroFertilizers S.A.",
    type: "Producer",
    location: "Germany",
    products: ["CAN", "AN", "Potash"],
    verified: true,
    logo: "https://i.pravatar.cc/150?u=eurofert",
  },
  {
    name: "Global Trading Group",
    type: "Trader",
    location: "Singapore",
    products: ["Bulk Commodities", "Phosphate Rock"],
    verified: true,
    logo: "https://i.pravatar.cc/150?u=globaltrade",
  },
  {
    name: "TerraAgro Brazil",
    type: "Distributor",
    location: "Brazil",
    products: ["Liquid Fertilizers", "Micronutrients"],
    verified: false,
    logo: "https://i.pravatar.cc/150?u=terraagro",
  },
  {
    name: "Pacific Agri-Products",
    type: "Producer",
    location: "Australia",
    products: ["SOP", "MOP", "Magnesium"],
    verified: true,
    logo: "https://i.pravatar.cc/150?u=pacificagri",
  },
];

export default function DirectoryPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <section className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>Partner Directory</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            Browse our global network of verified producers, distributors, and trading partners.
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by company name, product, or location..."
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all"
              />
            </div>
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-100 rounded-xl font-bold hover:bg-gray-200 transition-all">
              <FaFilter /> Filters
            </button>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden">
                    <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover" />
                  </div>
                  {partner.verified && (
                    <div className="flex items-center gap-1 bg-[#6DB341]/10 text-[#6DB341] px-3 py-1 rounded-full text-xs font-bold">
                      <FaCheckCircle size={10} /> VERIFIED
                    </div>
                  )}
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-[#6DB341] transition-colors" style={{ color: PRIMARY_COLOR }}>
                  {partner.name}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <FaMapMarkerAlt size={12} /> {partner.location} • <span className="font-semibold text-gray-700">{partner.type}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {partner.products.map((product, pIndex) => (
                    <span key={pIndex} className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600 flex items-center gap-1">
                      <FaTag size={8} /> {product}
                    </span>
                  ))}
                </div>

                <button
                  className="w-full py-3 rounded-xl border-2 border-gray-100 font-bold hover:bg-[#16251C] hover:text-white hover:border-[#16251C] transition-all text-sm"
                  style={{ color: PRIMARY_COLOR }}
                >
                  View Profile
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <p className="text-gray-500 mb-6">Showing 6 of 1,200+ partners</p>
             <button className="px-10 py-4 bg-[#16251C] text-white rounded-full font-bold hover:opacity-90 transition-all">
                Load More Partners
             </button>
          </div>
        </div>
      </section>
    </div>
  );
}
