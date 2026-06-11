/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ActiveTab } from "./types";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import AboutView from "./components/AboutView";
import ServicesView from "./components/ServicesView";
import IndustriesView from "./components/IndustriesView";
import CaseStudiesView from "./components/CaseStudiesView";
import CareersView from "./components/CareersView";
import ContactView from "./components/ContactView";
import AIAdvisor from "./components/AIAdvisor";

import { MessageSquare, Bot, HelpCircle, Sparkles, X, ArrowRight, Shield, Coins, BarChart3, Search, Scale, Award, UserCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [contactPreFill, setContactPreFill] = useState("");
  const [floatingAdvisorOpen, setFloatingAdvisorOpen] = useState(false);

  const handleOpenConsultation = () => {
    setActiveTab("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenAdvisor = () => {
    setFloatingAdvisorOpen(true);
  };

  const handlePreFillContact = (text: string) => {
    setContactPreFill(text);
    setActiveTab("contact");
    setFloatingAdvisorOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="apex-app-root" className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-amber-100 antialiased font-sans">
      
      {/* Prime Corporate Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Screen Content with Transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {activeTab === "home" && (
              <>
                <Hero 
                  setActiveTab={setActiveTab} 
                  onOpenConsultation={handleOpenConsultation} 
                />

                {/* HOMEPAGE ABOUT US SECTION - Left image, right text with custom graphic frame */}
                <section id="homepage-about-us" className="py-20 bg-white relative overflow-hidden">
                  {/* Subtle graphic background network dots and abstract geometric lines */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                          <circle cx="2" cy="2" r="1.5" fill="#0B1F3A" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#dotGrid)" />
                      <path d="M0,80 Q200,220 400,80 T800,80" fill="none" stroke="#D4A017" strokeWidth="1.5" />
                      <path d="M100,280 Q300,120 600,280 T1100,280" fill="none" stroke="#0B1F3A" strokeWidth="1" />
                    </svg>
                  </div>
                  
                  {/* Additional background abstract gold radial element */}
                  <div className="absolute -left-64 top-1/4 w-96 h-96 bg-[#D4A017]/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                      
                      {/* Left Side: Team collaboration image framed with bold corporate graphics */}
                      <div className="lg:col-span-5 relative">
                        {/* Offset background block layer for graphic design depth */}
                        <div className="absolute -inset-3 -bottom-5 bg-gradient-to-tr from-[#D4A017]/20 to-[#0B1F3A]/5 rounded-xl -rotate-2 z-0" />
                        <div className="absolute -left-4 -top-4 w-12 h-12 border-t-3 border-l-3 border-[#D4A017] z-10" />
                        <div className="absolute -right-4 -bottom-4 w-12 h-12 border-b-3 border-r-3 border-[#0B1F3A] z-10" />
                        
                        {/* Primary Image Container */}
                        <div className="relative rounded-lg overflow-hidden shadow-2xl border border-slate-200 bg-slate-100 z-10 transition-transform hover:scale-[1.01] duration-500">
                          <img 
                            src="/src/assets/images/about_team_meeting_1781125124901.png" 
                            alt="Apex Advisory Executive Partners Meeting" 
                            className="w-full h-auto object-cover aspect-[4/3] sm:aspect-square lg:aspect-[4/5]"
                            referrerPolicy="no-referrer"
                          />
                          {/* Inner overlay banner for team accreditation */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0B1F3A] to-[#0B1F3A]/40 p-4 text-white">
                            <p className="font-mono text-[9px] uppercase tracking-wider text-[#D4A017] font-bold">Ldn Practice Partners</p>
                            <p className="text-xs font-serif font-bold mt-0.5">United Under Core FRC Ethical Codes</p>
                          </div>
                        </div>

                        {/* Tiny decorative stat tag */}
                        <div className="absolute -right-6 top-12 bg-white text-[#0B1F3A] border border-slate-200/80 p-3.5 rounded-lg shadow-xl z-20 hidden sm:block max-w-[150px]">
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-bold font-serif text-[#D4A017]">22+</span>
                            <span className="text-[9px] font-mono leading-none uppercase text-slate-400 font-bold block">Years Exp. average</span>
                          </div>
                        </div>
                      </div>

                      {/* Right Side: Professional message & value pillars */}
                      <div className="lg:col-span-7 space-y-6 text-left">
                        <div className="space-y-2">
                          <span className="text-[10px] font-mono uppercase bg-[#0B1F3A]/10 text-[#0B1F3A] px-3 py-1 rounded font-bold tracking-widest inline-block">
                            About Our Firm
                          </span>
                          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B1F3A] tracking-tight leading-tight">
                            Providing Uncompromised <span className="text-[#D4A017]">Statutory Integrity</span> &amp; Corporate Oversight
                          </h2>
                          <div className="h-1.5 w-16 bg-[#D4A017] rounded mt-2" />
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed font-sans">
                          Apex Advisory was established to provide regional middle-market enterprises and global holding groups with the elite level of statutory examination and tax structuring expected of the Big Four, delivered with the high-touch agility of a private practice desk.
                        </p>

                        <p className="text-xs text-slate-500 leading-relaxed font-sans mt-2">
                          Every dossier remains under the direct oversight of a fully-chartered licensing auditor. We utilize advanced verification tools to trace discrepancies early, avoiding external reporting delay or compliance fines.
                        </p>

                        {/* Three Key Value Icons Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
                          <div className="space-y-2 flex sm:block items-start gap-3">
                            <div className="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center text-[#D4A017] border border-amber-200 shrink-0">
                              <Scale className="w-4.5 h-4.5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-serif font-bold text-[#0B1F3A]">Proven Integrity</h4>
                              <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-snug">Rigorous audits aligned with standard global regulatory directives.</p>
                            </div>
                          </div>

                          <div className="space-y-2 flex sm:block items-start gap-3">
                            <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 border border-indigo-200 shrink-0">
                              <Award className="w-4.5 h-4.5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-serif font-bold text-[#0B1F3A]">Licenced Leaders</h4>
                              <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-snug">Supervised entirely by certified FCA and CIA advisory partners.</p>
                            </div>
                          </div>

                          <div className="space-y-2 flex sm:block items-start gap-3">
                            <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 border border-emerald-200 shrink-0">
                              <UserCheck className="w-4.5 h-4.5" />
                            </div>
                            <div>
                              <h4 className="text-xs font-serif font-bold text-[#0B1F3A]">C-Suite Trust</h4>
                              <p className="text-[10px] text-slate-400 font-sans mt-0.5 leading-snug">Serving over 350+ corporate boards and capital markets.</p>
                            </div>
                          </div>
                        </div>

                        {/* CTA Link to Full About */}
                        <div className="pt-4">
                          <button
                            onClick={() => {
                              setActiveTab("about");
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] hover:text-[#D4A017] transition-colors group cursor-pointer"
                          >
                            <span>Learn More About Our Team</span>
                            <ArrowRight className="w-4 h-4 text-[#D4A017] group-hover:translate-x-1.5 transition-transform duration-300" />
                          </button>
                        </div>

                      </div>

                    </div>
                  </div>
                </section>

                {/* HOMEPAGE OUR SERVICES SECTION - Professional department cards with hover effects & icon buttons */}
                <section id="homepage-services-highlights" className="py-20 bg-slate-100 border-t border-b border-slate-200 relative">
                  {/* Small decorative subtle graphic elements */}
                  <div className="absolute right-0 bottom-0 w-32 h-32 bg-gradient-to-tl from-slate-200 to-transparent pointer-events-none rounded-tl-full" />
                  
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Centered Heading */}
                    <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
                      <span className="text-[10px] font-mono uppercase bg-[#1E3A5F] text-white px-3 py-1 rounded font-bold tracking-widest inline-block">
                        Practice Departments
                      </span>
                      <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#0B1F3A] tracking-tight">
                        Our Core Auditing &amp; Advisory Capabilities
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                        Click on any operational department to view sub-services, detailed approaches, key corporate benefits, and direct consultation pathways.
                      </p>
                    </div>

                    {/* Department Cards Grid (4 prominent ones with zoom on hover & gold icon action buttons) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      
                      {/* CARD 1: STATUTORY AUDIT */}
                      <div 
                        onClick={() => {
                          setActiveTab("services");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group bg-white rounded-lg border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-[#D4A017] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="w-11 h-11 bg-indigo-50 group-hover:bg-[#0B1F3A]/5 rounded-lg flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:border-[#D4A017]/30 transition-colors">
                            <Shield className="w-55 h-5.5 text-[#0B1F3A]" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Assurance &bull; FRC</span>
                            <h3 className="text-sm font-serif font-bold text-[#0B1F3A] group-hover:text-[#D4A017] transition-colors">Statutory &amp; Assurance Auditing</h3>
                          </div>
                          
                          <p className="text-xs text-slate-500 font-sans leading-relaxed">
                            Formally certified ledger examinations under IFRS frameworks. We deliver independent statutory audit files with zero regulatory trigger rates.
                          </p>
                        </div>
                        
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-slate-450 uppercase tracking-wider group-hover:text-[#0B1F3A] transition-colors font-semibold">Learn more</span>
                          <div className="w-7 h-7 bg-slate-50 group-hover:bg-[#D4A017] rounded-full flex items-center justify-center text-slate-400 group-hover:text-[#0B1F3A] transition-all group-hover:scale-110">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                      {/* CARD 2: STRATEGIC CORPORATE TAX */}
                      <div 
                        onClick={() => {
                          setActiveTab("services");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group bg-white rounded-lg border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-[#D4A017] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="w-11 h-11 bg-amber-50 group-hover:bg-[#0B1F3A]/5 rounded-lg flex items-center justify-center text-[#D4A017] border border-amber-100 group-hover:border-[#D4A017]/30 transition-colors">
                            <Coins className="w-55 h-5.5 text-[#D4A017]" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Liabilities &bull; M&amp;A</span>
                            <h3 className="text-sm font-serif font-bold text-[#0B1F3A] group-hover:text-[#D4A017] transition-colors">Strategic Corporate Tax</h3>
                          </div>
                          
                          <p className="text-xs text-slate-500 font-sans leading-relaxed">
                            Structuring trans-border pricing operations, maximizing legal R&amp;D incentives, and optimizing withholding taxes for multi-jurisdictional groups.
                          </p>
                        </div>
                        
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-slate-450 uppercase tracking-wider group-hover:text-[#0B1F3A] transition-colors font-semibold">Learn more</span>
                          <div className="w-7 h-7 bg-slate-50 group-hover:bg-[#D4A017] rounded-full flex items-center justify-center text-slate-400 group-hover:text-[#0B1F3A] transition-all group-hover:scale-110">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                      {/* CARD 3: RISK ASSESSMENT */}
                      <div 
                        onClick={() => {
                          setActiveTab("services");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group bg-white rounded-lg border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-[#D4A017] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="w-11 h-11 bg-emerald-50 group-hover:bg-[#0B1F3A]/5 rounded-lg flex items-center justify-center text-emerald-600 border border-emerald-100 group-hover:border-[#D4A017]/30 transition-colors">
                            <BarChart3 className="w-55 h-5.5 text-emerald-600" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Continuity &bull; GDPR</span>
                            <h3 className="text-sm font-serif font-bold text-[#0B1F3A] group-hover:text-[#D4A017] transition-colors">Enterprise Risk &amp; Controls</h3>
                          </div>
                          
                          <p className="text-xs text-slate-500 font-sans leading-relaxed">
                            Continuous compliance assessment, AML background security setups, CCPA GDPR integrity reviews, and FRC-compliant administrative risk maps.
                          </p>
                        </div>
                        
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-slate-450 uppercase tracking-wider group-hover:text-[#0B1F3A] transition-colors font-semibold">Learn more</span>
                          <div className="w-7 h-7 bg-slate-50 group-hover:bg-[#D4A017] rounded-full flex items-center justify-center text-slate-400 group-hover:text-[#0B1F3A] transition-all group-hover:scale-110">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                      {/* CARD 4: FORENSIC INVESTIGATIONS */}
                      <div 
                        onClick={() => {
                          setActiveTab("services");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="group bg-white rounded-lg border border-slate-200/80 p-6 shadow-sm hover:shadow-xl hover:border-[#D4A017] transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <div className="w-11 h-11 bg-rose-50 group-hover:bg-[#0B1F3A]/5 rounded-lg flex items-center justify-center text-rose-600 border border-rose-100 group-hover:border-[#D4A017]/30 transition-colors">
                            <Search className="w-55 h-5.5 text-rose-600" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Asset Recovery &bull; Court</span>
                            <h3 className="text-sm font-serif font-bold text-[#0B1F3A] group-hover:text-[#D4A017] transition-colors">Forensic &amp; Asset Tracing</h3>
                          </div>
                          
                          <p className="text-xs text-slate-500 font-sans leading-relaxed">
                            Discreet event investigation, corporate embezzlement tracing, and whistleblower case management providing court-admissible dossiers.
                          </p>
                        </div>
                        
                        <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-[11px]">
                          <span className="font-mono text-slate-450 uppercase tracking-wider group-hover:text-[#0B1F3A] transition-colors font-semibold">Learn more</span>
                          <div className="w-7 h-7 bg-slate-50 group-hover:bg-[#D4A017] rounded-full flex items-center justify-center text-slate-400 group-hover:text-[#0B1F3A] transition-all group-hover:scale-110">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Quick helper note at the bottom */}
                    <div className="mt-10 text-center text-xs text-slate-400 font-sans">
                      Need custom alignment analysis? Start by talking to our {" "}
                      <button 
                        onClick={handleOpenAdvisor}
                        className="text-[#D4A017] hover:underline font-bold font-mono uppercase text-[10px] tracking-wider"
                      >
                        AI advisory counselor &rarr;
                      </button>
                    </div>

                  </div>
                </section>
                
                {/* Secondary Testimonial Board on Home for richness */}
                <div className="bg-white py-16 border-t border-slate-200">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                      <div className="lg:col-span-4 space-y-4">
                        <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-800 px-2.5 py-1 rounded w-max block font-bold">
                          Client Feedback
                        </span>
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1F3A]">
                          What corporate board members say
                        </h2>
                        <p className="text-xs text-slate-400 font-sans leading-relaxed">
                          We secure uncompromised statutory auditing assurance. Explore authentic testimonials from our growing network of CFOs and executives.
                        </p>
                      </div>

                      <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-500 font-sans">
                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:shadow-sm transition-shadow">
                          <p className="italic leading-relaxed font-sans text-slate-600 mb-4 font-normal">
                            "Apex Advisory redesign of our operational risk register was spectacular. Their statutory auditor field team delivered meticulous documentation, resolving 4-year pending compliance triggers."
                          </p>
                          <div className="flex items-center space-x-2">
                            <span className="w-8 h-8 rounded-full bg-slate-900 border text-[#D4A017] flex items-center justify-center font-bold">
                              CJ
                            </span>
                            <div>
                              <h4 className="font-bold text-[#0B1F3A]">Christian Jenkins, CPA</h4>
                              <p className="text-[10px] text-slate-400">Chief Financial Officer, Logistics Asset Group Ltd.</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 hover:shadow-sm transition-shadow">
                          <p className="italic leading-relaxed font-sans text-slate-600 mb-4 font-normal">
                            "Their strategic corporate tax planning saved us over $3.1M during restructuring, legitimate auditing treaties and certifications were compiled beautifully. Absolute masters of compliance."
                          </p>
                          <div className="flex items-center space-x-2">
                            <span className="w-8 h-8 rounded-full bg-slate-900 border text-[#D4A017] flex items-center justify-center font-bold">
                              AM
                            </span>
                            <div>
                              <h4 className="font-bold text-[#0B1F3A]">Dr. Angela Moreno</h4>
                              <p className="text-[10px] text-slate-400">Board Chairman, Global Health Diagnostics Trust</p>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "about" && <AboutView />}

            {activeTab === "services" && (
              <ServicesView onPreFillContact={handlePreFillContact} />
            )}

            {activeTab === "industries" && <IndustriesView />}

            {activeTab === "case-studies" && <CaseStudiesView />}

            {activeTab === "careers" && <CareersView />}

            {activeTab === "contact" && (
              <ContactView 
                preFilledText={contactPreFill} 
                onClearPreFill={() => setContactPreFill("")}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Smart Counselor Chatbot toggler */}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {floatingAdvisorOpen ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-80 sm:w-96"
            >
              <AIAdvisor 
                onPreFillAndGo={handlePreFillContact}
                onClose={() => setFloatingAdvisorOpen(false)}
              />
            </motion.div>
          ) : (
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFloatingAdvisorOpen(true)}
              className="bg-[#0B1F3A] border-2 border-[#D4A017] hover:bg-[#D4A017] hover:text-[#0B1F3A] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center gap-2 group outline-none cursor-pointer"
            >
              <div className="relative">
                <Bot className="w-5.5 h-5.5 text-[#D4A017] group-hover:text-[#0B1F3A] transition-colors" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-505 rounded-full bg-emerald-500 border border-white animate-ping" />
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider group-hover:text-[#0B1F3A] transition-colors max-w-0 group-hover:max-w-xs overflow-hidden transition-all duration-300">
                AI Advisor
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Trust-Focused Foot */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
