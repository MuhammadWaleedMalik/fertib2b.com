"use client";

import Link from "next/link";

import { useState } from "react";
import { FaCalculator, FaChevronRight, FaInfoCircle } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

export default function QuotePage() {
  const [formData, setFormData] = useState({
    productType: "",
    quantity: "",
    destination: "",
    deliveryDate: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Quote request submitted! Our team will contact you within 24 hours.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero / Header */}
      <section className="bg-gray-50 py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#6DB341]/10 text-[#6DB341] px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <FaCalculator /> Instant Quote Engine
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
            Get a Customized Quote in Minutes
          </h1>
          <p className="text-lg text-gray-600">
            Tell us about your fertilizer requirements and receive a detailed price estimate including logistics and financing options.
          </p>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Form */}
            <div className="lg:w-2/3">
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 shadow-2xl rounded-[2.5rem] p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Product Type</label>
                    <select
                      name="productType"
                      value={formData.productType}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-gray-50"
                      required
                    >
                      <option value="">Select a product</option>
                      <option value="urea">Urea (46% N)</option>
                      <option value="dap">DAP (18-46-0)</option>
                      <option value="map">MAP (11-52-0)</option>
                      <option value="mop">MOP (Potash)</option>
                      <option value="specialty">Specialty Fertilizer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Quantity (Metric Tons)</label>
                    <input
                      type="number"
                      name="quantity"
                      placeholder="e.g. 500"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-gray-50"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Destination Port/Region</label>
                    <input
                      type="text"
                      name="destination"
                      placeholder="e.g. Port of Rotterdam"
                      value={formData.destination}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-gray-50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3">Desired Delivery Date</label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={formData.deliveryDate}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-gray-50"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 rounded-2xl font-bold text-white transition-all hover:shadow-xl flex items-center justify-center gap-3"
                  style={{ backgroundColor: PRIMARY_COLOR }}
                >
                  Generate My Quote <FaChevronRight size={14} />
                </button>

                <p className="mt-6 text-center text-sm text-gray-400">
                  By clicking "Generate My Quote", you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>

            {/* Sidebar Info */}
            <div className="lg:w-1/3">
              <div className="space-y-6">
                <div className="p-8 bg-[#16251C] text-white rounded-3xl">
                  <h3 className="text-xl font-bold mb-4">Why use our quote engine?</h3>
                  <ul className="space-y-4">
                    <li className="flex gap-3 text-sm text-gray-300">
                      <FaInfoCircle className="flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                      <span>Access real-time pricing from 100+ verified producers.</span>
                    </li>
                    <li className="flex gap-3 text-sm text-gray-300">
                      <FaInfoCircle className="flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                      <span>Integrated logistics calculations for door-to-door pricing.</span>
                    </li>
                    <li className="flex gap-3 text-sm text-gray-300">
                      <FaInfoCircle className="flex-shrink-0 mt-1" style={{ color: ACCENT_COLOR }} />
                      <span>Transparent fee structure with no hidden costs.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
                  <h3 className="text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>Need bulk pricing?</h3>
                  <p className="text-sm text-gray-600 mb-6">
                    For orders over 5,000 metric tons, we offer specialized institutional pricing and dedicated trade support.
                  </p>
                  <Link href="/contact" className="text-sm font-bold underline" style={{ color: PRIMARY_COLOR }}>
                    Talk to our Bulk Trading Desk
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
