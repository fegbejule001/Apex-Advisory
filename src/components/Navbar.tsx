import React, { useState } from "react";
import { ActiveTab, ServiceItem } from "../types";
import { servicesData } from "../data/mockData";
import { Menu, X, ChevronDown, Award, Shield, FileText, CheckCircle, Search, Phone, Mail, Linkedin, Twitter, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  // Group services by category for mega menu
  const serviceCategories = servicesData.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, ServiceItem[]>);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "services", label: "Services" },
    { id: "industries", label: "Industries" },
    { id: "case-studies", label: "Case Studies" },
    { id: "careers", label: "Careers" },
    { id: "contact", label: "Contact Us" },
  ];

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B1F3A] text-white backdrop-blur-md bg-opacity-95 shadow-md">
      {/* SECTION 1: Upper top utility bar with contacts & socials */}
      <div id="navbar-top-bar" className="bg-[#061427]/90 border-b border-[#1E3A5F]/30 text-[11px] font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          
          {/* Email and Phone */}
          <div className="flex items-center space-x-6">
            <a 
              href="mailto:partner@apex-advisory.co.uk" 
              className="flex items-center gap-1.5 text-slate-300 hover:text-[#D4A017] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>partner@apex-advisory.co.uk</span>
            </a>
            <a 
              href="tel:+442074569000" 
              className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-[#D4A017] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>+44 (0) 20 7456 9000</span>
            </a>
          </div>

          {/* Socials Column & Quick Text */}
          <div className="flex items-center space-x-4">
            <span className="text-[10px] text-slate-400 font-mono hidden md:inline tracking-wider uppercase font-semibold">Practice Desk:</span>
            <div className="flex items-center space-x-2.5">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer noopener" 
                className="text-slate-300 hover:text-[#D4A017] p-1 transition-colors"
                title="LinkedIn Page"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer noopener" 
                className="text-slate-300 hover:text-[#D4A017] p-1 transition-colors"
                title="Twitter X Profile"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer noopener" 
                className="text-slate-300 hover:text-[#D4A017] p-1 transition-colors"
                title="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 2: Lower main navigation bar with logo & menu */}
      <div id="navbar-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#1E3A5F]/45">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand */}
          <div 
            id="nav-logo" 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick("home")}
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded bg-gradient-to-br from-[#D4A017] to-[#B8860B] shadow-inner text-[#0B1F3A] font-bold text-xl px-1">
              <Shield className="w-6 h-6 stroke-[2] text-[#0B1F3A]" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#D4A017] rounded-full border border-[#0B1F3A]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-wider text-white font-serif uppercase block -mb-1 leading-none group-hover:text-[#D4A017] transition-colors">
                Apex <span className="text-[#D4A017]">Advisory</span>
              </span>
              <span className="text-[9px] tracking-[0.25em] font-sans text-slate-300 uppercase block font-medium">
                Audit &amp; Risk Consulting
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              if (item.id === "services") {
                return (
                  <div 
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setMegaMenuOpen(true)}
                    onMouseLeave={() => setMegaMenuOpen(false)}
                  >
                    <button
                      id={`nav-link-${item.id}`}
                      onClick={() => handleNavClick("services")}
                      className={`flex items-center px-4 py-2 rounded-md font-sans text-sm font-medium tracking-wide transition-all duration-200 outline-none
                        ${activeTab === "services" 
                          ? "text-[#D4A017] bg-[#1E3A5F]/40" 
                          : "text-slate-200 hover:text-white hover:bg-[#1E3A5F]/20"}`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${megaMenuOpen ? "rotate-180 text-[#D4A017]" : "text-slate-400"}`} />
                    </button>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {megaMenuOpen && (
                        <motion.div
                          id="nav-mega-menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full w-[850px] bg-white text-slate-800 shadow-2xl rounded-lg border border-slate-200 grid grid-cols-5 p-6 gap-6 mt-1"
                        >
                          {Object.entries(serviceCategories).map(([category, items]) => (
                            <div key={category} className="space-y-3">
                              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] border-b border-rose-100 pb-1.5 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
                                {category}
                              </h4>
                              <ul className="space-y-1.5">
                                {items.map((srv) => (
                                  <li key={srv.id}>
                                    <button
                                      onClick={() => {
                                        handleNavClick("services");
                                        // A quick delay can be helpful to let tabs trigger
                                        setTimeout(() => {
                                          const el = document.getElementById(`srv-card-${srv.id}`);
                                          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                                        }, 100);
                                      }}
                                      className="text-left text-xs text-slate-600 hover:text-[#0B1F3A] hover:font-medium transition-all block py-0.5"
                                    >
                                      {srv.title}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          
                          {/* Banner Section in Mega Menu */}
                          <div className="col-span-1 bg-gradient-to-b from-[#0B1F3A] to-[#1E3A5F] text-white p-4 rounded-md flex flex-col justify-between shadow-inner">
                            <div>
                              <p className="text-[10px] font-bold text-[#D4A017] uppercase tracking-wider mb-1">Maturity Check</p>
                              <h5 className="text-xs font-semibold leading-relaxed mb-3">Audit Readiness Calculator</h5>
                              <p className="text-[11px] text-slate-300 leading-relaxed">Score your regulatory risk profile in 2 minutes.</p>
                            </div>
                            <button 
                              onClick={() => {
                                handleNavClick("services");
                                setTimeout(() => {
                                  const el = document.getElementById("score-calculator-section");
                                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                                }, 150);
                              }}
                              className="w-full mt-3 py-1.5 px-3 bg-[#D4A017] text-[#0B1F3A] font-bold text-[11px] hover:bg-white hover:text-[#0B1F3A] transition-colors rounded uppercase tracking-wider"
                            >
                              Launch Assessment
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-md font-sans text-sm font-medium tracking-wide transition-all duration-200 outline-none
                    ${activeTab === item.id 
                      ? "text-[#D4A017] bg-[#1E3A5F]/40" 
                      : "text-slate-200 hover:text-white hover:bg-[#1E3A5F]/20"}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action buttons Desktop */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              id="nav-consultation-btn"
              onClick={onOpenConsultation}
              className="px-5 py-2.5 bg-gradient-to-r from-[#D4A017] to-[#B8860B] hover:from-white hover:to-white hover:text-[#0B1F3A] text-white hover:shadow-lg font-sans font-semibold text-xs tracking-wider uppercase rounded-md shadow transition-all duration-300 border border-[#D4A017]"
            >
              Request Consultation
            </button>
          </div>

          {/* Mobile hamburger menu toggler */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              id="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white rounded focus:outline-none focus:bg-[#1E3A5F]/50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0A1A30] border-t border-[#1E3A5F]"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded text-sm font-medium block transition-all
                    ${activeTab === item.id 
                      ? "text-[#D4A017] bg-[#1E3A5F]/50 border-l-4 border-[#D4A017]" 
                      : "text-slate-300 hover:text-white hover:bg-[#1E3A5F]/20"}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-[#1E3A5F] space-y-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full text-center py-3 bg-[#D4A017] hover:bg-yellow-600 text-[#0B1F3A] font-bold text-xs uppercase tracking-wider rounded transition-colors"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
