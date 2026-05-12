import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const footerLinks = {
    Product: [
      { name: "Why FertiB2B?", href: "/why-us" },
      { name: "For Fertilizer Producers", href: "/for-producers" },
      { name: "For Input Suppliers", href: "/for-suppliers" },
      { name: "Procurement & Trading", href: "/procurement-trading" },
      { name: "How it works", href: "/how-it-works" },
      { name: "Sustainability", href: "/sustainability" },
    ],
    Platform: [
      { name: "Network", href: "/network" },
      { name: "Financing", href: "/financing" },
      { name: "Logistics", href: "/logistics" },
      { name: "Get Instant Quote", href: "/quote" },
    ],
    Resources: [
      { name: "Directory", href: "/directory" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
      { name: "Agronomist Partners", href: "/agronomist-partners" },
    ],
    Legal: [
      { name: "Terms", href: "/terms" },
      { name: "Privacy", href: "/privacy" },
      { name: "Cookies", href: "/cookies" },
    ],
  };

  return (
    <footer className="bg-[#14251C] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#14251C] font-bold text-2xl">
                F
              </div>
              <span className="text-2xl font-bold tracking-tight">FertiB2B</span>
            </Link>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
              We connect verified producers, suppliers, and recyclers to streamline fertilizer trade, finance, and sustainability.
            </p>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-6">
                {title}
              </h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} FertiB2B. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="https://linkedin.com" className="text-gray-400 hover:text-white transition-colors">
              <FaLinkedin size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
