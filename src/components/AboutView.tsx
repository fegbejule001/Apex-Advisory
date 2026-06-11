import React, { useState } from "react";
import { teamMembers } from "../data/mockData";
import { TeamMember } from "../types";
import { Compass, Target, Star, Award, Shield, FileCheck, Landmark, ArrowRight, UserPlus, Linkedin, Mail } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AboutView() {
  const [selectedLeader, setSelectedLeader] = useState<TeamMember | null>(null);
  const [historyYear, setHistoryYear] = useState<number>(2026);

  const coreValues = [
    {
      title: "Absolute Integrity",
      desc: "Our independent, uncompromised viewpoints form the foundation of public trust and regulatory safety on every auditing file.",
      color: "from-amber-50 to-[#D4A017]/10"
    },
    {
      title: "Pinpoint Accuracy",
      desc: "Mathematical excellence. We leverage automated analytics scripts and audit trails to guarantee factual correctness.",
      color: "from-slate-50 to-[#0B1F3A]/5"
    },
    {
      title: "Highest Professionalism",
      desc: "A hand-selected squad of licensed chartered experts working securely with board-level corporate operations.",
      color: "from-amber-50 to-[#D4A017]/10"
    },
    {
      title: "Strict Confidentiality",
      desc: "Advanced ledger protection protocols. Your sensitive corporate transaction profiles represent locked repositories.",
      color: "from-slate-50 to-[#0B1F3A]/5"
    },
    {
      title: "Uncompromising Excellence",
      desc: "Going beyond general check sheets to pinpoint optimization pathways that yield positive business metric growth.",
      color: "from-amber-50 to-[#D4A017]/10"
    },
    {
      title: "Strategic Insight",
      desc: "Translating compliance overheads into clear financial advantages and robust business continuity designs.",
      color: "from-slate-50 to-[#0B1F3A]/5"
    }
  ];

  const targetMilestones = [
    { year: 2012, title: "Founding", desc: "Marcus Vance leaves Big Four regional directorship to establish a boutique auditing firm in London with 3 team members." },
    { year: 2016, title: "Assurance Expansion", desc: "Awarded full FRC licensure, opening statutory audits to rapidly scaling tech and manufacturing enterprises." },
    { year: 2020, title: "Forensic Launch", desc: "Introduced Forensic & Dispute resolution practice under Elena Rostova, recouping $8M in client assets in year one." },
    { year: 2024, title: "Global Trust", desc: "Surpassed 350 active mid-market clients, managing complex cross-border compliance cases." },
    { year: 2026, title: "Apex AI Advisory", desc: "Deploys innovative client risk matrices and direct compliance calculation engines to accelerate audits." }
  ];

  return (
    <div id="about-us-view" className="bg-slate-50 pb-16">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-20 mb-16">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate advisory team board meeting banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Behind Apex Advisory
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Committed to Independent <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Assurance &amp; Growth</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            Apex Advisory is a licensed, premier corporate auditing and business consulting agency. We partner with active SMEs, multinational manufacturers, global NGOs, and financial scale-ups to navigate risk, achieve statutory compliance, and craft highly competitive corporate tax schedules.
          </p>
        </div>
      </div>

      {/* Dual Mission & Vision Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-bl from-amber-400/10 to-transparent rounded-bl-full" />
          <div className="w-12 h-12 rounded bg-amber-50 text-[#D4A017] flex items-center justify-center mb-6">
            <Compass className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-lg font-bold text-[#0B1F3A] font-serif mb-3">Our Corporate Mission</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            To deliver highly reliable, independent statutory assurance and strategic business counsel. We aim to convert regulatory compliance obligations into secure growth parameters, giving corporate executive departments absolute confidence in their financial integrity.
          </p>
        </div>

        <div className="bg-[#0B1F3A] p-8 rounded-lg shadow-sm text-white hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-bl from-[#D4A017]/10 to-transparent rounded-bl-full" />
          <div className="w-12 h-12 rounded bg-[#1E3A5F] text-[#D4A017] flex items-center justify-center mb-6">
            <Target className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-lg font-bold text-white font-serif mb-3">Our Long-term Vision</h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            To stand as the leading independent advisory partner for medium-market enterprises across Europe. We drive modern digital integration into client financial reporting workflows, bringing clarity, governance, and transparency to audit practices.
          </p>
        </div>
      </div>

      {/* Trust Badges & Accreditations */}
      <div className="bg-[#081526] text-white py-12 mb-16 border-y border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-8">
            Accredited by Leading Corporate Governance Committees
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center items-center">
            <div className="flex flex-col items-center">
              <Shield className="w-8 h-8 text-[#D4A017] mb-2" />
              <span className="text-xs font-semibold uppercase tracking-wider block">FRC Audit Licensed</span>
              <span className="text-[10px] text-slate-400 font-mono">Reg #92837 Ldn</span>
            </div>
            <div className="flex flex-col items-center">
              <Award className="w-8 h-8 text-[#D4A017] mb-2" />
              <span className="text-xs font-semibold uppercase tracking-wider block">ACCA Quality Assured</span>
              <span className="text-[10px] text-slate-400 font-mono">Gold Partner Status</span>
            </div>
            <div className="flex flex-col items-center">
              <FileCheck className="w-8 h-8 text-[#D4A017] mb-2" />
              <span className="text-xs font-semibold uppercase tracking-wider block">ICA Assurance Certified</span>
              <span className="text-[10px] text-slate-400 font-mono">Regulatory Auditing</span>
            </div>
            <div className="flex flex-col items-center">
              <Landmark className="w-8 h-8 text-[#D4A017] mb-2" />
              <span className="text-xs font-semibold uppercase tracking-wider block">CFE Global Network</span>
              <span className="text-[10px] text-slate-400 font-mono">Forensics Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0B1F3A] font-serif mb-3">Our Core Values in Action</h2>
          <p className="text-xs text-slate-500 font-sans">
            Our adherence to strict professional principles guides our conduct and ensures maximum financial clarity for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, i) => (
            <div 
              key={i} 
              className={`bg-gradient-to-br ${value.color} p-6 border border-slate-200/80 rounded-md hover:-translate-y-1 transition-all shadow-sm`}
            >
              <div className="flex items-center space-x-2.5 mb-3">
                <span className="text-[#D4A017] font-mono text-xs font-bold bg-white w-5 h-5 rounded-full flex items-center justify-center border border-amber-400/20 shadow-sm">
                  {i+1}
                </span>
                <h4 className="text-sm font-bold text-[#0B1F3A]">{value.title}</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive History Timeline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white p-6 sm:p-10 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-slate-100 pb-6 gap-4">
            <div>
              <h3 className="text-lg font-bold text-[#0B1F3A] font-serif">Firm Evolution &amp; Milestones</h3>
              <p className="text-xs text-slate-400">Click years below to trace our expansion journey from boutique agency to elite advisory.</p>
            </div>
            
            {/* Year Selector */}
            <div className="flex flex-wrap gap-2">
              {targetMilestones.map((m) => (
                <button
                  key={m.year}
                  onClick={() => setHistoryYear(m.year)}
                  className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition-all
                    ${historyYear === m.year 
                      ? "bg-[#D4A017] text-[#0B1F3A] scale-105 shadow-sm" 
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
                >
                  {m.year}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Content display */}
          <AnimatePresence mode="wait">
            {targetMilestones.map((milestone) => {
              if (milestone.year !== historyYear) return null;
              return (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
                >
                  <div className="md:col-span-1 text-center md:text-left">
                    <span className="text-5xl md:text-7xl font-sans font-black text-[#0B1F3A]/10 block mb-1">
                      {milestone.year}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D4A017] bg-[#D4A017]/10 px-3 py-1 rounded inline-block">
                      {milestone.title}
                    </span>
                  </div>
                  <div className="md:col-span-2 border-l-2 border-[#D4A017] pl-6 py-2">
                    <h4 className="text-base font-bold text-[#0B1F3A] mb-2">{milestone.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">{milestone.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Leadership Team Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200 pt-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase bg-[#1E3A5F] text-white px-2.5 py-1 rounded-full font-bold mb-2 inline-block">
                Trusted Leadership
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0B1F3A] font-serif">Executive Board &amp; Partners</h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md font-sans">
              Learn about our managing practitioners. Click any advisor to view their complete credentials, compliance portfolio, and contact details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div 
                key={member.id}
                onClick={() => setSelectedLeader(member)}
                className="bg-white rounded-lg border border-slate-200/80 overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className="relative aspect-square overflow-hidden bg-slate-100">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex justify-between items-end">
                    <span className="text-[10px] font-mono text-[#D4A017] bg-[#0B1F3A]/80 px-2 py-0.5 rounded uppercase">
                      CPA Panel
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#D4A017] transition-colors">{member.name}</h4>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership Member Sidebar Modal Drawer */}
      <AnimatePresence>
        {selectedLeader && (
          <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col relative overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedLeader(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0B1F3A] z-10 font-bold"
              >
                &times;
              </button>

              <div className="p-6 pt-10 sm:p-8 flex-1">
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-6 border-2 border-[#D4A017] shadow-md mx-auto">
                  <img 
                    src={selectedLeader.image} 
                    alt={selectedLeader.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-[#0B1F3A] font-serif">{selectedLeader.name}</h3>
                  <p className="text-xs text-[#D4A017] font-semibold tracking-wide uppercase mt-1">{selectedLeader.role}</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2.5">
                      Professional Practice Bio
                    </h5>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {selectedLeader.bio}
                    </p>
                  </div>

                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2.5">
                      Certifications &amp; Accreditations
                    </h5>
                    <ul className="space-y-2">
                      {selectedLeader.certifications.map((cert, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                          <Shield className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1.5 mb-2.5">
                      Secure Channels
                    </h5>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <a 
                        href={`mailto:${selectedLeader.name.toLowerCase().replace(/[, ]+/g, '')}@apex-advisory.co.uk`}
                        className="flex items-center justify-center gap-1.5 py-2 border border-slate-200 rounded text-xs text-slate-600 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-all text-center"
                      >
                        <Mail className="w-3.5 h-3.5" /> Email Direct
                      </a>
                      <a 
                        href="https://linkedin.com" 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 border border-slate-200 rounded text-xs text-slate-600 hover:border-[#0B1F3A] hover:bg-slate-50 transition-all text-center"
                      >
                        <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" /> LinkedIn Profile
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100">
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="w-full py-2.5 bg-[#0B1F3A] hover:bg-[#D4A017] text-white hover:text-[#0B1F3A] transition-colors font-sans font-bold text-xs uppercase tracking-wider rounded"
                >
                  Return to leadership
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
