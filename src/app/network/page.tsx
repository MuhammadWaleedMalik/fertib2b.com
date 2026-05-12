"use client";

import Link from "next/link";
import { FaGlobe, FaHandshake, FaUserCheck, FaProjectDiagram, FaLock, FaCertificate } from "react-icons/fa";

const PRIMARY_COLOR = "#16251C";
const ACCENT_COLOR = "#6DB341";

const networkData = {
  hero: {
    heading: "A Global Network of Verified Trade Partners",
    subheading: "Connect with the world's leading fertilizer producers, distributors, and agronomists. Build lasting partnerships based on trust and transparency.",
    backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1727866864812x130705956159009600/jan-kopriva-LTMaAwxanGk-unsplash.webp",
  },
  pillars: [
    {
      icon: FaUserCheck,
      title: "Verified Identities",
      description: "Every member of the FertiB2B network undergoes a multi-stage verification process, ensuring you only trade with legitimate, credit-worthy entities.",
    },
    {
      icon: FaProjectDiagram,
      title: "Direct Connections",
      description: "Our platform removes unnecessary layers, allowing for direct communication and negotiation between producers and institutional buyers.",
    },
    {
      icon: FaGlobe,
      title: "Global Footprint",
      description: "Access markets across 50+ countries. Whether you're looking for Urea from the Middle East or Specialty Fertilizers from Europe, we have the connections.",
    },
    {
      icon: FaLock,
      title: "Secure Communication",
      description: "Trade discussions and document exchanges are encrypted and stored securely, protecting your sensitive business data.",
    },
    {
      icon: FaCertificate,
      title: "Quality Assurance",
      description: "Network members adhere to strict quality standards. Access lab reports and certifications directly through partner profiles.",
    },
    {
      icon: FaHandshake,
      title: "Partnership Ecosystem",
      description: "Beyond buying and selling, find partners for collaborative R&D, joint ventures, and sustainable agriculture initiatives.",
    },
  ],
};

export default function NetworkPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${networkData.hero.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 bg-[#16251C]/60"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            {networkData.hero.heading}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            {networkData.hero.subheading}
          </p>
          <Link
            href="/directory"
            className="inline-block px-10 py-4 rounded-full font-bold text-white transition-all hover:opacity-90"
            style={{ backgroundColor: ACCENT_COLOR }}
          >
            Explore Directory
          </Link>
        </div>
      </section>

      {/* Network Stats */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
              <p className="text-5xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>1,200+</p>
              <p className="text-gray-500 font-medium uppercase tracking-wider">Verified Companies</p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
              <p className="text-5xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>50+</p>
              <p className="text-gray-500 font-medium uppercase tracking-wider">Countries Represented</p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-sm border border-gray-100">
              <p className="text-5xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>$4.5B</p>
              <p className="text-gray-500 font-medium uppercase tracking-wider">Combined Annual Capacity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
              The Foundation of Our Network
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We build tools that foster trust, enabling high-value trade in an increasingly digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {networkData.pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 rotate-3 transition-transform hover:rotate-0"
                    style={{ backgroundColor: PRIMARY_COLOR + "10" }}
                  >
                    <Icon size={32} style={{ color: PRIMARY_COLOR }} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-10" style={{ color: PRIMARY_COLOR }}>
            Join the Global Elite
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Whether you are a major producer or a growing distributor, our network has the partners you need to reach the next level.
          </p>
          <Link
            href="/register"
            className="inline-block px-12 py-5 rounded-full font-bold text-white transition-all hover:shadow-2xl"
            style={{ backgroundColor: ACCENT_COLOR }}
          >
            Apply for Membership
          </Link>
        </div>
      </section>
    </div>
  );
}
