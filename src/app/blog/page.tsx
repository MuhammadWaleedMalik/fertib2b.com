"use client";

import Link from "next/link";
import { useState } from "react";
import { FaEnvelope, FaComments, FaMapMarkerAlt, FaPhone, FaChevronRight, FaCalendarAlt, FaFolderOpen } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#16251C";
const SECONDARY_COLOR = "#000000";
const ACCENT_COLOR = "#6DB341";

// ============================================================================
// PAGE 1: HERO SECTION WITH BACKGROUND IMAGE
// ============================================================================
const page1Data = {
  heading: "Your Expert Guide to Fertilizers, Agri-Markets & Sustainable Growth",
  subheading: "Explore practical advice, data-driven analysis, and expert perspectives to help you buy, sell, and apply fertilizers effectively.",
  backgroundImageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=1024,h=850,f=auto,dpr=1.5,fit=cover/f1727866864812x130705956159009600/jan-kopriva-LTMaAwxanGk-unsplash.webp",
};

// ============================================================================
// PAGE 2: BLOG POSTS DATA - 4-5 rows with 3 columns each (12-15 posts)
// ============================================================================
const blogPostsData = [
  {
    id: 1,
    category: "Agricultural Best Practices",
    title: "Personalized Fertilizer Solutions for Your Soil",
    description: "Personalize Fertilizer Solutions for Your Soil and Learn Fertilizer Customization",
    date: "November 14, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1763115025402x145388430416433240/tom-de-decker-_dnc3j1oVlk-unsplash.webp",
    slug: "personalized-fertilizer-solutions",
  },
  {
    id: 2,
    category: "Market Insights for Fertilizer Buyers & Sellers",
    title: "Fertilizer & Core Ingredients Price Projections: The 2026 Outlook",
    description: "Fertilizer & Core Ingredients Price Projections: The 2026 Outlook",
    date: "October 10, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1760121413294x986692749053719200/kai-oberhauser-KOcX_vw75Xs-unsplash.webp",
    slug: "fertilizer-price-projections-2026",
  },
  {
    id: 3,
    category: "Market Insights for Fertilizer Buyers & Sellers",
    title: "Navigating the Digital Revolution in Fertilizer Procurement",
    description: "An in-depth analysis of how digital platforms are transforming fertilizer procurement",
    date: "October 02, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1759396614803x786086825346108500/adrian-infernus-BN6iQEVN0ZQ-unsplash.jpg",
    slug: "digital-revolution-fertilizer-procurement",
  },
  {
    id: 4,
    category: "Market Trends in Agriculture",
    title: "The Revolution of Potassium Nitrate Nutrition in Agriculture",
    description: "A comprehensive analysis of potassium nitrate's role in modern agriculture",
    date: "September 30, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1759230101009x131613345092009840/jason-mitrione-eCn4Onh1QTo-unsplash.webp",
    slug: "potassium-nitrate-nutrition-agriculture",
  },
  {
    id: 5,
    category: "Market Trends in Agriculture",
    title: "Revolutionizing Farming: Low Carbon Fertilizer Supply",
    description: "Low Carbon Fertilizer Supply and its impact on sustainable farming",
    date: "September 17, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1755168243695x702038938376629600/jason-mitrione-eCn4Onh1QTo-unsplash.webp",
    slug: "low-carbon-fertilizer-supply",
  },
  {
    id: 6,
    category: "Market Trends in Agriculture",
    title: "Fertilizer Raw Material Trading In 2025",
    description: "Fertilizer Raw Material Trading In 2025: Trends and opportunities",
    date: "September 15, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1751451917041x328969571073645300/jean-wimmerlin-dMJFea0vumY-unsplash.webp",
    slug: "fertilizer-raw-material-trading-2025",
  },
  {
    id: 7,
    category: "Market Trends in Agriculture",
    title: "Blue and Green Ammonia: Decarbonizing Fertilizer Production",
    description: "Blue and green ammonia are reshaping fertilizer production, offering low-carbon and carbon-free...",
    date: "August 20, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1757960805052x560606521694717800/dan-meyers-IQVFVH0ajag-unsplash.webp",
    slug: "blue-green-ammonia-decarbonizing",
  },
  {
    id: 8,
    category: "Market Trends in Agriculture",
    title: "Green Ammonia: Transforming Fertilizer Production and Global Trade",
    description: "Green ammonia is revolutionizing the fertilizer industry with low-carbon, renewable-powered production...",
    date: "August 14, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1751460345299x955755870472298600/ricardo-gomez-angel-96TrUSmCfB4-unsplash.webp",
    slug: "green-ammonia-transforming",
  },
  {
    id: 9,
    category: "Market Trends in Agriculture",
    title: "Fertilizer Prices in 2025: Market Drivers and Strategies",
    description: "Fertilizer prices in 2025 are shaped by geopolitical tensions, rising raw material costs, and volatile...",
    date: "August 14, 2025",
    imageUrl: "/blog-prices-2025.jpg",
    slug: "fertilizer-prices-2025-drivers",
  },
  {
    id: 10,
    category: "Market Insights for Fertilizer Buyers & Sellers",
    title: "Fertilizer Prices in 2025: Current Trends, Drivers & Strategies",
    description: "Explore the latest fertilizer price trends—covering urea, DAP, potash, UAN—and discover what's driving...",
    date: "July 02, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1748871471965x952587709785150100/loren-king-787JVojfjq0-unsplash.webp",
    slug: "fertilizer-price-trends-2025",
  },
  {
    id: 11,
    category: "Market Insights for Fertilizer Buyers & Sellers",
    title: "Best Fertilizer for Cedar Hedge: A Complete Buyer's Guide",
    description: "Discover the ideal fertilizers for cedar hedges—from bone meal for planting to slow-release NPK...",
    date: "July 02, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1746521736440x329943199311336450/marios-gkortsilas-hGzbN1vy_CA-unsplash.webp",
    slug: "best-fertilizer-cedar-hedge",
  },
  {
    id: 12,
    category: "Market Insights for Fertilizer Buyers & Sellers",
    title: "Bio-Based and Nano-Enabled Fertilizers: Shaping the Future",
    description: "Discover how bio-based and nano-enabled fertilizers are transforming the fertilizer trade, offering...",
    date: "June 02, 2025",
    imageUrl: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=512,h=320,f=auto,dpr=1.5,fit=cover,q=75/f1751460345299x955755870472298600/ricardo-gomez-angel-96TrUSmCfB4-unsplash.webp",
    slug: "bio-based-nano-enabled-fertilizers",
  },
];

