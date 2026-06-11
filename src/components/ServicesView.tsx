import React, { useState } from "react";
import { servicesData } from "../data/mockData";
import { ServiceItem } from "../types";
import { Check, ShieldCheck, HeartCrack, ChevronRight, Activity, AlertTriangle, FileText, Settings, Key, UserCheck, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServicesViewProps {
  onPreFillContact: (prefilltext: string) => void;
}

export default function ServicesView({ onPreFillContact }: ServicesViewProps) {
  const [activeCategory, setActiveCategory] = useState<"Audit" | "Risk & Compliance" | "Tax Advisory" | "Business Advisory" | "Forensic">("Audit");
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Diagnostic Calculator States
  const [sector, setSector] = useState("Technology");
  const [revenue, setRevenue] = useState("Mid-Market ($10M - $50M)");
  const [procedures, setProcedures] = useState("Partially");
  const [controls, setControls] = useState("No");
  const [ledgers, setLedgers] = useState("Basic Spreadsheets");
  const [lastAudit, setLastAudit] = useState("1+ Year Ago");
  
  const [calculationResult, setCalculationResult] = useState<any | null>(null);
  const [calculating, setCalculating] = useState(false);

  const categories: ("Audit" | "Risk & Compliance" | "Tax Advisory" | "Business Advisory" | "Forensic")[] = [
    "Audit",
    "Risk & Compliance",
    "Tax Advisory",
    "Business Advisory",
    "Forensic"
  ];

  const filteredServices = servicesData.filter(s => s.category === activeCategory);

  const runDiagnostic = (e: React.FormEvent) => {
    e.preventDefault();
    setCalculating(true);
    setCalculationResult(null);

    setTimeout(() => {
      // Calculate a score
      let score = 100;
      const issues: string[] = [];
      const suggestions: string[] = [];

      if (procedures === "No") {
        score -= 20;
        issues.push("Lack of formal, written standard operating procedures.");
        suggestions.push("Establish documented workflow manuals across all departments.");
      } else if (procedures === "Partially") {
        score -= 10;
        issues.push("Outdated or unaligned operational procedures.");
        suggestions.push("Update current operating manuals to align with recent SEC/FRC rules.");
      }

      if (controls === "No") {
        score -= 25;
        issues.push("Absence of key internal controls over high-value capital transfers.");
        suggestions.push("Implement immediate 2-factor partner approval on transfers exceeding $10k.");
      } else if (controls === "Partially") {
        score -= 12;
        issues.push("Inconsistent application of internal financial audits.");
        suggestions.push("Initiate quarterly spot-checks on ledger reconciliation workflows.");
      }

      if (ledgers === "Basic Spreadsheets") {
        score -= 20;
        issues.push("Financial data stored in static Excel files with high manual error risk.");
        suggestions.push("Transition to a synchronized cloud ledger (e.g., NetSuite/Xero) with change logs.");
      } else if (ledgers === "Dedicated on-premise") {
        score -= 8;
        issues.push("On-premise servers exposed to physical or hardware-level loss.");
        suggestions.push("Ensure off-site daily encrypted data backups are configured.");
      }

      if (lastAudit === "Never") {
        score -= 25;
        issues.push("Zero verified statutory baseline, increasing tax penalty exposures.");
        suggestions.push("Authorize an immediate statutory audit readiness review.");
      } else if (lastAudit === "1+ Year Ago") {
        score -= 15;
        issues.push("Audit assets are stale relative to new 2026 ESG/Data guidelines.");
        suggestions.push("Schedule a review before current financial calendar deadlines.");
      }

      // Safeguard score
      score = Math.max(score, 18);

      let grade = "A";
      let status = "Excel/Pristine";
      let statusColor = "text-emerald-500 bg-emerald-50 border-emerald-200";
      let accentCol = "bg-[#10B981]";

      if (score < 40) {
        grade = "F";
        status = "Severe Vulnerability Exposure";
        statusColor = "text-red-600 bg-red-50 border-red-200";
        accentCol = "bg-[#EF4444]";
      } else if (score < 60) {
        grade = "D";
        status = "High Operational Risk";
        statusColor = "text-orange-500 bg-orange-50 border-orange-200";
        accentCol = "bg-[#F97316]";
      } else if (score < 75) {
        grade = "C";
        status = "Moderate Operational Risk";
        statusColor = "text-amber-500 bg-amber-50 border-amber-200";
        accentCol = "bg-[#F59E0B]";
      } else if (score < 90) {
        grade = "B";
        status = "Adequate/Minor Compliance Deficiencies";
        statusColor = "text-blue-500 bg-blue-50 border-blue-200";
        accentCol = "bg-[#3B82F6]";
      }

      setCalculationResult({
        score,
        grade,
        status,
        statusColor,
        accentCol,
        issues,
        suggestions
      });
      setCalculating(false);
    }, 1200);
  };

  const handleApplyResult = () => {
    if (!calculationResult) return;
    const prefill = `I just evaluated our business using the Apex Audit Diagnostic tool on the website.
- Sector: ${sector}
- Annual Revenue Tier: ${revenue}
- Score Received: ${calculationResult.score}/100 (Grade ${calculationResult.grade})
- Health Assessment: ${calculationResult.status}
We would like to coordinate a formal remediation consultation.`;
    onPreFillContact(prefill);
  };

  return (
    <div id="services-parent-view" className="bg-slate-50 pb-12">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-20 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate advisory analyzing audit documents banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Our Specializations
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Corporate Auditing &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Tactical Advisory</span> Practice Areas
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            Apex Advisory administers statutory checks, builds internal risk blueprints, and advises board-directors on international tax models. Check our professional practice divisions below:
          </p>
        </div>
      </div>

      {/* Categories Toggle Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap border-b border-slate-200 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedService(null);
              }}
              className={`pb-4 px-4 font-mono text-xs font-semibold tracking-wide uppercase transition-all border-b-2 -mb-[2px] cursor-pointer
                ${activeCategory === cat 
                  ? "text-[#0B1F3A] border-[#D4A017] font-bold" 
                  : "text-slate-400 border-transparent hover:text-slate-700"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Main Cards List */}
          <div className="space-y-6">
            {filteredServices.map((srv) => (
              <div 
                key={srv.id}
                id={`srv-card-${srv.id}`}
                className={`bg-white rounded-lg p-6 border transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md
                  ${expandedService === srv.id 
                    ? "border-[#D4A017] ring-1 ring-[#D4A017]/20" 
                    : "border-slate-200 hover:border-slate-300"}`}
                onClick={() => setExpandedService(expandedService === srv.id ? null : srv.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#D4A017] bg-[#0B1F3A] px-2 py-0.5 rounded">
                      {srv.category} Division
                    </span>
                    <h3 className="text-base font-bold text-[#0B1F3A]">{srv.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{srv.description}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-[#D4A017] border border-slate-100 shrink-0">
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${expandedService === srv.id ? "rotate-90" : ""}`} />
                  </div>
                </div>

                {/* Subservice lines previews when unexpanded */}
                {expandedService !== srv.id && (
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {srv.subServices.slice(0, 2).map((sub, i) => (
                      <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded font-sans">
                        {sub}
                      </span>
                    ))}
                    {srv.subServices.length > 2 && (
                      <span className="text-[10px] text-slate-400 font-mono self-center">
                        +{srv.subServices.length - 2} more specialty disciplines
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Sidebar Area: Detailed Subservice Review Panel */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 min-h-[400px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-gradient-to-bl from-slate-50 to-transparent rounded-bl-full pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {expandedService ? (
                (() => {
                  const srv = servicesData.find(s => s.id === expandedService);
                  if (!srv) return null;
                  return (
                    <motion.div
                      key={srv.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="space-y-6 flex-1 flex flex-col justify-between h-full"
                    >
                      <div className="space-y-6">
                        <div>
                          <span className="text-[9px] font-mono tracking-widest text-[#0B1F3A] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded font-bold uppercase">
                            Practice Overview
                          </span>
                          <h4 className="text-lg font-serif font-bold text-[#0B1F3A] mt-2">{srv.title}</h4>
                        </div>

                        <div>
                          <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Practice Details</h5>
                          <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-4 rounded-md border border-slate-100">
                            {srv.detailedDescription}
                          </p>
                        </div>

                        <div>
                          <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Practice Disciplines</h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {srv.subServices.map((sub, idx) => (
                              <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 bg-white border border-slate-100 p-2 rounded">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017] shrink-0" />
                                <span>{sub}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Measurable Partner Outcomes</h5>
                          <ul className="space-y-2">
                            {srv.keyBenefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600">
                                <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-slate-100 mt-6">
                        <button
                          onClick={() => onPreFillContact(`Inquiry regarding static services section: "${srv.title}". We want further consulting details.`)}
                          className="w-full text-center py-2.5 bg-[#0B1F3A] text-white hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors rounded text-xs font-sans uppercase font-bold tracking-wider"
                        >
                          Request info on {srv.title}
                        </button>
                      </div>
                    </motion.div>
                  );
                })()
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-16 flex-1 space-y-4">
                  <div className="w-14 h-14 bg-amber-50 text-[#D4A017] rounded-full flex items-center justify-center border border-amber-100">
                    <FileText className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1F3A]">Select a Practice Discipline</h4>
                    <p className="text-xs text-slate-400 max-w-xs leading-relaxed mt-1">
                      Click any service cards on the left panel to display deep execution methodologies, sub-service vectors, and quantifiable performance benefits.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>

      {/* Interactive Tool Section */}
      <div id="score-calculator-section" className="bg-[#0B1F3A] text-white py-16 border-y border-[#D4A017]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Form Left */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#D4A017] bg-[#1E3A5F] px-3 py-1 rounded w-max block font-bold uppercase mb-2">
                  Continuous Assessment Portal
                </span>
                <h2 className="text-2xl md:text-3xl font-bold font-serif text-white tracking-tight leading-tight">
                  Audit Readiness &amp; Compliance Diagnostic
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  Estimate operational health levels and discover regulatory system gaps. Input corporate specifics to generate a customized score report.
                </p>
              </div>

              <form onSubmit={runDiagnostic} className="space-y-4 text-slate-800 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Industry Sector</label>
                    <select 
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Financial Services">Financial Services</option>
                      <option value="Healthcare">Healthcare &amp; Pharma</option>
                      <option value="Manufacturing">Manufacturing &amp; Logistics</option>
                      <option value="Technology">Technology, SaaS &amp; AI</option>
                      <option value="Real Estate">Real Estate &amp; Construction</option>
                      <option value="Non-Profit">Non-Profit &amp; Charity NGOs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Annual Revenue</label>
                    <select 
                      value={revenue}
                      onChange={(e) => setRevenue(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Startup ($0 - $2M)">Startup ($0 - $2M)</option>
                      <option value="SME ($2M - $10M)">Growing SME ($2M - $10M)</option>
                      <option value="Mid-Market ($10M - $50M)">Mid-Market ($10M - $50M)</option>
                      <option value="Enterprise ($50M+)">Enterprise ($50M+)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Written Procedures</label>
                    <select 
                      value={procedures}
                      onChange={(e) => setProcedures(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Yes">Yes, fully documented</option>
                      <option value="Partially">Partially, needs updates</option>
                      <option value="No">No formal documentation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Active Internal Controls</label>
                    <select 
                      value={controls}
                      onChange={(e) => setControls(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Yes">Yes, regular audits run</option>
                      <option value="Partially">Inconsistent reviews</option>
                      <option value="No">No active controls test</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Accounting Ledgers Style</label>
                    <select 
                      value={ledgers}
                      onChange={(e) => setLedgers(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Basic Spreadsheets">Manual Spreadsheets (Excel/Google)</option>
                      <option value="Dedicated on-premise">On-premise servers</option>
                      <option value="Cloud encrypted system">Cloud Integrated (ERP/NetSuite)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1.5">Last Full Compliance Audit</label>
                    <select 
                      value={lastAudit}
                      onChange={(e) => setLastAudit(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded p-2 focus:outline-none focus:border-[#D4A017]"
                    >
                      <option value="Within last 6 Months">Within last 6 Months</option>
                      <option value="1+ Year Ago">1+ Year Ago</option>
                      <option value="Never">Never conducted</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={calculating}
                    className="w-full py-3 bg-[#D4A017] text-[#0B1F3A] font-[#0B1F3A] font-bold font-sans text-xs tracking-wider uppercase rounded hover:bg-white hover:text-[#0B1F3A] transition-colors flex items-center justify-center space-x-2 shadow cursor-pointer"
                  >
                    {calculating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#0B1F3A] border-t-transparent rounded-full animate-spin" />
                        <span>Evaluating compliance risks...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#0B1F3A] fill-current" />
                        <span>Initiate Assessment</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

            {/* Live Result Right */}
            <div className="lg:col-span-7 bg-[#122A47] p-6 sm:p-8 rounded-lg border border-[#1E3A5F] self-stretch flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {calculationResult ? (
                  <motion.div
                    key="calculated-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 flex-1 flex flex-col justify-between"
                  >
                    
                    {/* Score Bar */}
                    <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#1E3A5F] pb-6 gap-4">
                      
                      <div className="text-center sm:text-left space-y-1">
                        <span className="text-[10px] font-mono uppercase text-[#D4A017] tracking-wider block">Generated Corporate Health Code</span>
                        <h4 className="text-lg font-bold text-white font-serif">{sector} Compliance Score</h4>
                        <span className={`inline-block text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 border rounded mt-2 ${calculationResult.statusColor}`}>
                          {calculationResult.status}
                        </span>
                      </div>

                      {/* Visual Indicator Dial */}
                      <div className="relative flex items-center justify-center w-24 h-24 rounded-full border-4 border-slate-700/50">
                        <div className={`absolute inset-1 rounded-full ${calculationResult.accentCol} bg-opacity-10 animate-pulse`} />
                        <div className="text-center">
                          <span className="text-3xl font-serif font-black text-white">{calculationResult.grade}</span>
                          <span className="text-[10px] block font-mono text-slate-300 mt-0.5">{calculationResult.score} / 100</span>
                        </div>
                      </div>

                    </div>

                    {/* Discovery issues list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-2">
                      
                      <div className="space-y-3">
                        <h5 className="text-[11px] font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 shrink-0" /> Root Threat Vectors
                        </h5>
                        {calculationResult.issues.length > 0 ? (
                          <ul className="space-y-2 text-xs">
                            {calculationResult.issues.map((iss: string, idx: number) => (
                              <li key={idx} className="flex items-start tracking-wide text-slate-300 leading-normal gap-1.5">
                                <span className="text-red-500 font-bold shrink-0">&bull;</span>
                                <span>{iss}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-xs text-slate-400 italic">No primary threat vulnerabilities identified on current inputs.</p>
                        )}
                      </div>

                      <div className="space-y-3">
                        <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#D4A017] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 shrink-0" /> Remediation Blueprint
                        </h5>
                        <ul className="space-y-2 text-xs">
                          {calculationResult.suggestions.map((sug: string, idx: number) => (
                            <li key={idx} className="flex items-start text-slate-300 leading-normal gap-1.5">
                              <span className="text-[#D4A017] font-bold shrink-0">&bull;</span>
                              <span>{sug}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    <div className="pt-6 border-t border-[#1E3A5F] flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-[11px] text-slate-400 leading-normal text-center sm:text-left">
                        An intermediate safety assessment indicating system risk. To establish statutory audit files, consult our partners.
                      </div>
                      <button
                        onClick={handleApplyResult}
                        className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 font-sans font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all text-white rounded shrink-0 whitespace-nowrap"
                      >
                        Schedule Remediation Review
                      </button>
                    </div>

                  </motion.div>
                ) : (
                  <div key="uncalculated" className="flex flex-col items-center justify-center text-center py-20 lg:py-28 space-y-4 flex-1">
                    <div className="w-16 h-16 bg-[#1E3A5F]/40 text-[#D4A017] rounded-full flex items-center justify-center border border-[#1E3A5F]">
                      <Activity className="w-8 h-8 stroke-[1.25] text-slate-400 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold tracking-wide text-white">System Awaiting Parameters</h4>
                      <p className="text-xs text-slate-400 max-w-sm mt-1 leading-relaxed">
                        Specify details inside the selector slots and click <strong className="text-slate-300">Initiate Assessment</strong> to run the predictive scoring engine on risk and procedures.
                      </p>
                    </div>
                  </div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
