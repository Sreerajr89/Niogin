import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X, ExternalLink, ArrowRight } from "lucide-react";
import { motion, useInView, AnimatePresence } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FlowingLinesWave,
  FlowingLinesWaveAcross,
  TargetBullseye,
  RupeeWatermark,
  EmbeddedLendingGraphic,
  DistributionGraphic,
  IServeUIcon,
  MoneyfrontIcon,
  NiyoginAIIcon,
  LTFinanceLogo,
  EflLogo,
  KhatabookLogo,
  MeeshoLogo,
  NiraLogo,
  ProfectusCapitalLogo,
  LendingkartLogo,
  EconomicTimesLogo,
  SmeTimesLogo,
  TheHinduLogo,
  NiyoginFeedGraphic,
  HeroLaptopBackground,
  HeroMobileBackground,
  StatsDiagonalWave,
} from "../components/NiyoginGraphics";

// --- Smooth Animated Counter Component ---
function AnimatedCounter({ end, duration = 1.6, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      // Smooth cubic-out easing
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Home() {
  // Modal state for "Read More" cards
  const [activeModal, setActiveModal] = useState(null);

  // Partner carousel index for interactivity
  const [partnerIndex, setPartnerIndex] = useState(0);
  const [isHoveredPartners, setIsHoveredPartners] = useState(false);

  // Feed carousel state
  const [feedIndex, setFeedIndex] = useState(0);

  const partnersList = [
    { id: "ltfinance", component: <LTFinanceLogo /> },
    { id: "efl", component: <EflLogo /> },
    { id: "khatabook", component: <KhatabookLogo /> },
    { id: "meesho", component: <MeeshoLogo /> },
    { id: "nira", component: <NiraLogo /> },
    { id: "profectus", component: <ProfectusCapitalLogo /> },
    { id: "lendingkart", component: <LendingkartLogo /> },
  ];

  const handlePrevPartner = () => {
    setPartnerIndex((prev) => (prev === 0 ? partnersList.length - 1 : prev - 1));
  };

  const handleNextPartner = () => {
    setPartnerIndex((prev) => (prev === partnersList.length - 1 ? 0 : prev + 1));
  };

  // Autoplay for Partners Carousel (pauses on hover)
  useEffect(() => {
    if (isHoveredPartners) return;
    const timer = setInterval(() => {
      handleNextPartner();
    }, 3500);
    return () => clearInterval(timer);
  }, [isHoveredPartners, partnersList.length]);

  const handlePrevFeed = () => {
    setFeedIndex((prev) => (prev === 0 ? feedPosts.length - 1 : prev - 1));
  };

  const handleNextFeed = () => {
    setFeedIndex((prev) => (prev === feedPosts.length - 1 ? 0 : prev + 1));
  };

  const feedPosts = [
    {
      id: "msmeTips",
      title: "Tips for MSMEs Seeking Business Loans",
      description:
        "Micro, small, and medium-sized enterprises are the foundation of the Indian economy and play a major role in driving inclusive economic growth across the nation.",
      modalKey: "msmeTips",
    },
    {
      id: "solarFinancing",
      title: "The Rise of Fintech in Solar Financing",
      description:
        "India, blessed with abundant sunshine, has emerged as a global leader in solar power deployment. Fintech solutions are bridging high upfront costs with tailored green loans and automated equipment evaluation.",
      modalKey: "solarFinancing",
    },
    {
      id: "regTech",
      title: "How is Technology Helping to Transform Regulatory Compliance in Finance?",
      description:
        "The financial industry, long entangled in intricate regulations and manual processes, is undergoing a profound digital transformation. Advanced RegTech automation empowers NBFCs to ensure seamless KYC and AML compliance.",
      modalKey: "regTech",
    },
    {
      id: "digitalLendingTrends",
      title: "Digital Lending Trends to Watch in 2025",
      description:
        "Digital lending is revolutionizing traditional banking, empowering both consumers and lenders. Through Account Aggregators, OCEN, and generative AI models, MSMEs access capital with sub-second loan decisioning.",
      modalKey: "digitalLendingTrends",
    },
  ];

  const modalDetails = {
    embeddedLending: {
      title: "Embedded Lending Solutions",
      subtitle: "Seamless financial integration for digital platforms and fintechs",
      content:
        "Niyogin's Embedded Lending architecture enables partners to offer credit products directly within their native digital experience. From Buy Now Pay Later (BNPL) to working capital financing and invoice discounting, our API-first platform ensures instant credit assessment, automated underwriting, and paperless disbursals.",
      bullets: [
        "Plug-and-play RESTful APIs for fast integration",
        "Configurable credit rules and risk scorecards",
        "Automated KYC, e-NACH, and digital agreement execution",
        "Real-time loan lifecycle monitoring and reporting",
      ],
    },
    distribution: {
      title: "Distribution Network",
      subtitle: "Unlocking reach across Tier 2, 3, and underserved India",
      content:
        "Through our extensive partner-led distribution model, Niyogin reaches thousands of MSMEs and entrepreneurs who are traditionally underserved by conventional banking institutions. We empower business correspondents, fintech aggregators, and digital portals to distribute credit, savings, and SaaS business tools effortlessly.",
      bullets: [
        "Network of over 6,000+ active distribution partners",
        "Deep geographical footprint spanning nationwide MSME clusters",
        "High-touch local support paired with low-touch digital processing",
        "Holistic product suite: working capital, equipment finance, and micro-loans",
      ],
    },
    iserveu: {
      title: "iServeU - Financial Inclusion Tech",
      subtitle: "Empowering rural and semi-urban banking infrastructure",
      content:
        "iServeU is a premier subsidiary of Niyogin delivering full-stack Financial Inclusion Network Operations (FINO) technology. Powering AePS, Micro-ATMs, Domestic Money Transfers (DMT), and digital payment gateways for retail merchant points across India.",
      bullets: [
        "Over 100,000+ touchpoints nationwide",
        "AePS, BBPS, UPI, and Micro-ATM banking stack",
        "Zero failure rate redundant switch architecture",
        "Certified bank-grade security and compliance",
      ],
    },
    moneyfront: {
      title: "Moneyfront - Digital Wealth Management",
      subtitle: "Automated wealth Advisory & direct mutual fund investments",
      content:
        "Moneyfront is an automated investment platform offering direct mutual funds, corporate fixed deposits, and structured investment solutions with zero commission conflict. Serving both retail clients and enterprise wealth partners.",
      bullets: [
        "Direct plan mutual funds with 0% commission deductions",
        "Automated portfolio rebalancing and risk-profiling tools",
        "Corporate treasury cash management solutions",
        "Robust web and mobile investing applications",
      ],
    },
    niyoginAI: {
      title: "Niyogin AI - Next-Gen Financial Intelligence",
      subtitle: "AI-driven underwriting, fraud detection, and predictive analytics",
      content:
        "Niyogin AI leverages advanced machine learning algorithms and alternative data models to assess creditworthiness in seconds. By analyzing cash flows, GST filings, and transaction footprints, Niyogin AI unlocks access to capital for new-to-credit MSMEs.",
      bullets: [
        "Cash-flow based credit score modeling for MSMEs",
        "Real-time fraud prevention & document tampering detection",
        "Automated bank statement & GST reconciliation engine",
        "Predictive borrower behavior analytics",
      ],
    },
    msmeTips: {
      title: "Tips for MSMEs Seeking Business Loans",
      subtitle: "Navigating digital credit evaluation and maximizing approval likelihood",
      content:
        "Micro, small, and medium-sized enterprises are the foundation of the Indian economy and play a major role in driving employment and industrial output across the nation. To secure favorable loan terms, business owners should maintain organized digital bank statements, timely GST returns, and establish transparent cash-flow documentation.",
      bullets: [
        "Maintain clean banking records with consistent turnover velocity",
        "File GST returns punctually to substantiate digital cash flows",
        "Opt for cash-flow based unsecured credit aligned with invoice cycles",
        "Leverage automated fintech underwriting for faster disbursals",
      ],
    },
    solarFinancing: {
      title: "The Rise of Fintech in Solar Financing",
      subtitle: "Accelerating India's clean energy transition through digital credit",
      content:
        "India, blessed with abundant sunshine, has emerged as a global leader in solar power deployment. However, high upfront costs for rooftop solar installations often deter MSMEs and households. Fintech solutions are bridging this gap with tailored green loans, automated equipment evaluation, and accelerated subsidy disbursements.",
      bullets: [
        "Zero-collateral rooftop solar financing for commercial units",
        "Digital generation verification and direct EPC contractor tie-ups",
        "Tailored EMI structures aligned with energy bill savings",
        "Accelerated processing using smart grid metrics",
      ],
    },
    regTech: {
      title: "How is Technology Helping to Transform Regulatory Compliance in Finance?",
      subtitle: "Streamlining NBFC compliance with RegTech automation and AI",
      content:
        "The financial industry, long entangled in intricate regulations and manual processes, is undergoing a profound digital transformation. Advanced RegTech automation empowers NBFCs to ensure seamless KYC compliance, AML screening, real-time RBI reporting, and data privacy safeguards without impeding user onboarding speed.",
      bullets: [
        "Real-time Automated AML and fraud blacklist checks",
        "Automated RBI reporting and prudential norm monitoring",
        "Secure DigiLocker and Video-KYC integration",
        "End-to-end audit trails and cryptographic data integrity",
      ],
    },
    digitalLendingTrends: {
      title: "Digital Lending Trends to Watch in 2025",
      subtitle: "The future of cash-flow lending, account aggregator, and AI underwriting",
      content:
        "Digital lending is revolutionizing traditional banking, empowering both consumers and lenders. With the nationwide rollout of the Account Aggregator framework, OCEN, and generative AI models, MSMEs without balance sheets can now access capital based on real-time cash flow and digital invoice velocity.",
      bullets: [
        "Account Aggregator adoption for instantaneous bank statement validation",
        "OCEN (Open Credit Enablement Network) standardizing MSME credit",
        "Hyper-personalized BNPL and merchant inventory financing",
        "Sub-second loan decisioning powered by predictive intelligence",
      ],
    },
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-[#38b6ff] selection:text-white">
      {/* 1. TOP NAVBAR (Includes Top Ticker & Main Nav matching Image 1) */}
      <Navbar />

      <main className="overflow-hidden">
        {/* ============================================================== */}
        {/* 2. HERO SECTION (100vh Full Viewport Matching Screenshots 1 & 2) */}
        {/* ============================================================== */}
        <section className="relative w-full bg-[#0a1435] overflow-hidden h-[100vh] min-h-[100vh] flex items-center">
          {/* Desktop Laptop Background with Cyan Wavy Ribbon Strip, Organic Contour Shade & Watermarks (Matching Image 1) */}
          <HeroLaptopBackground className="hidden md:block" />

          {/* Mobile Background with Horizontal Cyan Wave Strip, Centered Bullseye, Contour Shade & Watermarks (Matching Image 2) */}
          <HeroMobileBackground className="block md:hidden" />

          {/* ── DESKTOP HERO CONTENT (Left-aligned, matching Image 1) ── */}
          <div className="hidden md:flex relative z-10 max-w-7xl mx-auto px-8 sm:px-12 md:px-16 w-full h-full items-center">
            <div className="max-w-2xl">
              <motion.h1
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl md:text-[50px] lg:text-[58px] font-bold leading-[1.15] tracking-tight"
              >
                <motion.span
                  initial={{ opacity: 0, x: -80 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#38b6ff] mb-1 sm:mb-2 drop-shadow-sm font-semibold"
                >
                  Empowering Businesses.
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -80 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-white font-extrabold drop-shadow-md"
                >
                  Accelerating Success.
                </motion.span>
              </motion.h1>
            </div>
          </div>

          {/* ── MOBILE HERO CONTENT (Vertically centered between top bullseye and bottom strip, matching Image 2) ── */}
          <div className="flex md:hidden relative z-10 w-full px-7 flex-col justify-center h-full pt-16 pb-12">
            <motion.h1
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-[25px] sm:text-[29px] font-bold leading-[1.22] tracking-tight text-left"
            >
              <motion.span
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#38b6ff] mb-1 font-semibold drop-shadow-sm"
              >
                Empowering Businesses.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="block text-white font-extrabold drop-shadow-md"
              >
                Accelerating Success.
              </motion.span>
            </motion.h1>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. OVERVIEW & OFFERINGS SECTION (Matching Image 2)            */}
        {/* ============================================================== */}
        <section id="about" className="relative w-full bg-white pt-24 sm:pt-32 md:pt-40 lg:pt-44 pb-24 md:pb-32 overflow-hidden">
          {/* Flowing Cyan Guilloche Wave lines sweeping across background */}
          <FlowingLinesWave
            className="absolute -bottom-20 left-0 right-0 w-full h-[650px] z-0"
            opacity={0.85}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
            {/* Centered Descriptive Paragraphs with Scroll Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl mx-auto text-center px-2 sm:px-4"
            >
              <p className="text-[#20293a] text-[15px] sm:text-[17px] leading-[1.85] font-normal mb-8">
                As a listed NBFC, we're dedicated to empowering India's MSMEs and underserved population. We go beyond just providing financial products and services – we equip them with holistic solutions like credit, financial inclusion tools, investment opportunities, and even SaaS services. Our comprehensive array of financial and technological solutions consists of unsecured business loans designed to bolster working capital, fund small projects, facilitate business expansion, or procure inventory.
              </p>
              <p className="text-[#20293a] text-[15px] sm:text-[17px] leading-[1.85] font-normal">
                We empower India's MSMEs with a comprehensive suite of financial products through our partner-led distribution network. Our advanced lending platform offers seamless solutions like supply chain financing, Buy Now Pay Later options, and accrued wage access, fostering efficiency and growth.
              </p>
            </motion.div>

            {/* Two Product Cards: Embedded Lending & Distribution with Directional Staggered Entrance (Top left-to-right, Bottom right-to-left) */}
            <div id="solutions" className="mt-10 sm:mt-16 md:mt-24 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 overflow-hidden px-2">
              {/* Card 1: Embedded Lending (Top card animates from left to right) */}
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="w-[235px] sm:w-[280px] md:w-[340px] md:max-w-[360px] bg-[#141d3b] rounded-tl-[36px] sm:rounded-tl-[44px] rounded-tr-[14px] sm:rounded-tr-[16px] rounded-bl-[14px] sm:rounded-bl-[16px] rounded-br-[14px] sm:rounded-br-[16px] overflow-hidden shadow-[0_16px_36px_rgba(15,23,42,0.22)] hover:shadow-[0_26px_48px_rgba(15,23,42,0.32)] border-[1.5px] border-[#1a2238] transition-shadow duration-300"
              >
                {/* Dark Navy Top Container */}
                <div className="pt-4 sm:pt-7 pb-2 sm:pb-4 px-3 sm:px-6 text-center">
                  <h3 className="text-white text-base sm:text-xl md:text-[22px] font-bold tracking-tight mb-1 sm:mb-2">
                    Embedded Lending
                  </h3>
                  {/* Tablet Graphic */}
                  <div className="mt-1 transition-transform duration-300 hover:scale-[1.02]">
                    <EmbeddedLendingGraphic className="h-28 sm:h-36 md:h-44" />
                  </div>
                </div>

                {/* Vibrant Blue Bottom Button Strip */}
                <button
                  onClick={() => setActiveModal("embeddedLending")}
                  className="w-full bg-[#0074c8] hover:bg-[#0063ab] active:scale-[0.99] text-white font-semibold text-[13px] sm:text-[15px] py-2.5 sm:py-3.5 px-4 sm:px-6 text-center transition-all duration-200 block cursor-pointer"
                >
                  Read More
                </button>
              </motion.div>

              {/* Card 2: Distribution (Bottom card animates from right to left) */}
              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="w-[235px] sm:w-[280px] md:w-[340px] md:max-w-[360px] bg-[#141d3b] rounded-tl-[36px] sm:rounded-tl-[44px] rounded-tr-[14px] sm:rounded-tr-[16px] rounded-bl-[14px] sm:rounded-bl-[16px] rounded-br-[14px] sm:rounded-br-[16px] overflow-hidden shadow-[0_16px_36px_rgba(15,23,42,0.22)] hover:shadow-[0_26px_48px_rgba(15,23,42,0.32)] border-[1.5px] border-[#1a2238] transition-shadow duration-300"
              >
                {/* Dark Navy Top Container */}
                <div className="pt-4 sm:pt-7 pb-2 sm:pb-4 px-3 sm:px-6 text-center">
                  <h3 className="text-white text-base sm:text-xl md:text-[22px] font-bold tracking-tight mb-1 sm:mb-2">
                    Distribution
                  </h3>
                  {/* Mascot & Bar Chart Graphic */}
                  <div className="mt-1 transition-transform duration-300 hover:scale-[1.02]">
                    <DistributionGraphic className="h-28 sm:h-36 md:h-44" />
                  </div>
                </div>

                {/* Vibrant Blue Bottom Button Strip */}
                <button
                  onClick={() => setActiveModal("distribution")}
                  className="w-full bg-[#0074c8] hover:bg-[#0063ab] active:scale-[0.99] text-white font-semibold text-[13px] sm:text-[15px] py-2.5 sm:py-3.5 px-4 sm:px-6 text-center transition-all duration-200 block cursor-pointer"
                >
                  Read More
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. OUR SUBSIDIARIES SECTION (Matching Image 3 & Screenshot 3)   */}
        {/* ============================================================== */}
        <section id="subsidiaries" className="relative w-full bg-white pt-12 sm:pt-18 md:pt-24 pb-14 sm:pb-22 md:pb-28 overflow-hidden">
          {/* Continuation of flowing cyan wave lines across the lower area */}
          <FlowingLinesWaveAcross
            className="absolute bottom-0 left-0 right-0 w-full h-[500px] z-0"
            opacity={0.75}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
            {/* Section Heading with Fade-in */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0f172a] uppercase tracking-wider">
                OUR SUBSIDIARIES
              </h2>
            </motion.div>

            {/* Three Subsidiary Cards (Compact on mobile, animated from bottom to top) */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-7 md:gap-8">
              {/* Card 1: iServeU */}
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="w-[215px] sm:w-[250px] md:w-[280px] md:max-w-[300px] bg-white rounded-tl-[34px] sm:rounded-tl-[44px] rounded-tr-[14px] sm:rounded-tr-[16px] rounded-bl-[14px] sm:rounded-bl-[16px] rounded-br-[14px] sm:rounded-br-[16px] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_22px_40px_rgba(0,0,0,0.18)] border-[1.5px] border-[#1a2238] transition-shadow duration-300 flex flex-col"
              >
                <div className="pt-4 sm:pt-6 pb-2.5 sm:pb-4 px-3 sm:px-6 flex flex-col items-center justify-between min-h-[145px] sm:min-h-[190px]">
                  <h3 className="text-[15px] sm:text-lg md:text-[20px] font-bold text-[#141d3b] tracking-tight">
                    iServeU
                  </h3>
                  <div className="my-1 sm:my-2 transition-transform duration-300 hover:scale-105 scale-[0.78] sm:scale-100 origin-center">
                    <IServeUIcon size={100} />
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal("iserveu")}
                  className="w-full bg-[#161f38] hover:bg-[#0074c8] text-white font-medium text-xs sm:text-[14px] py-2 sm:py-2.5 text-center transition-colors cursor-pointer mt-auto"
                >
                  Read More
                </button>
              </motion.div>

              {/* Card 2: Moneyfront */}
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="w-[215px] sm:w-[250px] md:w-[280px] md:max-w-[300px] bg-white rounded-tl-[34px] sm:rounded-tl-[44px] rounded-tr-[14px] sm:rounded-tr-[16px] rounded-bl-[14px] sm:rounded-bl-[16px] rounded-br-[14px] sm:rounded-br-[16px] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_22px_40px_rgba(0,0,0,0.18)] border-[1.5px] border-[#1a2238] transition-shadow duration-300 flex flex-col"
              >
                <div className="pt-4 sm:pt-6 pb-2.5 sm:pb-4 px-3 sm:px-6 flex flex-col items-center justify-between min-h-[145px] sm:min-h-[190px]">
                  <h3 className="text-[15px] sm:text-lg md:text-[20px] font-bold text-[#141d3b] tracking-tight">
                    Moneyfront
                  </h3>
                  <div className="my-1 sm:my-2 transition-transform duration-300 hover:scale-105 scale-[0.78] sm:scale-100 origin-center">
                    <MoneyfrontIcon size={100} />
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal("moneyfront")}
                  className="w-full bg-[#161f38] hover:bg-[#0074c8] text-white font-medium text-xs sm:text-[14px] py-2 sm:py-2.5 text-center transition-colors cursor-pointer mt-auto"
                >
                  Read More
                </button>
              </motion.div>

              {/* Card 3: Niyogin AI */}
              <motion.div
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="w-[215px] sm:w-[250px] md:w-[280px] md:max-w-[300px] bg-white rounded-tl-[34px] sm:rounded-tl-[44px] rounded-tr-[14px] sm:rounded-tr-[16px] rounded-bl-[14px] sm:rounded-bl-[16px] rounded-br-[14px] sm:rounded-br-[16px] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_22px_40px_rgba(0,0,0,0.18)] border-[1.5px] border-[#1a2238] transition-shadow duration-300 flex flex-col"
              >
                <div className="pt-4 sm:pt-6 pb-2.5 sm:pb-4 px-3 sm:px-6 flex flex-col items-center justify-between min-h-[145px] sm:min-h-[190px]">
                  <h3 className="text-[15px] sm:text-lg md:text-[20px] font-bold text-[#141d3b] tracking-tight">
                    Niyogin AI
                  </h3>
                  <div className="my-1 sm:my-2 transition-transform duration-300 hover:scale-105 scale-[0.78] sm:scale-100 origin-center">
                    <NiyoginAIIcon size={100} />
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal("niyoginAI")}
                  className="w-full bg-[#161f38] hover:bg-[#0074c8] text-white font-medium text-xs sm:text-[14px] py-2 sm:py-2.5 text-center transition-colors cursor-pointer mt-auto"
                >
                  Read More
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. STATS & IMPACT SECTION (Matching Screenshot 1)              */}
        {/* ============================================================== */}
        <section className="relative w-full bg-white pt-10 sm:pt-16 pb-14 sm:pb-20 overflow-hidden">
          {/* Flowing cyan vector lines sweeping through the circles */}
          <StatsDiagonalWave
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            opacity={0.88}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">
            {/* Three Overlapping Circles: Appearing One by One with Staggered Delays */}
            <div className="relative w-full flex flex-col md:flex-row items-center justify-center -space-y-10 sm:-space-y-12 md:space-y-0 md:-space-x-6 lg:-space-x-10 py-4 sm:py-6 select-none">
              {/* Circle 1: Top on Mobile / Left on Desktop (8 Years) - Pops in 1st */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 35 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.04 }}
                className="w-44 h-44 sm:w-56 sm:h-56 md:w-56 md:h-56 lg:w-68 lg:h-68 xl:w-72 xl:h-72 rounded-full bg-[#edf1f5] shadow-xs border border-slate-200/50 flex flex-col items-center justify-center text-center p-3 sm:p-6 relative z-10 shrink-0"
              >
                <span className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold text-[#0066cc] leading-none mb-1">
                  <AnimatedCounter end={8} />
                </span>
                <span className="text-xs sm:text-base font-normal text-[#1e293b] mt-0.5 sm:mt-1">
                  Years
                </span>
              </motion.div>

              {/* Circle 2: Center (1M+ MSMEs) - Overlaps Top/Bottom on Mobile, Left/Right on Desktop - Pops in 2nd */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 35 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.05 }}
                className="w-48 h-48 sm:w-60 sm:h-60 md:w-60 md:h-60 lg:w-72 lg:h-72 xl:w-76 xl:h-76 rounded-full bg-[#3e8ce0] shadow-xl shadow-[#3e8ce0]/25 flex flex-col items-center justify-center text-center p-3 sm:p-6 relative z-20 shrink-0"
              >
                <span className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-[58px] font-bold text-white leading-none mb-1">
                  <AnimatedCounter end={1} suffix="M+" />
                </span>
                <span className="text-xs sm:text-base font-medium text-white mt-0.5 sm:mt-1">
                  MSMEs
                </span>
              </motion.div>

              {/* Circle 3: Bottom on Mobile / Right on Desktop (6000+ Partners) - Pops in 3rd */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 35 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.04 }}
                className="w-44 h-44 sm:w-56 sm:h-56 md:w-56 md:h-56 lg:w-68 lg:h-68 xl:w-72 xl:h-72 rounded-full bg-[#edf1f5] shadow-xs border border-slate-200/50 flex flex-col items-center justify-center text-center p-3 sm:p-6 relative z-10 shrink-0"
              >
                <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold text-[#0066cc] leading-none mb-1">
                  <AnimatedCounter end={6000} suffix="+" />
                </span>
                <span className="text-xs sm:text-base font-normal text-[#1e293b] mt-0.5 sm:mt-1">
                  Partners
                </span>
              </motion.div>
            </div>

            {/* PARTNERS Heading */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mt-14 sm:mt-16"
            >
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0f172a] uppercase tracking-wider">
                PARTNERS
              </h2>
            </motion.div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 6. PARTNERS CAROUSEL & NIYOGIN IN NEWS (Image 5 with Motion)   */}
        {/* ============================================================== */}
        <section id="media" className="relative w-full bg-white pt-2 pb-24 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
            {/* Partners Carousel / Slider Row with Smooth Sliding */}
            <div
              onMouseEnter={() => setIsHoveredPartners(true)}
              onMouseLeave={() => setIsHoveredPartners(false)}
              className="flex items-center justify-between gap-4 md:gap-8 max-w-6xl mx-auto py-6"
            >
              {/* Left Arrow Button */}
              <button
                onClick={handlePrevPartner}
                aria-label="Previous Partner"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#4a5568] hover:bg-[#2d3748] active:scale-95 text-white flex items-center justify-center shrink-0 shadow transition-all cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Partners Logos Display - Responsive for Mobile & Desktop */}
              {/* Desktop View: All 5 logos with hover elevation */}
              <div className="hidden md:flex flex-1 items-center justify-around gap-6 sm:gap-10 md:gap-14 px-2">
                {partnersList.map((partner) => (
                  <motion.div
                    key={partner.id}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.2 }}
                    className="cursor-pointer"
                  >
                    {partner.component}
                  </motion.div>
                ))}
              </div>

              {/* Mobile View: Dynamic sliding view with 2 partners at a time */}
              <div className="flex md:hidden flex-1 items-center justify-around gap-4 px-2 overflow-hidden">
                {partnersList
                  .slice(partnerIndex, partnerIndex + 2)
                  .concat(
                    partnerIndex + 2 > partnersList.length
                      ? partnersList.slice(0, (partnerIndex + 2) % partnersList.length)
                      : []
                  )
                  .map((p) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="cursor-pointer shrink-0"
                    >
                      {p.component}
                    </motion.div>
                  ))}
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNextPartner}
                aria-label="Next Partner"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#4a5568] hover:bg-[#2d3748] active:scale-95 text-white flex items-center justify-center shrink-0 shadow transition-all cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* NIYOGIN IN NEWS Section */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-20 text-center"
            >
              <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#0f172a] uppercase tracking-wider mb-12">
                NIYOGIN IN NEWS
              </h2>

              {/* News Logos: Vertical on mobile (Image 4), Horizontal on Desktop */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-10 sm:gap-14 md:gap-24 max-w-5xl mx-auto">
                {/* 1. The Economic Times */}
                <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.2 }} className="cursor-pointer">
                  <EconomicTimesLogo />
                </motion.div>

                {/* 2. The SME Times */}
                <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.2 }} className="cursor-pointer">
                  <SmeTimesLogo />
                </motion.div>

                {/* 3. The Hindu */}
                <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.2 }} className="cursor-pointer">
                  <TheHinduLogo />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 7 & 8. NIYOGIN FEED SECTION (Matching Screenshot Image 1)      */}
        {/* ============================================================== */}
        <section id="blogs" className="relative w-full bg-[#dbeafe] overflow-hidden pt-10 sm:pt-14 md:pt-16 pb-0 md:pb-20 border-t border-sky-200/60">
          {/* ── DESKTOP FEED VIEW (md and up) ── */}
          <div className="hidden md:block relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
            {/* Upper Feed Banner: Authentic Niyogin Feed Graphic */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-sm mb-8"
            >
              <img
                src="/images/group-niyogin-logo-ecosystem.png"
                alt="Niyogin Feed Banner"
                className="w-full h-auto object-cover select-none pointer-events-none block"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = document.getElementById('svg-feed-fallback');
                  if (fallback) fallback.style.display = 'block';
                }}
              />
              <div id="svg-feed-fallback" style={{ display: 'none' }}>
                <NiyoginFeedGraphic />
              </div>
            </motion.div>

            {/* Lower Feed Cards Row with Chevron Navigation */}
            <div className="relative flex items-center justify-center gap-4 md:gap-6 mt-2 max-w-5xl mx-auto">
              {/* Left Navigation Chevron Button */}
              <button
                onClick={handlePrevFeed}
                aria-label="Previous Feed Post"
                className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#152042] hover:text-[#0074c8] shadow-sm flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 z-20"
              >
                <ChevronLeft size={28} strokeWidth={2.5} />
              </button>

              {/* Desktop View: All 3 Feed Cards Grid */}
              <div className="grid grid-cols-3 gap-6 lg:gap-8 w-full">
                {feedPosts.map((post, idx) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -8, transition: { duration: 0.25 } }}
                    className="bg-white rounded-tl-[44px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[16px] border-[1.5px] border-[#1a2238] shadow-[0_12px_28px_rgba(0,0,0,0.1)] hover:shadow-[0_22px_38px_rgba(0,0,0,0.16)] p-6 sm:p-7 flex flex-col justify-between min-h-[280px] transition-shadow duration-300"
                  >
                    <div>
                      <h3 className="text-[#0074c8] font-bold text-[17px] leading-snug mb-3">
                        {post.title}
                      </h3>
                      <p className="text-[#2d3748] text-[13.5px] leading-relaxed line-clamp-3">
                        {post.description}
                      </p>
                    </div>
                    <div className="flex justify-end pt-5">
                      <button
                        onClick={() => setActiveModal(post.modalKey)}
                        className="bg-[#152042] hover:bg-[#0074c8] active:scale-95 text-white font-medium text-[13px] px-5 py-2.5 rounded-md transition-colors cursor-pointer"
                      >
                        Read More
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right Navigation Chevron Button */}
              <button
                onClick={handleNextFeed}
                aria-label="Next Feed Post"
                className="w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#152042] hover:text-[#0074c8] shadow-sm flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0 z-20"
              >
                <ChevronRight size={28} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* ── MOBILE FEED VIEW: 100% 1:1 MATCH TO SCREENSHOT (Image 1) ── */}
          <div className="block md:hidden relative w-full overflow-hidden">
            {/* Upper Sky Blue Zone with Ecosystem Image */}
            <div className="relative w-full bg-[#cfe8fd] pt-0 pb-20 overflow-hidden">
              <img
                src="/images/group-niyogin-logo-ecosystem.png"
                alt="Niyogin Feed"
                className="w-full h-auto object-cover select-none pointer-events-none block"
              />
            </div>

            {/* Lower Dark Navy Zone flowing seamlessly into Footer */}
            <div className="w-full bg-[#0c1432] h-48" />

            {/* Centered Straddling Card Container */}
            <div className="absolute inset-x-0 bottom-8 flex items-center justify-between px-3 z-10">
              {/* Naked Left Chevron */}
              <button
                onClick={handlePrevFeed}
                aria-label="Previous Feed Post"
                className="p-1 text-[#152042] hover:text-[#0074c8] active:scale-90 transition-transform cursor-pointer shrink-0 z-20"
              >
                <ChevronLeft size={42} strokeWidth={3} />
              </button>

              {/* Straddling Active Card */}
              <motion.div
                key={feedPosts[feedIndex].id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="flex-1 max-w-[285px] bg-white rounded-tl-[52px] rounded-tr-[16px] rounded-bl-[16px] rounded-br-[16px] border-[1.5px] border-[#141d3b] shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-5 flex flex-col justify-between min-h-[285px] mx-1 z-10"
              >
                <div>
                  <h4 className="text-[#0066b2] font-bold text-[13.5px] leading-snug mb-3">
                    {feedPosts[feedIndex].title}
                  </h4>
                  <p className="text-[#2d3748] text-[11.5px] leading-relaxed line-clamp-4">
                    {feedPosts[feedIndex].description}
                  </p>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => setActiveModal(feedPosts[feedIndex].modalKey)}
                    className="bg-[#141d3b] hover:bg-[#0074c8] active:scale-95 text-white font-semibold text-[13.5px] px-7 py-2 rounded transition-colors cursor-pointer shadow-sm"
                  >
                    Read More
                  </button>
                </div>
              </motion.div>

              {/* Naked Right Chevron */}
              <button
                onClick={handleNextFeed}
                aria-label="Next Feed Post"
                className="p-1 text-[#152042] hover:text-[#0074c8] active:scale-90 transition-transform cursor-pointer shrink-0 z-20"
              >
                <ChevronRight size={42} strokeWidth={3} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER (Matching Image 3) */}
      <Footer />

      {/* Interactive Modal for "Read More" Cards with AnimatePresence */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl relative border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <h3 className="text-2xl font-bold text-[#141d3b] mb-1">
                {modalDetails[activeModal]?.title}
              </h3>
              <p className="text-sm font-semibold text-[#0074c8] mb-4">
                {modalDetails[activeModal]?.subtitle}
              </p>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {modalDetails[activeModal]?.content}
              </p>

              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Key Capabilities
              </h4>
              <ul className="space-y-2 mb-6">
                {modalDetails[activeModal]?.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0074c8] mt-1.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <a
                  href="/apply"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0074c8] text-white hover:bg-[#0063ab] transition-colors inline-flex items-center gap-2"
                >
                  <span>Partner With Us</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
