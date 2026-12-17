import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, X, LogIn } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("About us");

  const navLinks = [
    { name: "About us", href: "#about" },
    { name: "Solutions", href: "#solutions" },
    { name: "Investor Relations", href: "#investor-relations" },
    { name: "Media", href: "#media" },
    { name: "Blogs", href: "#blogs" },
  ];

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      {/* Top Ticker Bar: moving right to left in a continuous loop (Matching Image 2) */}
      <div className="w-full bg-white border-b border-slate-200 py-1.5 overflow-hidden whitespace-nowrap text-[12px] sm:text-[13px] font-medium text-slate-800 tracking-tight select-none relative">
        <div className="animate-ticker-single font-semibold">
          Niyogin Fintech Ltd : 47.13 INR Mkt Cap: 515.85 Cr
        </div>
      </div>

      {/* Main Navigation Bar (Navy Blue) */}
      <div className="w-full bg-[#0b1638] px-4 sm:px-6 md:px-12 py-3 flex items-center justify-between relative">
        {/* Left: Niyogin Logo */}
        <Link to="/" className="flex items-center group">
          <span className="text-3xl md:text-4xl font-extrabold text-white tracking-tight lowercase select-none">
            niyogin
          </span>
        </Link>

        {/* Center: Desktop Navigation Links with Signature Underline + Caret Indicator */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeItem === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveItem(link.name)}
                className="relative py-2 text-[15px] font-medium text-white hover:text-white transition-colors duration-200 group"
              >
                <span>{link.name}</span>

                {/* Signature Cyan Line with Downward Triangle */}
                <div
                  className={`absolute -bottom-1 left-0 right-0 flex flex-col items-center transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <div className="w-full h-[1.5px] bg-[#38b6ff]" />
                  <div
                    className="w-0 h-0 -mt-[1px] border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#38b6ff]"
                  />
                </div>
              </a>
            );
          })}

          {/* Search Icon with matching underline indicator */}
          <button
            onClick={() => setActiveItem("Search")}
            aria-label="Search"
            className="relative py-2 text-white hover:text-[#38b6ff] transition-colors group cursor-pointer"
          >
            <Search size={18} />
            <div
              className={`absolute -bottom-1 left-0 right-0 flex flex-col items-center transition-opacity duration-200 ${
                activeItem === "Search" ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              }`}
            >
              <div className="w-full h-[1.5px] bg-[#38b6ff]" />
              <div
                className="w-0 h-0 -mt-[1px] border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#38b6ff]"
              />
            </div>
          </button>
        </nav>

        {/* Right Actions: Mobile (Search + Hamburger) & Desktop (Login + Apply Now) */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Mobile Search Button (Matching Reference Screenshot 1) */}
          <button
            onClick={() => setActiveItem(activeItem === "Search" ? "" : "Search")}
            aria-label="Search"
            className="lg:hidden text-white hover:text-[#38b6ff] p-1.5 transition-colors cursor-pointer"
          >
            <Search size={22} strokeWidth={2.2} />
          </button>

          {/* Desktop CTA Actions: Login & Apply Now (Redirects: apply now -> /apply, login -> /login) */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/login"
              className="text-white hover:text-[#38b6ff] text-[14px] font-medium px-2.5 py-1.5 transition-colors flex items-center gap-1.5"
            >
              <LogIn size={15} className="text-[#38b6ff]" />
              <span>Login</span>
            </Link>
            <Link
              to="/apply"
              className="bg-[#0074c8] hover:bg-[#0063ab] active:scale-95 text-white font-semibold text-[13.5px] px-4 py-1.5 rounded-sm transition-all duration-200 shadow-sm inline-block"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile menu hamburger button (Exactly matching Reference Screenshot 2) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-1.5 focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} strokeWidth={2.2} /> : <Menu size={26} strokeWidth={2.2} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0b1638] border-t border-slate-700/50 px-6 py-6 flex flex-col gap-4 text-white">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveItem(link.name);
                setMobileMenuOpen(false);
              }}
              className="text-base font-medium py-2 border-b border-slate-800/80 hover:text-[#38b6ff]"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2.5">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 text-center border border-white/25 hover:border-[#38b6ff] text-white font-medium py-2.5 rounded-md transition-colors"
            >
              <LogIn size={16} className="text-[#38b6ff]" />
              <span>Login</span>
            </Link>
            <Link
              to="/apply"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full block text-center bg-[#0074c8] hover:bg-[#0063ab] text-white font-semibold py-2.5 rounded-md shadow transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
