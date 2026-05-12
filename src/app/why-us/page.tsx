"use client";

import Link from "next/link";
import { FaCheckCircle, FaChartLine, FaShieldAlt, FaUsers, FaGlobe, FaSeedling } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const whyUsData = {
  hero: {
    heading: "The Trusted Ecosystem for Global Fertilizer Trade",
    subheading: "FertiB2B is more than a marketplace. We are a comprehensive platform designed to solve the complexities of modern agricultural supply chains.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1727866864812x130705956159009600/jan-kopriva-LTMaAwxanGk-unsplash.webp",
  },
  benefits: [
    {
      icon: FaShieldAlt,
      title: "Verified Network",
      description: "Every producer, supplier, and buyer on our platform undergoes a rigorous verification process to ensure trust and reliability.",
    },
    {
      icon: FaChartLine,
      title: "Market Transparency",
      description: "Access real-time pricing data and market trends to make informed decisions for your business.",
    },
    {
      icon: FaGlobe,
      title: "Global Reach",
      description: "Connect with partners across 50+ countries, expanding your market presence and sourcing options.",
    },
    {
      icon: FaSeedling,
      title: "Sustainability Focused",
      description: "We prioritize low-carbon fertilizers and sustainable practices, helping you meet your ESG goals.",
    },
    {
      icon: FaUsers,
      title: "Expert Support",
      description: "Our team of agronomists and trade experts is available to assist you at every step of the process.",
    },
    {
      icon: FaCheckCircle,
      title: "Streamlined Logistics",
      description: "Integrated logistics and financing solutions to ensure your products arrive safely and on time.",
    },
  ],
};

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${whyUsData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {whyUsData.hero.heading}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10">
            {whyUsData.hero.subheading}
          </p>
          <Link
            href="/register"
            className="inline-block px-8 py-4 rounded-full font-bold text-white transition-transform hover:scale-105"
            style={{ backgroundColor: ACCENT_COLOR }}
          >
            Join the Network
          </Link>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              Why Leading Businesses Choose FertiB2B
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide the tools and connections necessary for success in the competitive fertilizer market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {whyUsData.benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: PRIMARY_COLOR + "10" }}
                  >
                    <Icon style={{ color: PRIMARY_COLOR }} size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div
            className="rounded-[3rem] p-12 md:p-20 text-center text-white"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Ready to transform your fertilizer business?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Register today and gain access to a global network of verified partners and premium trading tools.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/register"
                className="w-full sm:w-auto px-10 py-4 rounded-full font-bold transition-all hover:opacity-90"
                style={{ backgroundColor: ACCENT_COLOR }}
              >
                Get Started Now
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-10 py-4 rounded-full font-bold border-2 border-white/20 hover:bg-white/10 transition-all"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
