import React, { useState } from "react";
import { industriesData } from "../data/mockData";
import { IndustryCard } from "../types";
import { Briefcase, Settings, Activity, Cpu, Home, Heart, Shield, HelpCircle, ArrowUpRight, Scale } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function IndustriesView() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Briefcase": return <Briefcase className="w-5 h-5" />;
      case "Settings": return <Settings className="w-5 h-5" />;
      case "Activity": return <Activity className="w-5 h-5" />;
      case "Cpu": return <Cpu className="w-5 h-5" />;
      case "Home": return <Home className="w-5 h-5" />;
      case "Heart": return <Heart className="w-5 h-5" />;
      default: return <Scale className="w-5 h-5" />;
    }
  };

  return (
    <div id="industries-services-view" className="bg-slate-50 pb-12">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-20 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate specialized industry competence banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Sector Competence
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Tailored Compliance Audits for <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Specialized Industries</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            Standard general rules don't address specialized requirements. We deploy focused audit programs built to address sector-specific tax treatments, environmental controls, and reporting guidelines.
          </p>
        </div>
      </div>

      {/* Industries Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {industriesData.map((ind) => (
          <div 
            key={ind.id}
            className={`bg-white rounded-lg p-6 border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md
              ${selectedIndustry === ind.id 
                ? "border-[#D4A017] ring-1 ring-[#D4A017]/20" 
                : "border-slate-200"}`}
          >
            <div className="space-y-4">
              
              {/* Card Meta Header */}
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded bg-[#0B1F3A]/5 text-[#D4A017] flex items-center justify-center border border-[#0B1F3A]/10">
                  {getIcon(ind.icon)}
                </div>
                <span className="text-[10px] font-mono uppercase text-slate-400">
                  Sector ID: #{ind.id.substring(0, 3).toUpperCase()}
                </span>
              </div>

              {/* Identity & Core description */}
              <div className="space-y-1.5">
                <h3 className="text-base font-serif font-bold text-[#0B1F3A]">{ind.name}</h3>
                <p className="text-xs text-slate-500 leading-normal font-sans">{ind.shortDesc}</p>
              </div>

              {/* Regulatory Brief snippet */}
              <div className="bg-slate-50/80 p-3 rounded border border-slate-100/50 text-xs">
                <p className="text-slate-400 font-bold uppercase tracking-wider text-[9px] mb-1 font-mono">Compliance Framework</p>
                <p className="text-slate-600 leading-relaxed font-sans">{ind.complianceBrief}</p>
              </div>

            </div>

            {/* Expander Trigger */}
            <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
              <button
                onClick={() => setSelectedIndustry(selectedIndustry === ind.id ? null : ind.id)}
                className="text-xs font-semibold text-[#0B1F3A] hover:text-[#D4A017] uppercase tracking-wider transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{selectedIndustry === ind.id ? "Minimize Blueprint" : "View Compliance Blueprint"}</span>
                <ArrowUpRight className={`w-3.5 h-3.5 transition-transform duration-300 ${selectedIndustry === ind.id ? "rotate-45" : ""}`} />
              </button>
            </div>

            {/* Expanded Detailed view inside Card */}
            <AnimatePresence>
              {selectedIndustry === ind.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mt-4 pt-4 border-t border-dashed border-slate-200"
                >
                  <div className="space-y-4 text-xs">
                    <div>
                      <h4 className="text-[10px] font-bold text-red-500 uppercase tracking-wider font-mono mb-2">Critical System Challenges</h4>
                      <ul className="space-y-1.5 text-slate-600">
                        {ind.challenges.map((ch, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-red-400 font-bold shrink-0">&middot;</span>
                            <span className="leading-normal">{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-[#0B1F3A] text-[#F3F4F6] p-3.5 rounded">
                      <h4 className="text-[10px] font-bold text-[#D4A017] uppercase tracking-wider font-mono mb-1.5">Apex Advisory Resolution</h4>
                      <p className="text-[11px] leading-relaxed text-slate-300">
                        We configure automated ledger checking software, coordinate transfer pricing records, and conduct objective SOC checks to keep your procedures completely secure.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        ))}
      </div>

      {/* Advisory Bottom Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0B1F3A] to-[#122A47] text-white rounded-lg p-8 md:p-12 relative overflow-hidden shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-gradient from-amber-500/10 to-transparent pointer-events-none" />
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold font-serif">Unsure of your specific regulatory jurisdiction requirements?</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Our statutory compliance partners operate across the globe. We can design and implement custom audit blueprints to secure local licences in non-standard jurisdictions.
            </p>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById("nav-advisor-btn");
              if (el) (el as HTMLElement).click();
            }}
            className="px-6 py-3 bg-[#D4A017] hover:bg-white text-[#0B1F3A] hover:text-[#0B1F3A] font-bold text-xs uppercase tracking-wider rounded transition-colors whitespace-nowrap shrink-0 border border-[#D4A017]"
          >
            Consult Sectors Advisor
          </button>
        </div>
      </div>

    </div>
  );
}
