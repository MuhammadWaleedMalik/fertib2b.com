"use client";

import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We will get back to you shortly.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side: Contact Info */}
        <div className="lg:w-2/5 bg-[#16251C] text-white p-12 md:p-20 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-8">Let's Talk</h1>
            <p className="text-xl text-gray-400 mb-12">
              Have questions about our platform or need support with your trade? Our team is here to help.
            </p>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#6DB341]">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email Us</h4>
                  <p className="text-gray-400">contact@fertib2b.invalid</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#6DB341]">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <p className="text-gray-400">12345678</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-[#6DB341]">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Our Office</h4>
                  <p className="text-gray-400">Tataki 47, Glifada 166 75, Greece</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-gray-500">Follow Us</h4>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#6DB341] transition-colors"><FaLinkedin size={24} /></a>
              <a href="#" className="hover:text-[#6DB341] transition-colors"><FaTwitter size={24} /></a>
              <a href="#" className="hover:text-[#6DB341] transition-colors"><FaFacebook size={24} /></a>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:w-3/5 p-12 md:p-20 bg-gray-50">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-10" style={{ color: PRIMARY_COLOR }}>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="contact@fertib2b.invalid"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Company Name</label>
                  <input
                    type="text"
                    placeholder="Acme Agri"
                    className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">Subject</label>
                  <select className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-white">
                    <option>General Inquiry</option>
                    <option>Sales & Partnerships</option>
                    <option>Technical Support</option>
                    <option>Billing & Payments</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Message</label>
                <textarea
                  rows={6}
                  required
                  placeholder="How can we help you?"
                  className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#16251C] transition-all bg-white resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="px-12 py-5 rounded-full font-bold text-white transition-all hover:shadow-2xl"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                Send Message Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
