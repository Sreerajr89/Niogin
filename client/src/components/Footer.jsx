import React from "react";
import { Link } from "react-router-dom";
import {
  FooterDiagonalWave,
  FacebookSquareIcon,
  XTwitterIcon,
  LinkedInSquareIcon,
  InstagramSquareIcon,
  YouTubeSquareIcon,
} from "./NiyoginGraphics";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0c1432] text-white pt-20 pb-12 overflow-hidden z-20">
      {/* Cyan Vector lines wave sweeping diagonally from bottom-left to top-right */}
      <FooterDiagonalWave className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-14">
        {/* Main Columns: 2 Columns on Mobile, 3 Columns on Desktop (Matching Screenshot 2) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10 md:gap-16 mb-8 md:mb-16">
          {/* Column 1 on Desktop (hidden on mobile, rendered below on mobile for exact screenshot match) */}
          <div className="hidden md:block space-y-4">
            <h4 className="text-[16px] font-bold tracking-wider text-white uppercase">
              NIYOGIN FINTECH LIMITED
            </h4>
            <div className="text-[14px] text-white/90 leading-[1.8] font-normal space-y-1">
              <p>Neelkanth Corporate IT Park,</p>
              <p>311/312, 3rd Floor, Kirol Road,</p>
              <p>Vidyavihar (w), Mumbai - 400086</p>
            </div>
            <p className="text-[14px] font-bold text-white tracking-wide pt-2">
              TOLL FREE NO. 1800-266-0266
            </p>
          </div>

          {/* Left Column on Mobile / Column 2 on Desktop: OUR COMPANY */}
          <div>
            <h4 className="text-xs sm:text-sm md:text-[16px] font-bold tracking-wider text-white uppercase mb-3 sm:mb-4">
              OUR COMPANY
            </h4>
            <ul className="space-y-1 sm:space-y-2 text-[11.5px] sm:text-xs md:text-[14px] text-white/90 leading-relaxed">
              <li>
                <a href="#about" className="hover:text-[#38b6ff] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#38b6ff] transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-[#38b6ff] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#38b6ff] transition-colors">
                  Digital Lending Partnership
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-[#38b6ff] transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#smart-odr" className="hover:text-[#38b6ff] transition-colors">
                  SMART ODR Portal
                </a>
              </li>
              <li>
                <a href="#grievance" className="hover:text-[#38b6ff] transition-colors">
                  Grievance Redressal
                </a>
              </li>
              <li>
                <a href="#complaint" className="hover:text-[#38b6ff] transition-colors leading-tight block">
                  <span className="block sm:inline">How to file Customer</span>{" "}
                  <span className="block sm:inline">Compliant?</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column on Mobile / Column 3 on Desktop: Subsidiaries & Quick Corporate Links */}
          <div>
            <ul className="space-y-1.5 sm:space-y-2 md:space-y-3 text-[11.5px] sm:text-xs md:text-[15px] font-bold text-white uppercase tracking-wider leading-relaxed">
              <li>
                <a href="#subsidiaries" className="hover:text-[#38b6ff] transition-colors block">
                  iSERVEU
                </a>
              </li>
              <li>
                <a href="#subsidiaries" className="hover:text-[#38b6ff] transition-colors block">
                  MONEYFRONT
                </a>
              </li>
              <li>
                <a href="#subsidiaries" className="hover:text-[#38b6ff] transition-colors block">
                  NIYOGIN AI
                </a>
              </li>
              <li>
                <a href="#newsroom" className="hover:text-[#38b6ff] transition-colors block">
                  NEWSROOM
                </a>
              </li>
              <li>
                <a href="#investors" className="hover:text-[#38b6ff] transition-colors block">
                  INVESTORS
                </a>
              </li>
              <li>
                <a href="#blogs" className="hover:text-[#38b6ff] transition-colors block">
                  BLOGS
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#38b6ff] transition-colors block">
                  CONTACT US
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile-Only Centered Company Address & Toll Free (Matching Screenshot 2) */}
        <div className="block md:hidden text-center space-y-1.5 my-8 pt-4">
          <h4 className="text-[13px] font-bold tracking-wider text-white uppercase">
            NIYOGIN FINTECH LIMITED
          </h4>
          <div className="text-[11.5px] text-slate-300 leading-normal space-y-0.5">
            <p>Neelkanth Corporate IT Park,</p>
            <p>311/312, 3rd Floor, Kirol Road,</p>
            <p>Vidyavihar (w), Mumbai - 400086</p>
          </div>
          <p className="text-[12px] font-bold text-white tracking-wide pt-1">
            TOLL FREE NO. 1800-266-0266
          </p>
        </div>

        {/* Bottom Bar: Copyright & Follow us on (Stacked & Centered on Mobile, Row on Desktop) */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-white">
          <p className="font-bold md:font-normal text-sm sm:text-base md:text-[14px] text-white">
            Copyright © 2026 Niyogin Fintech Limited
          </p>

          <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <span className="text-white font-medium mr-1">
              Follow us on:
            </span>
            <div className="flex items-center gap-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookSquareIcon />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <XTwitterIcon />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInSquareIcon />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramSquareIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <YouTubeSquareIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
