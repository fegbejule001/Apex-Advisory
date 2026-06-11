import React, { useState } from "react";
import { ActiveTab } from "../types";
import { Mail, Phone, MapPin, Award, Check, MessageSquare } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsError, setNewsError] = useState("");
  const [newsSuccess, setNewsSuccess] = useState(false);
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "cookie" | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsError("");
    setNewsSuccess(false);

    if (!newsletterEmail) {
      setNewsError("Email address is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setNewsError("Please enter a valid business email address.");
      return;
    }

    // Save in storage
    const list = JSON.parse(localStorage.getItem("apex-newsletter-subs") || "[]");
    if (!list.includes(newsletterEmail)) {
      list.push(newsletterEmail);
      localStorage.setItem("apex-newsletter-subs", JSON.stringify(list));
    }

    setNewsSuccess(true);
    setNewsletterEmail("");
  };

  const handleLinkClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#051121] text-slate-300 border-t border-[#122A47] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Mission Segment */}
          <div className="space-y-5">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded bg-[#D4A017] text-[#0A1A30] flex items-center justify-center font-bold text-base">
                A
              </div>
              <span className="text-lg font-bold uppercase tracking-wider font-serif text-white">
                Apex <span className="text-[#D4A017]">Advisory</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Helping businesses and corporate partners achieve absolute financial clarity, compliance safety, and long-term resilient growth through trusted auditing and transaction advisory.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[9px] font-mono uppercase bg-[#122A47] text-amber-400 px-2.5 py-1 rounded border border-[#D4A017]/10 flex items-center gap-1">
                <Award className="w-3 h-3" /> FRC Licensed
              </span>
              <span className="text-[9px] font-mono uppercase bg-[#122A47] text-amber-400 px-2.5 py-1 rounded border border-[#D4A017]/10">
                ACCA Partner
              </span>
              <span className="text-[9px] font-mono uppercase bg-[#122A47] text-amber-400 px-2.5 py-1 rounded border border-[#D4A017]/10">
                CFE Certified
              </span>
            </div>
          </div>

          {/* Quick Navigations */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#122A47] pb-3 mb-5">
              Service Practice Areas
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: "Statutory & External Audit", action: () => handleLinkClick("services") },
                { label: "Internal Audit & Risk Controls", action: () => handleLinkClick("services") },
                { label: "Strategic Tax Planning", action: () => handleLinkClick("services") },
                { label: "Corporate Strategy Advisory", action: () => handleLinkClick("services") },
                { label: "Forensic Audit & Asset Recovery", action: () => handleLinkClick("services") },
                { label: "Audit Readiness Calculator", action: () => {
                  handleLinkClick("services");
                  setTimeout(() => {
                    const el = document.getElementById("score-calculator-section");
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 150);
                } }
              ].map((item, idx) => (
                <li key={idx}>
                  <button 
                    onClick={item.action}
                    className="hover:text-[#D4A017] text-left transition-colors text-slate-400 font-sans"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#122A47] pb-3 mb-5">
              Global Headquarters
            </h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start space-x-3 text-slate-400">
                <MapPin className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  12th Floor, Broadgate Tower, Prime Business District, London, EC2M 2QS, United Kingdom
                </span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Phone className="w-4 h-4 text-[#D4A017] shrink-0" />
                <span>+44 (0) 20 7456 9000</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <Mail className="w-4 h-4 text-[#D4A017] shrink-0" />
                <span>partner@apex-advisory.co.uk</span>
              </li>
              <li className="text-[10px] font-mono text-[#D4A017] bg-[#122A47]/40 px-2 py-1.5 rounded inline-block">
                Hours: Mon - Fri, 08:30 - 18:00 GMT
              </li>
              <li className="pt-2">
                <a 
                  href="https://wa.me/442074569000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0E2A47] hover:bg-[#25D366] text-slate-200 hover:text-[#051121] border border-[#1E3A5F] hover:border-[#25D366] rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-[1.03] shadow-md active:scale-97 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp Chat</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Segment */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-[#122A47] pb-3 mb-5">
              Corporate Intelligence
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Subscribe to our monthly newsletter to receive strategic analyses of corporate governance reforms, fiscal tax policy shifts, and risk control advisories directly in your inbox.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="business@company.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-[#1E3A5F] rounded py-2 px-3 focus:outline-none focus:border-[#D4A017] text-xs placeholder-slate-500 text-white"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-[#D4A017] text-[#0A1A30] font-bold text-[10px] rounded hover:bg-white transition-colors uppercase tracking-wider"
                >
                  Join
                </button>
              </div>
              {newsError && (
                <p className="text-[11px] text-red-400 mt-1">{newsError}</p>
              )}
              {newsSuccess && (
                <div className="flex items-center space-x-1.5 text-[11px] text-emerald-400 mt-1 font-sans bg-emerald-950/20 px-2 py-1 rounded border border-emerald-500/10">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Subscribed successfully representing business metrics.</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance Documentation */}
        <div className="pt-8 border-t border-[#122A47] flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500">
          <div className="space-y-1 mb-4 md:mb-0 text-center md:text-left">
            <p>&copy; 2026 Apex Advisory Ltd. All rights reserved. Registered under the UK Financial Reporting Council (FRC).</p>
            <p className="text-[10px] text-slate-600">Company registration #09283741. Registered Office: 12th Floor, Broadgate Tower, London EC2M 2QS.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-slate-400 font-sans">
            <button onClick={() => setActiveModal("privacy")} className="hover:text-[#D4A017] transition-colors">Privacy Policy</button>
            <button onClick={() => setActiveModal("terms")} className="hover:text-[#D4A017] transition-colors">Terms of Use</button>
            <button onClick={() => setActiveModal("cookie")} className="hover:text-[#D4A017] transition-colors">Cookie Policy</button>
            <button onClick={() => setActiveModal("privacy")} className="hover:text-[#D4A017] transition-colors text-slate-500 border-l border-slate-700 pl-4">GDPR Compliance</button>
          </div>
        </div>
      </div>

      {/* Compliance Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-lg max-w-lg w-full p-6 shadow-2xl relative border border-[#D4A017]/30">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 text-lg font-bold"
            >
              &times;
            </button>
            
            {activeModal === "privacy" && (
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">Data Privacy</span>
                <h3 className="text-lg font-bold text-[#0B1F3A] font-serif">Privacy Policy &amp; GDPR Statement</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  At Apex Advisory, we hold client confidentiality as an absolute priority. We adhere strictly to the general data protection regulation (GDPR) and state privacy regulations. All financial statements, audit trail papers, and private accounting ledgers are stored under advanced local and cloud-based encryptions.
                </p>
                <div className="bg-slate-50 p-3 rounded text-[11px] text-slate-500 space-y-1">
                  <p><strong>Primary Contact:</strong> dpo@apex-advisory.co.uk</p>
                  <p><strong>Retention Policy:</strong> Statutory documents are maintained for a period of seven (7) years aligned with legal accounting practices.</p>
                  <p><strong>Data Transfers:</strong> Ledger assets are strictly processed on UK soil; zero unapproved third-party routing.</p>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full mt-4 py-2 bg-[#0B1F3A] text-white font-sans font-semibold text-xs tracking-wider uppercase rounded hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors"
                >
                  Acknowledge &amp; Accept
                </button>
              </div>
            )}

            {activeModal === "terms" && (
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">Regulatory Terms</span>
                <h3 className="text-lg font-bold text-[#0B1F3A] font-serif">Terms &amp; General Conditions</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  These Terms govern client engagements, statutory consultations, and access to materials uploaded on this corporate web application. No commentary, toolkit analysis, or system dashboard estimate represents certified judicial audit opinions unless formal terms of reference are countersigned by a senior licensing partner.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Apex Advisory strives for absolute analytical precision, but users use general diagnostic calculators at their own operational convenience.
                </p>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full mt-4 py-2 bg-[#0B1F3A] text-white font-sans font-semibold text-xs tracking-wider uppercase rounded hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors"
                >
                  Acknowledge Standard Legal Terms
                </button>
              </div>
            )}

            {activeModal === "cookie" && (
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">Cookie Policy</span>
                <h3 className="text-lg font-bold text-[#0B1F3A] font-serif">Cookie Usage &amp; Local Tracking</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We implement secure necessary session cookies and browser storage features to remember your preferences (such as marked articles, consultation scheduler drafts, and risk calculator metrics).
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  No tracking vectors or marketing cookies are installed on our system unless specifically accepted on your browser preferences.
                </p>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full mt-4 py-2 bg-[#0B1F3A] text-white font-sans font-semibold text-xs tracking-wider uppercase rounded hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors"
                >
                  Accept Necessary Secure Cookies
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </footer>
  );
}
