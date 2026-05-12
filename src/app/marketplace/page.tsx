"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Bookmark, Star, MoveRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    title: "Biofertilizers",
    listings: 202,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=313,f=auto,dpr=1.5,fit=contain/f1743688600309x973342660478156200/Biofertilizers.webp"
  },
  {
    title: "Soil Conditioners / Amendments",
    listings: 154,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=313,f=auto,dpr=1.5,fit=contain/f1743688609671x376482521230317100/Soil-Conditioners-Amendments.webp"
  },
  {
    title: "Fertilizer Additives",
    listings: 45,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=313,f=auto,dpr=1.5,fit=contain/f1743688619586x624756821882201500/Fertilizer%20Additives.webp"
  },
  {
    title: "Raw Materials For Fertilizers",
    listings: 89,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=313,f=auto,dpr=1.5,fit=contain/f1743688630230x733926723036411600/Raw%20Materials%20for%20Fertilizers.webp"
  }
];

const PRODUCTS = [
  {
    title: "UREA 46",
    supplier: "Ikorganic",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1741378019943x251875207408408960/Unknown.jpeg",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1775736806230x481224569003012160/bulk-urea.jpg"
  },
  {
    title: "Catalyst ADV™",
    supplier: "Agroporos",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1755858704186x752131452361114200/footer-logo.png",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1767795375097x139053071321427970/Large_JPG-FBN_FarmersFirst_Biologicals_2.5Gal_CatalystADV_Render_Gallery.webp"
  },
  {
    title: "Urea 46%",
    supplier: "VM ECOGROW",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1748256967778x199309672898101860/491808328_122103199736835267_118029889841552821_n.jpg",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1765649071360x165246805149213540/UREA.jpg"
  },
  {
    title: "Diammonium Phosphate (DAP)",
    supplier: "Anorel",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1755777642205x832363353973833100/images.png",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1765646629500x101644044997122100/DAP.jpg"
  },
  {
    title: "Maganit",
    supplier: "Anorel",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1755777642205x832363353973833100/images.png",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1759319633973x711620571559257600/maganit-magnesiumnitrate-magnesiumnitraat-foliarfeed-bladvoeding-1-3-65cde53c3e168.jpeg"
  },
  {
    title: "Potanit",
    supplier: "Anorel",
    supplierLogo: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=96,h=,f=auto,dpr=1.5,fit=contain,q=100/f1755777642205x832363353973833100/images.png",
    rating: null,
    image: "https://6f86424471b5466ce0656b74fc8005fc.cdn.bubble.io/cdn-cgi/image/w=384,h=221,f=auto,dpr=1.5,fit=contain/f1759319189683x521473881841798100/potanit-kaliumnitraat-potassium-nitrate-kno325kg-65cb431016dca.jpeg"
  }
];

export default function MarketplacePage() {
  const [activeToggle, setActiveToggle] = useState("Product Listings");

  return (
    <div className="bg-[#F9FAFB] min-h-screen">
      {/* Search Section */}
      <section className="bg-white border-b border-border py-12">
        <h1 className="text-[#1E3126]   text-8xl w-3/4 mb-24">Discover product listings at GetFertilizer</h1>
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center gap-8">
            <div className="relative w-full">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#6B7280]" size={24} />
              <input 
                type="text" 
                placeholder="Search for a Product / Categories" 
                className="w-full pl-16 pr-6 py-5 rounded-full border border-gray-200 focus:ring-2 focus:ring-[#253D2F] outline-none text-lg transition-all shadow-sm"
              />
            </div>

            <div className="bg-[#F3F4F6] p-1.5 rounded-full flex items-center gap-1">
              {["Product Listings", "Supply Requests"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveToggle(tab)}
                  className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                    activeToggle === tab 
                      ? "bg-[#253D2F] text-white shadow-md" 
                      : "text-[#4B5563] hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#111827] mb-2">Product Categories</h2>
            <p className="text-[#6B7280]">Explore popular categories</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="relative h-72 rounded-[2rem] overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={cat.image} 
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="glass-card p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-white font-bold mb-1">{cat.title}</h4>
                        <p className="text-white/80 text-xs">{cat.listings} Listings</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                        <ChevronRight size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* New Product Listings Section */}
      <section className="py-16 pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#111827] mb-2">New Product Listings</h2>
            <p className="text-[#6B7280]">Newest products from verified suppliers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((prod, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="bg-white rounded-[2.5rem] p-6 border border-gray-100 hover:border-[#253D2F]/20 hover:shadow-2xl transition-all duration-500 flex flex-col group"
              >
                <div className="relative mb-6">
                  <button className="absolute top-0 right-0 p-2 text-gray-400 hover:text-[#253D2F] transition-colors">
                    <Bookmark size={20} />
                  </button>
                  <div className="aspect-square relative overflow-hidden rounded-2xl bg-[#F9FAFB] flex items-center justify-center p-4">
                    <img 
                      src={prod.image} 
                      alt={prod.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="flex-grow space-y-4">
                  <h4 className="text-lg font-bold text-[#111827] leading-snug group-hover:text-[#253D2F] transition-colors">
                    {prod.title}
                  </h4>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full border border-gray-200 overflow-hidden bg-white flex items-center justify-center p-1">
                      <img src={prod.supplierLogo} alt={prod.supplier} className="max-w-full max-h-full object-contain" />
                    </div>
                    <span className="text-sm font-semibold text-[#374151]">{prod.supplier}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="text-[#FBBF24] fill-[#FBBF24]" size={16} />
                    <span className="text-xs font-bold text-[#6B7280]">No Reviews</span>
                  </div>
                </div>

                <div className="mt-8">
                  <button className="w-full bg-transparent border border-gray-200 py-3.5 rounded-xl text-[#253D2F] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#253D2F] hover:text-white hover:border-[#253D2F] transition-all duration-300">
                    View pricing & packaging
                    <MoveRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
