"use client";

import Link from "next/link";
import { FaExchangeAlt, FaFileContract, FaBalanceScale, FaSearchDollar, FaChartBar, FaLock } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const tradingData = {
  hero: {
    heading: "Institutional Procurement & Global Trading",
    subheading: "Advanced trading tools for bulk fertilizer procurement. Secure, transparent, and data-driven transactions for global market participants.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1760121413294x986692749053719200/kai-oberhauser-KOcX_vw75Xs-unsplash.webp",
  },
  services: [
    {
      icon: FaExchangeAlt,
      title: "Spot & Forward Trading",
      description: "Execute immediate spot trades or secure future supply with customizable forward contracts tailored to your seasonal needs.",
    },
    {
      icon: FaFileContract,
      title: "Automated RFQs",
      description: "Send Requests for Quotation to hundreds of verified producers simultaneously, receiving structured, comparable offers in real-time.",
    },
    {
      icon: FaBalanceScale,
      title: "Price Discovery",
      description: "Leverage our proprietary price indices to understand true market value and negotiate better deals for your organization.",
    },
    {
      icon: FaSearchDollar,
      title: "Global Sourcing",
      description: "Identify new supply sources based on product specification, carbon footprint, and proximity to your delivery locations.",
    },
    {
      icon: FaChartBar,
      title: "Trade Execution Analytics",
      description: "Track your procurement performance against market benchmarks and internal KPIs with comprehensive dashboards.",
    },
    {
      icon: FaLock,
      title: "Secure Escrow",
      description: "Mitigate counterparty risk with our integrated escrow and trade finance services, ensuring funds are only released upon delivery.",
    },
  ],
};

export default function ProcurementTradingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${tradingData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {tradingData.hero.heading}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            {tradingData.hero.subheading}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/register"
              className="px-8 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: ACCENT_COLOR }}
            >
              Start Trading
            </Link>
            <Link
              href="/directory"
              className="px-8 py-4 rounded-full font-bold bg-white text-black hover:bg-gray-100 transition-all"
            >
              View Producer Directory
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {tradingData.services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white"
                      style={{ backgroundColor: PRIMARY_COLOR }}
                    >
                      <Icon size={28} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3" style={{ color: PRIMARY_COLOR }}>
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Market Data Teaser */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#F3F4F6] rounded-[2.5rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
                Unprecedented Market Intelligence
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Stop trading in the dark. Our platform aggregates anonymous trade data from across the globe to give you the most accurate price indices for Urea, DAP, Potash, and more.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <FaCheckCircle style={{ color: ACCENT_COLOR }} /> Weekly global price benchmarks
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <FaCheckCircle style={{ color: ACCENT_COLOR }} /> Seasonal demand forecasting
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <FaCheckCircle style={{ color: ACCENT_COLOR }} /> Geopolitical risk assessment
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="aspect-[4/3] bg-white rounded-3xl shadow-xl p-8 border border-gray-100 flex items-center justify-center">
                 <FaChartBar size={120} className="text-gray-200" />
                 <p className="absolute text-gray-400 font-medium italic">Interactive charts coming soon...</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { FaCheckCircle } from "react-icons/fa";
