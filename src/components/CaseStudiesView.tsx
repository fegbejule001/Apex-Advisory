import React, { useState } from "react";
import { caseStudiesData } from "../data/mockData";
import { CaseStudy } from "../types";
import { TrendingUp, FileCheck, Layers, ChevronRight, BarChart2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CaseStudiesView() {
  const [filter, setFilter] = useState<string>("All");
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(caseStudiesData[0]);

  const categories = ["All", "Risk & Compliance", "Tax Advisory", "Forensic Services"];

  const filteredCases = filter === "All" 
    ? caseStudiesData 
    : caseStudiesData.filter(cs => cs.serviceCategory === filter);

  return (
    <div id="case-studies-collection-view" className="bg-slate-50 pb-12">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-20 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate financial charts and graphs statistics banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Measurable Results
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Proven Client Outcomes &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Success Metrics</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            Explore complete operational logs of how we diagnose gaps, streamline accounting workflows, isolate white-collar issues, and protect enterprise balance sheets.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-[11px] font-bold uppercase transition-all tracking-wide border cursor-pointer
                ${filter === cat 
                  ? "bg-[#0B1F3A] text-[#D4A017] border-[#0B1F3A] shadow-sm" 
                  : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Split Layout: List left, Detailed Narrative Active Study Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        
        {/* Left Side: Short Lists cards */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Available Case Files</h3>
          {filteredCases.map((study) => (
            <div
              key={study.id}
              onClick={() => setActiveCase(study)}
              className={`bg-white rounded-lg p-5 border cursor-pointer transition-all duration-250 flex flex-col justify-between hover:shadow shadow-sm
                ${activeCase?.id === study.id 
                  ? "border-[#D4A017] ring-1 ring-[#D4A017]/25 bg-gradient-to-r from-amber-500/5 to-transparent" 
                  : "border-slate-200 hover:border-slate-300"}`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold text-[#D4A017] bg-[#0B1F3A] px-2.5 py-0.5 rounded uppercase">
                    {study.serviceCategory}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">{study.industry}</span>
                </div>
                <h4 className="text-sm font-bold text-[#0B1F3A] leading-snug font-sans group-hover:text-[#D4A017]">
                  {study.title}
                </h4>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Client: {study.clientType}</span>
                <ChevronRight className={`w-4 h-4 transition-transform ${activeCase?.id === study.id ? "translate-x-1 text-[#D4A017]" : ""}`} />
              </div>
            </div>
          ))}

          {filteredCases.length === 0 && (
            <p className="text-xs text-slate-400 italic">No case studies matching this category are currently publishable due to confidentiality NDA limits.</p>
          )}
        </div>

        {/* Right Side: Large detailed Study breakdown */}
        <div className="lg:col-span-8 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {activeCase ? (
              <motion.div
                key={activeCase.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Meta Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#D4A017] font-bold">Comprehensive Case Log</span>
                    <h2 className="text-lg sm:text-xl font-serif font-black text-[#0B1F3A] mt-1">{activeCase.title}</h2>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Focus Sector: {activeCase.industry} &bull; Classification: {activeCase.clientType}</p>
                  </div>
                  
                  {/* Category Pill */}
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded text-xs font-mono font-bold w-max shrink-0 h-max uppercase tracking-wider">
                    {activeCase.serviceCategory}
                  </span>
                </div>

                {/* Key Metrics Banner */}
                <div className="bg-[#0B1F3A] text-white p-6 rounded-md grid grid-cols-1 sm:grid-cols-3 gap-6 shadow-inner">
                  {activeCase.metrics.map((m, idx) => (
                    <div key={idx} className="text-center sm:text-left border-b sm:border-b-0 sm:border-r border-slate-700/50 last:border-0 pb-4 sm:pb-0 sm:pr-4">
                      <span className="text-xl sm:text-2xl font-bold font-serif text-[#D4A017] block leading-none mb-1">
                        {m.value}
                      </span>
                      <span className="text-[10px] font-mono text-slate-300 uppercase tracking-wider leading-relaxed block">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Challenge, Approach, solution & Result */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-xs">
                  
                  <div className="space-y-3 bg-red-50/20 p-4 rounded border border-red-500/5">
                    <h4 className="text-[10px] font-bold text-red-700 uppercase tracking-widest font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Client Challenges
                    </h4>
                    <p className="text-slate-600 leading-relaxed font-sans">{activeCase.challenge}</p>
                  </div>

                  <div className="space-y-3 bg-amber-50/20 p-4 rounded border border-[#D4A017]/10">
                    <h4 className="text-[10px] font-bold text-amber-700 uppercase tracking-widest font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" /> Diagnostic Approach
                    </h4>
                    <p className="text-slate-600 leading-relaxed font-sans">{activeCase.approach}</p>
                  </div>

                  <div className="space-y-3 bg-emerald-50/20 p-4 rounded border border-emerald-500/5">
                    <h4 className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Implemented Solution
                    </h4>
                    <p className="text-slate-600 leading-relaxed font-sans">{activeCase.solution}</p>
                  </div>

                  <div className="space-y-3 bg-blue-50/20 p-4 rounded border border-blue-500/5">
                    <h4 className="text-[10px] font-bold text-blue-700 uppercase tracking-widest font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Measurable Outcome
                    </h4>
                    <p className="text-slate-600 leading-relaxed font-sans">{activeCase.result}</p>
                  </div>

                </div>

              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-20 italic text-slate-400">
                <BarChart2 className="w-8 h-8 text-slate-300 mb-2 animate-bounce" />
                Select a case file on the left panel to read the full case details.
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
