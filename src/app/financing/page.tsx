"use client";

import Link from "next/link";
import { FaMoneyBillWave, FaFileInvoiceDollar, FaChartPie, FaRegHandshake, FaShieldAlt, FaHistory } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const financingOptions = [
  {
    icon: FaFileInvoiceDollar,
    title: "Inventory Financing",
    description: "Unlock working capital tied up in your warehouse. Use your fertilizer stock as collateral to fund operational growth.",
  },
  {
    icon: FaMoneyBillWave,
    title: "Trade Credit",
    description: "Extend payment terms with your suppliers or offer deferred payment to your buyers through our integrated credit partners.",
  },
  {
    icon: FaShieldAlt,
    title: "Payment Protection",
    description: "Secure your transactions with letters of credit and performance bonds, mitigating the risks of cross-border trade.",
  },
  {
    icon: FaChartPie,
    title: "Structured Finance",
    description: "Customized financial solutions for large-scale procurement projects and long-term supply agreements.",
  },
  {
    icon: FaHistory,
    title: "Early Payment Discounts",
    description: "Optimize your cash flow by accessing discounts for early settlement of invoices through our platform.",
  },
  {
    icon: FaRegHandshake,
    title: "Asset-Based Lending",
    description: "Leverage your accounts receivable and other business assets to secure flexible credit lines.",
  },
];

export default function FinancingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="bg-[#16251C] py-24 md:py-32 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Fuel Your Growth with Specialized Agri-Finance
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              FertiB2B partners with leading financial institutions to provide tailored credit and liquidity solutions for the fertilizer industry.
            </p>
            <Link
              href="/contact?subject=financing"
              className="inline-block px-10 py-4 rounded-full font-bold transition-all hover:scale-105"
              style={{ backgroundColor: ACCENT_COLOR, color: "white" }}
            >
              Request a Consultation
            </Link>
          </div>
        </div>
        {/* Background Graphic */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <FaMoneyBillWave size={600} className="translate-x-1/4 -translate-y-1/4" />
        </div>
      </section>

      {/* Financing Options Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Flexible Solutions for Every Need
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you are a small distributor or a global producer, our financing partners have a solution for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {financingOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div key={index} className="p-10 rounded-[2rem] bg-gray-50 hover:bg-white hover:shadow-2xl transition-all border border-transparent hover:border-gray-100 group">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white transition-transform group-hover:scale-110"
                    style={{ backgroundColor: PRIMARY_COLOR }}
                  >
                    <Icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {option.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {option.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works for finance */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" style={{ color: PRIMARY_COLOR }}>
              The Application Process
            </h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ backgroundColor: ACCENT_COLOR }}>1</div>
                <div>
                  <h4 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>Submit Your Request</h4>
                  <p className="text-gray-600">Provide basic information about your trade volume and financing needs through our secure portal.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ backgroundColor: ACCENT_COLOR }}>2</div>
                <div>
                  <h4 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>Verification & Scoring</h4>
                  <p className="text-gray-600">Our partners review your trade history and verification status on FertiB2B for rapid credit assessment.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ backgroundColor: ACCENT_COLOR }}>3</div>
                <div>
                  <h4 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>Instant Approval</h4>
                  <p className="text-gray-600">Receive competitive financing offers within 48-72 hours, ready to be deployed for your next trade.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
