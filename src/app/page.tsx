"use client";

import { color } from "framer-motion";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { FaChevronLeft, FaChevronRight, FaEnvelope, FaComments, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#16251C";
const SECONDARY_COLOR = "#000000";
const BG_LIGHT = "#FFFFFF";
const TEXT_DARK = "#1A1A1A";
const TEXT_GRAY = "#4A4A4A";

// ============================================================================
// PAGE 1: HERO SECTION WITH BACKGROUND VIDEO
// ============================================================================
const page1Data = {
  heading: "The Global B2B Marketplace for Fertilizer Inputs & Outputs",
  subheading: "Trade Inputs. Sell Specialty Fertilizers. Finance Every Deal.",
  paragraph: "GetFertilizer connects producers, ingredient suppliers, and nutrient recyclers in one platform. Source verified raw materials, list specialty fertilizers, access embedded financing, and transact with confidence across borders.",
  ctaText1: "Request a Quote",
  ctaLink1: "/request-quote",
  ctaText2: "Join as Producer / Supplier",
  ctaLink2: "/register",
  videoUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1745494151516x945245679706537300/Getfertilizer%20Intro%20video.mp4?", // Replace with your video URL
};

// ============================================================================
// PAGE 2: TRUSTED PARTNERS
// ============================================================================
const page2Data = {
  partnerImages: [
    { src: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1743534303103x815878795710228700/allianz-logo-test.svg", alt: "Partner 1" },
    { src: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1743534618101x739224388906639500/BNP.PA_BIG.svg", alt: "Partner 2" },
    { src: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1743616982395x891860102124358400/Flexport_logo.svg", alt: "Partner 3" },
    { src: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1743534396822x710594385643314600/Maersk_Group_Logo.svg", alt: "Partner 4" },
  ],
};

// ============================================================================
// PAGE 3: WHO WE EMPOWER
// ============================================================================
const page3Data = {
  heading: "Who We Empower",
  subheading: "Fertilizer Producers, Input Suppliers & Nutrient Recyclers",
  paragraph: "Whether you produce specialty fertilizers, supply raw materials, or recover nutrients from waste, GetFertilizer is your trusted B2B network to connect, trade, and grow — with traceability, financing, and logistics built in.",
  cards: [
    {
      title: "Fertilizer Producers",
      subheading: "Source & Formulate",
      description: "Source verified ingredients (micronutrients, chelates, recycled feedstocks), formulate specialty fertilizers, and list outputs to reach global demand within one platform.",
      imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1761034309127x408711336279924860/Group%20217.svg",
    },
    {
      title: "Input & Raw Material Suppliers",
      subheading: "List & Sell",
      description: "List and sell raw materials, from chemical ingredients to compost, recycled minerals, and green ammonia, directly to producers who need them.",
      imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1761034885568x182842318658388060/Group%20204.svg",
    },
    {
      title: "Nutrient Recyclers / Waste Firms / AgTechs",
      subheading: "Transform Waste into Value",
      description: "Transform waste streams (digestate, ash, compost, by-products) into revenue. Sell recovered nutrients into your platform's pipeline.",
      imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/f1761034941103x380248667275634900/Content%20%281%29.svg",
    },
  ],
};

// ============================================================================
// PAGE 4: STATS SECTION
// ============================================================================
const page4Data = {
  heading: "Every Day, Verified Fertilizer Trade Flows Through GetFertilizer",
  subheading: "Producers and suppliers trust us for sourcing, financing, and delivery — 365 days a year.",
  ctaText: "Get started",
  ctaLink: "/register",
  stats: [
    { value: "210 days", label: "Payment terms up to 210 days", description: "Stay flexible with financing that lets you extend payment periods up to 210 days after credit approval." },
    { value: "8 Hours", label: "Average response time for quotes", description: "Get the best quote within 8 hours of your request, thanks to our expansive supplier network." },
    { value: "45+", label: "Countries served worldwide", description: "From the Americas to Asia, we supply fertilizer to over 25 countries, ensuring a reliable and timely delivery network." },
  ],
};

// ============================================================================
// PAGE 5: HOW IT WORKS - FIRST SECTION
// ============================================================================
const page5Data = {
  heading: "How it works",
  subheading: "Streamlined Sourcing and Financing, from Browse to Delivery",
  paragraph: "At GetFertilizer, we simplify the entire fertilizer sourcing process, offering end-to-end solutions to buyers and sellers. From exploring options to closing deals, and even securing financing, we've got you covered. Here's how it works:",
  imageUrl: "/1.png",
};

// ============================================================================
// PAGE 6: HOW IT WORKS - SECOND SECTION
// ============================================================================
const page6Data = {
  heading: "How it works",
  subheading: "Make your sourcing workflow work for you",
  paragraph: "Automate time-consuming sourcing activities. No more Googling, searching internal portals, cold-calling, or repetitive outreach.",
  imageUrl: "/2.png",
};

// ============================================================================
// PAGE 7: CLOSING THE NUTRIENT LOOP
// ============================================================================
const page7Data = {
  heading: "Closing the Nutrient Loop",
  subheading: "Streamlined Sourcing and Financing, from Browse to Delivery",
  paragraph: "At GetFertilizer, we believe in transforming waste into value. That's why we welcome nutrient recyclers, waste management firms, and biogas/compost plants to monetize their by-products. Your processed residues (ash, digestate, compost, biochar) can become valuable inputs in the fertilizer supply chain. We verify, certify, and integrate sustainability metrics (carbon saved, nutrient reuse) into every listing.",
  imageUrl: "/3.png",
};

// ============================================================================
// PAGE 8: TESTIMONIALS SECTION
// ============================================================================
const testimonialsData = [
  {
    id: 1,
    text: "GetFertilizer has been a game-changer for my business. I was able to find high-quality, affordable fertilizers that perfectly suit my crops. The ease of comparing suppliers and getting quotes saved me so much time. My yields have improved, and the soil health is better than ever. If you're looking to enhance your farms productivity, I highly recommend GetFertilizer!",
    author: "David Beekhof",
    company: "Green Valley Farms",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=768,h=533,f=auto,dpr=1.5,fit=contain/f1728293905146x468480478114717400/gregory-hayes-QFmNQXLPbZc-unsplash.webp",
  },
  {
    id: 2,
    text: "The platform has revolutionized how we source our raw materials. The transparency and verification process gives us confidence in every transaction. We've expanded our supplier network globally and reduced our procurement costs significantly.",
    author: "Sarah Johnson",
    company: "AgriGlobal Solutions",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=768,h=578,f=auto,dpr=1.5,fit=contain/f1728293936929x994231255155157100/nate-johnston-MRh6Kb16afE-unsplash.webp",
  },
];

// ============================================================================
// PAGE 9: READY TO TRADE SECTION
// ============================================================================
const page9Data = {
  heading: "Ready to Trade Smarter?",
  subheading: "Join the global fertilizer network and source inputs, sell outputs, and scale with confidence.",
  ctaText: "Join as Producer / Input Supplier",
  ctaLink: "/register",
};

// ============================================================================
// PAGE 10: FULL WIDTH IMAGE
// ============================================================================
const page10Data = {
  imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1536,h=506,f=auto,dpr=1.5,fit=contain/f1743689511794x235729719185499680/Ordertrial.webp",
  alt: "GetFertilizer Platform Showcase",
};

// ============================================================================
// PAGE 11: CONTACT SECTION
// ============================================================================
const page11Data = {
  heading: "Contact us",
  subheading: "Chat to our friendly team",
  paragraph: "If you have questions or need assistance with our B2B marketplace, our team is here to help. Reach out to us anytime for prompt and professional support.",
  contactMethods: [
    { icon: FaEnvelope, title: "Email", detail: "hello@getfertilizer.com", link: "mailto:hello@getfertilizer.com" },
    { icon: FaComments, title: "Live chat", detail: "Chat with us", link: "#" },
    { icon: FaMapMarkerAlt, title: "Office", detail: "Come say hello at our office HQ", link: "#" },
    { icon: FaPhone, title: "Phone", detail: "Mon-Fri from 8am to 5pm", link: "tel:+1234567890" },
  ],
};

export default function GetFertilizerPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  // Testimonial navigation
  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  // Form handling
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email) {
      setFormStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }
    
    // Simulate form submission
    console.log("Form submitted:", formData);
    setFormStatus({ type: "success", message: "Thank you for your message! We'll get back to you soon." });
    
    // Reset form
    setFormData({ firstName: "", lastName: "", email: "", message: "" });
    
    // Clear status after 5 seconds
    setTimeout(() => setFormStatus({ type: null, message: "" }), 5000);
  };

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-sans">
      
      {/* ===== PAGE 1: HERO WITH BACKGROUND VIDEO ===== */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={page1Data.videoUrl} type="video/mp4" />
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        
        {/* Content */}
        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className=" text-gray-300 font-bold mb-6 leading-tight">
            {page1Data.heading}
          </h1>
          <p className="text-xl md:text-6xl text-white font-semibold mb-4">
            {page1Data.subheading}
          </p>
          <p className="text-base md:text-lg mb-8 text-gray-200">
            {page1Data.paragraph}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={page1Data.ctaLink1}
              className="inline-block px-8 py-3 rounded-lg font-semibold text-base transition transform hover:scale-105"
              style={{ backgroundColor: 'white', color: PRIMARY_COLOR }}
            >
              {page1Data.ctaText1}
            </Link>
            <Link
              href={page1Data.ctaLink2}
              className="inline-block px-8 py-3 rounded-lg font-semibold text-base transition border-2 hover:bg-white hover:text-black"
              style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
            >
              {page1Data.ctaText2}
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PAGE 2: TRUSTED PARTNERS ===== */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center justify-items-center">
            {page2Data.partnerImages.map((partner, index) => (
              <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
                <img src={partner.src} alt={partner.alt} className="h-12 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: WHO WE EMPOWER ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-left mb-12">
            <h2 className="text-3xl md:text-xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {page3Data.heading}
            </h2>
            <h3 className="text-xl md:text-6xl text-gray-700 mb-4">{page3Data.subheading}</h3>
            <p className="text-gray-600  w-1/2">{page3Data.paragraph}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {page3Data.cards.map((card, index) => (
              <div key={index} className=" text-left hover:shadow-lg transition-shadow">
                <div className="w-96 h-64 mx-auto mb-4  flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "20" }}>
                  <img src={card.imageUrl} alt={card.title} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: PRIMARY_COLOR }}>{card.title}</h3>
                <p className="text-sm font-semibold text-gray-500 mb-3">{card.subheading}</p>
                <p className="text-gray-600 text-sm">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 4: STATS SECTION ===== */}
      <section className="py-20" style={{ backgroundColor: 'white' , color : PRIMARY_COLOR } }>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-left w-1/2 mb-12" >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" >{page4Data.heading}</h2>
            <p className="text-lg " style={{color : PRIMARY_COLOR}}>  {page4Data.subheading}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {page4Data.stats.map((stat, index) => (
              <div key={index} className="bg-white/10 rounded-xl p-6 text-center backdrop-blur-sm" style={{color : PRIMARY_COLOR}}>
                <div className="text-4xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="font-semibold mb-3">{stat.label}</div>
                <p className="text-sm " style={{color : PRIMARY_COLOR}}>{stat.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link
              href={page4Data.ctaLink}
              className="inline-block bg-white px-8 py-3 rounded-lg font-semibold text-base transition hover:bg-gray-100"
              style={{ color: PRIMARY_COLOR }}
            >
              {page4Data.ctaText} →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== PAGE 5: HOW IT WORKS - FIRST ===== */}
      <section className="py-20" style={{backgroundColor : PRIMARY_COLOR}}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'white' }}>{page5Data.heading}</h2>
            <h3 className="text-5xl font-semibold mb-4 text-white">{page5Data.subheading}</h3>
            <p className="text-gray-200 leading-relaxed">{page5Data.paragraph}</p>
          </div>
        </div>
          <div className="p-20">
            <img src={page5Data.imageUrl} alt="How it works" className="w-full rounded-xl shadow-lg" />
          </div>
      </section>

      {/* ===== PAGE 6: HOW IT WORKS - SECOND ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page6Data.heading}</h2>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">{page6Data.subheading}</h3>
            <p className="text-gray-600 leading-relaxed">{page6Data.paragraph}</p>
          </div>
        </div>
          <div className="flex-1">
            <img src={page6Data.imageUrl} alt="How it works" className="w-full rounded-xl shadow-lg" />
          </div>
      </section>

      {/* ===== PAGE 7: CLOSING THE NUTRIENT LOOP ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page7Data.heading}</h2>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">{page7Data.subheading}</h3>
            <p className="text-gray-600 leading-relaxed">{page7Data.paragraph}</p>
          </div>
        </div>
          <div className="flex-1">
            <img src={page7Data.imageUrl} alt="Nutrient Loop" className="w-full rounded-xl shadow-lg" />
          </div>
      </section>

      {/* ===== PAGE 8: TESTIMONIALS SECTION ===== */}
      <section className="py-20" style={{ backgroundColor: PRIMARY_COLOR }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left side - Testimonial Text */}
              <div className="flex-1 p-8 md:p-12">
                <div className="mb-6">
                  <svg className="w-10 h-10 opacity-50" style={{ color: PRIMARY_COLOR }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {testimonialsData[currentTestimonial].text}
                </p>
                <div className="mt-4">
                  <p className="font-bold text-lg" style={{ color: PRIMARY_COLOR }}>
                    {testimonialsData[currentTestimonial].author}
                  </p>
                  <p className="text-gray-500">{testimonialsData[currentTestimonial].company}</p>
                </div>
                
                {/* Navigation Arrows */}
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={prevTestimonial}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <FaChevronLeft className="text-gray-600" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <FaChevronRight className="text-gray-600" />
                  </button>
                </div>
              </div>
              
              {/* Right side - Image */}
              <div className="flex-1">
                <img 
                  src={testimonialsData[currentTestimonial].imageUrl} 
                  alt={testimonialsData[currentTestimonial].author}
                  className="w-full h-full object-cover min-h-[300px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PAGE 9: READY TO TRADE SECTION ===== */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
            {page9Data.heading}
          </h2>
          <p className="text-lg text-gray-600 mb-8">{page9Data.subheading}</p>
          <Link
            href={page9Data.ctaLink}
            className="inline-block px-8 py-3 rounded-lg font-semibold text-base transition hover:opacity-90"
            style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
          >
            {page9Data.ctaText} →
          </Link>
        </div>
      </section>

      {/* ===== PAGE 10: FULL WIDTH IMAGE ===== */}
      <section className="w-full">
        <img src={page10Data.imageUrl} alt={page10Data.alt} className="w-full h-auto object-cover" />
      </section>

      {/* ===== PAGE 11: CONTACT SECTION ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>{page11Data.heading}</h2>
            <p className="text-xl text-gray-600 mb-4">{page11Data.subheading}</p>
            <p className="text-gray-500 max-w-2xl mx-auto">{page11Data.paragraph}</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left side - Contact Methods */}
            <div className="lg:w-1/3">
              <div className="space-y-6">
                {page11Data.contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <a
                      key={index}
                      href={method.link}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: PRIMARY_COLOR + "20" }}>
                        <Icon style={{ color: PRIMARY_COLOR }} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">{method.title}</h3>
                        <p className="text-sm text-gray-500">{method.detail}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
            
            {/* Right side - Contact Form */}
            <div className="lg:w-2/3">
              <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C]"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C]"
                    required
                  />
                </div>
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Leave us a message..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C] resize-none"
                  />
                </div>
                
                {formStatus.type && (
                  <div className={`mb-4 p-3 rounded-lg ${formStatus.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {formStatus.message}
                  </div>
                )}
                
                <button
                  type="submit"
                  className="w-full px-8 py-3 rounded-lg font-semibold text-base transition hover:opacity-90"
                  style={{ backgroundColor: PRIMARY_COLOR, color: "white" }}
                >
                  Send message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}