// ============================================================================
// PAGE 3: CONTACT FORM SECTION
// ============================================================================
const contactData = {
  heading: "Contact us",
  subheading: "Chat to our friendly team",
  paragraph: "If you have questions or need assistance with our B2B marketplace, our team is here to help. Reach out to us anytime for prompt and professional support.",
  contactMethods: [
    { icon: FaEnvelope, title: "Email", detail: "contact@fertib2b.invalid", link: "mailto:contact@fertib2b.invalid" },
    { icon: FaComments, title: "Live chat", detail: "Our friendly team is here to help", link: "#" },
    { icon: FaMapMarkerAlt, title: "Office", detail: "Tataki 47, Glifada 166 75, Greece", link: "#" },
    { icon: FaPhone, title: "Phone", detail: "Mon-Fri from 8am to 5pm", link: "tel:12345678" },
  ],
};

export default function BlogPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email) {
      setFormStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    console.log("Blog contact form submitted:", formData);
    setFormStatus({ type: "success", message: "Thank you for reaching out! We'll get back to you soon." });
    setFormData({ firstName: "", lastName: "", email: "", message: "" });

    setTimeout(() => setFormStatus({ type: null, message: "" }), 5000);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* ===== PAGE 1: HERO SECTION WITH BACKGROUND IMAGE ===== */}
      <section
        className="relative py-20 md:py-28 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${page1Data.backgroundImageUrl})` }}
      >
        <div className="absolute inset-0 "></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            {page1Data.heading}
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto">
            {page1Data.subheading}
          </p>
        </div>
      </section>

      {/* ===== PAGE 2: BLOG POSTS GRID ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              Explore Articles on Fertilizers, Trade & Sustainability
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPostsData.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <FaFolderOpen className="text-xs" style={{ color: ACCENT_COLOR }} />
                    <span className="text-xs font-medium uppercase tracking-wide" style={{ color: ACCENT_COLOR }}>
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 leading-tight hover:underline cursor-pointer" style={{ color: PRIMARY_COLOR }}>
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <FaCalendarAlt />
                      <span>Published in {post.date}</span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-medium hover:underline flex items-center gap-1"
                      style={{ color: ACCENT_COLOR }}
                    >
                      View post <FaChevronRight className="text-xs" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PAGE 3: CONTACT FORM SECTION ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: PRIMARY_COLOR }}>
              {contactData.heading}
            </h2>
            <p className="text-xl text-gray-600 mb-2">{contactData.subheading}</p>
            <p className="text-gray-500 max-w-2xl mx-auto">{contactData.paragraph}</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Methods */}
            <div className="lg:w-1/3">
              <div className="space-y-4">
                {contactData.contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <a
                      key={index}
                      href={method.link}
                      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:shadow-md transition group"
                    >
                      <div className="w-12 h-12 rounded-full flex items-center justify-center transition group-hover:scale-110" style={{ backgroundColor: PRIMARY_COLOR + "15" }}>
                        <Icon style={{ color: PRIMARY_COLOR }} size={20} />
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

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="First Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C] bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Last Name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C] bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C] bg-white"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Leave us a message..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16251C] bg-white resize-none"
                  />
                </div>

                {formStatus.type && (
                  <div className={`mb-4 p-3 rounded-lg ${formStatus.type === "success"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                    }`}>
                    {formStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: PRIMARY_COLOR }}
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