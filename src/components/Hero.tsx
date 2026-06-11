import React, { useState, useEffect } from "react";
import { ActiveTab } from "../types";
import { ChevronRight, ShieldCheck, Scale, Award, ArrowUpRight, TrendingUp, CheckCircle, Flame } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenConsultation: () => void;
}

export default function Hero({ setActiveTab, onOpenConsultation }: HeroProps) {
  const [activeStatIndex, setActiveStatIndex] = useState(0);

  const keyStats = [
    { value: "$4.8B+", label: "Statutory Capital Verified", desc: "Assuring capital assets safely across mid-market groups." },
    { value: "100%", label: "GDPR/AML Regulatory Clearances", desc: "Flawless security alignments in multi-stated operations." },
    { value: "22+", label: "Yrs Average Partner Corporate Experience", desc: "Staffed strictly by former Big Four audit directors." },
    { value: "+18%", label: "Average Corporate Operational Efficiency", desc: "Optimizing ledger procedures during assurance reviews." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStatIndex((prev) => (prev + 1) % keyStats.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleLinkClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const trustLogos = [
    "SME Alliance", "Charity Guild", "Ldn Finance Fund", "Logistics Group", "Global Pharma", "Tech Scaleup Assoc."
  ];

  return (
    <div id="homepage-hero-section" className="relative text-white overflow-hidden font-sans min-h-[850px] lg:min-h-[920px] flex flex-col justify-between">
      
      {/* Absolute background image under professional contrast screen scrim */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/hero_bg_finance_1781124089306.png" 
          className="w-full h-full object-cover object-center" 
          alt="Apex Advisory Executive Corporate Boardroom" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#0B1F3A]/75 sm:bg-[#071324]/65 bg-gradient-to-r from-[#030914]/90 via-[#051325]/80 to-[#091b32]/55" />
      </div>

      {/* Hero Body Content */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 relative z-10 flex-grow flex items-center">
        <div className="max-w-4xl space-y-6 text-left">
          
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-300/20 text-[#D4A017] text-[10px] font-mono font-bold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4A017] fill-current text-opacity-10" />
            <span>Independent Statutory Assurance Panel</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white tracking-tight leading-none">
            Financial Confidence <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] mt-2 font-medium italic font-serif">Through Expert Advisory</span>
          </h1>

          <p className="text-xs sm:text-base text-slate-300 leading-relaxed max-w-2xl font-light">
            Delivering independent audit, risk management, compliance, and business advisory solutions that empower organizations to grow with confidence. Certified FRC specialists managing SME and corporate audits.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 uppercase">
            <button
              id="hero-schedule-cta"
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#D4A017] to-[#B8860B] text-white hover:from-white hover:to-white hover:text-[#0B1F3A] transition-all rounded shadow-md text-xs font-bold tracking-wider hover:shadow-lg active:scale-98 border border-[#D4A017] cursor-pointer"
            >
              Schedule Consultation
            </button>
            
            <button
              id="hero-services-cta"
              onClick={() => handleLinkClick("services")}
              className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/25 border border-white/20 text-white hover:border-[#D4A017] transition-all rounded text-xs font-bold tracking-wider inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <span>Practice Areas</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </button>
          </div>

          {/* Micro Client logos */}
          <div className="pt-4 border-t border-white/10 max-w-2xl space-y-2">
            <p className="text-[9px] uppercase font-mono tracking-widest text-[#D4A017] font-bold block">
              Trusted by 350+ Capital Markets &amp; Organizations
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 opacity-80 font-serif text-[10px] font-bold text-slate-200">
              {trustLogos.map((logo, idx) => (
                <span key={idx} className="hover:text-[#D4A017] cursor-default transition-colors">
                  {logo}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Structured Why Choose Us Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full relative z-10">
        <div className="border-t border-white/10 pt-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-white tracking-tight">
              Operational Principles Driving Apex Advisory
            </h2>
            <p className="text-xs text-slate-300 mt-1 font-sans">
              Unlike generic accounting agents, we build structured risk continuity assessments into every auditing engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="space-y-3 bg-white p-6 rounded-md border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-indigo-50 rounded flex items-center justify-center text-indigo-600 border border-indigo-100">
                <ShieldCheck className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-sm font-bold text-[#0B1F3A]">Continuous Compliance Alignment</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Our active partners sit on global statutory panels, ensuring your accounts incorporate the latest regulatory standards immediately.
              </p>
            </div>

            <div className="space-y-3 bg-white p-6 rounded-md border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-amber-50 rounded flex items-center justify-center text-[#D4A017] border border-amber-100">
                <Scale className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-sm font-bold text-[#0B1F3A]">Analytical Accounting Toolsets</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                We implement automated change log checking code to isolate manual accounting errors before filings, speeding up your audit prep time.
              </p>
            </div>

            <div className="space-y-3 bg-white p-6 rounded-md border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-emerald-50 rounded flex items-center justify-center text-emerald-600 border border-emerald-100">
                <Award className="w-5 h-5 stroke-[2]" />
              </div>
              <h3 className="text-sm font-bold text-[#0B1F3A]">Licenced Chartered Officers</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Every task is supervised directly by a licenced FCA practitioner; zero outsourcing of core review files to untested agencies.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
