import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Check, Send, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactViewProps {
  preFilledText?: string;
  onClearPreFill?: () => void;
}

export default function ContactView({ preFilledText, onClearPreFill }: ContactViewProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Statutory & Assurance Audit");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Sync pre-filled text from the AI Advisor if provided
  useEffect(() => {
    if (preFilledText) {
      setMessage(preFilledText);
    }
  }, [preFilledText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    setSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const trackingId = `APEX-QRY-${Math.floor(10000 + Math.random() * 90000)}`;
      const query = {
        trackingId,
        fullName,
        companyName,
        email,
        phone,
        subject,
        message,
        timestamp: new Date().toISOString(),
      };

      // Persist to local storage for demonstration
      const currentQueries = JSON.parse(localStorage.getItem("apex-queries") || "[]");
      currentQueries.push(query);
      localStorage.setItem("apex-queries", JSON.stringify(currentQueries));

      setSubmitting(false);
      setSuccess(true);

      // Reset form fields
      setFullName("");
      setCompanyName("");
      setEmail("");
      setPhone("");
      setSubject("Statutory & Assurance Audit");
      setMessage("");
      
      if (onClearPreFill) {
        onClearPreFill();
      }
    }, 1200);
  };

  return (
    <div id="contact-advisory-view" className="bg-slate-50 pb-20">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-24 mb-16">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate Desk with advisory communication channels banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Client Inbound Channel
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Connect With Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Advisory Partners</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            Receive custom answers to complex queries regarding statutory audit compliance, tactical risk controls, forensic examinations, or international tax grids. Simply initiate your message below.
          </p>
        </div>
      </div>

      {/* Main Two Column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct Practice Contact Information */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[#0B1F3A] tracking-tight">
              Get in Touch Directly
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Our partner desk coordinates directly with executive committees, CFO offices, and company auditors to address strategic governance and statutory queries.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="space-y-4">
            
            <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex items-start space-x-4">
              <div className="bg-amber-500/10 border border-amber-300/10 text-[#D4A017] p-2.5 rounded-lg shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-[#0B1F3A] uppercase tracking-wide mb-1 font-sans">Apex Headquarters</h4>
                <p className="text-slate-600 leading-relaxed font-sans">12th Floor, Broadgate Tower</p>
                <p className="text-slate-600 leading-relaxed font-sans">London, EC2M 2QS, United Kingdom</p>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex items-start space-x-4">
              <div className="bg-amber-500/10 border border-amber-300/10 text-[#D4A017] p-2.5 rounded-lg shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-[#0B1F3A] uppercase tracking-wide mb-1 font-sans">Partner Desk</h4>
                <p className="text-slate-600 leading-relaxed font-sans font-semibold mb-0.5">+44 (0) 20 7456 9000</p>
                <span className="text-[10px] font-mono text-[#D4A017] bg-[#122A47]/10 px-2 py-0.5 rounded inline-block font-bold">
                  Mon - Fri, 08:30 - 18:00 GMT
                </span>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex items-start space-x-4">
              <div className="bg-amber-500/10 border border-amber-300/10 text-[#D4A017] p-2.5 rounded-lg shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-[#0B1F3A] uppercase tracking-wide mb-1 font-sans">Electronic Inbound</h4>
                <p className="text-slate-600 leading-relaxed font-sans font-semibold">partner@apex-advisory.co.uk</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-sans">Expect standard responses within 2 business hours.</p>
              </div>
            </div>

          </div>

          {/* Map Simulation */}
          <div className="bg-[#0B1F3A] text-white rounded-lg p-6 shadow-sm space-y-4 relative overflow-hidden h-40 flex flex-col justify-end">
            <div className="absolute inset-0 bg-slate-900/40 z-0" />
            <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
              <div className="text-center p-4">
                <MapPin className="w-7 h-7 text-[#D4A017] mx-auto mb-1.5 animate-bounce" />
                <span className="block font-serif tracking-wider font-semibold text-xs text-white">Broadgate Tower Area &bull; London</span>
                <span className="text-[9px] font-mono text-slate-300 block mt-0.5">High-Security Executive Vault Zone</span>
              </div>
            </div>
            
            {/* Grid Pattern Effect representing a styled map background */}
            <div className="absolute inset-0 opacity-10 flex flex-wrap gap-1 pointer-events-none">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="w-8 h-8 border border-white/50 shrink-0" />
              ))}
            </div>
          </div>

          <div className="bg-amber-500/5 border border-[#D4A017]/20 rounded-lg p-5 flex items-start space-x-3.5">
            <Info className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-600 leading-relaxed font-sans font-light">
              <strong>Regulatory Notice:</strong> Apex Advisory complies with the Financial Reporting Council (FRC) guidelines. All information submitted triggers high-grade SSL transfer protocols and client communication records remain strictly confidential under GDPR.
            </p>
          </div>

        </div>

        {/* Right Column: Beautiful Single Simple Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-sm">
          
          <div className="border-b border-slate-100 pb-5 mb-6">
            <h3 className="text-lg font-serif font-black text-[#0B1F3A]">
              Send Us a Message
            </h3>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              Complete the simple contact fields below to submit a direct notification draft to our partners.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="send-success"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-center py-10"
              >
                <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-200 mx-auto">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-lg font-serif font-black text-[#0B1F3A]">Message Sent Successfully</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto font-sans">
                    Thank you. Your strategic advisory query has been forwarded directly to the duty partner. We will review details and connect with your representative shortly.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#D4A017] text-white hover:text-[#0B1F3A] transition-colors duration-300 rounded text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="space-y-5 text-xs text-slate-800 text-left"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Elizabeth Vance"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Apex Global Solutions"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                      Direct Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vance@e-corp.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 (0) 7911 123456"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                  </div>

                </div>

                {/* Subject Area */}
                <div className="space-y-1.5">
                  <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                    Preferred Practice Area for Inbound Forwarding <span className="text-amber-600">&bull;&bull;&bull;</span>
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] text-slate-700 transition-colors cursor-pointer"
                  >
                    <option value="Statutory & Assurance Audit">Statutory &amp; Assurance Audit</option>
                    <option value="Internal Audit & Controls">Internal Audit &amp; Risk Controls</option>
                    <option value="Strategic Corporate Tax Planning">Strategic Corporate Tax Planning</option>
                    <option value="Regulatory Reporting Compliance">Regulatory Reporting Compliance</option>
                    <option value="Discreet Forensic Investigation">Discreet Forensic Investigation</option>
                    <option value="General Strategic Inquiry">General Corporate Growth Inquiry</option>
                  </select>
                </div>

                {/* Message Box */}
                <div className="space-y-1.5">
                  <label className="block font-bold text-slate-600 uppercase tracking-widest text-[9px] font-sans">
                    Detailed Advisory Request <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide details about your corporate structure, auditing triggers, strategic timeline, or specific regulatory queries..."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 focus:outline-none focus:border-[#D4A017] leading-relaxed transition-colors font-sans text-xs"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-[#0B1F3A] hover:bg-[#D4A017] text-white hover:text-[#0B1F3A] active:scale-[0.98] transition-all duration-300 rounded font-sans font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 h-12 cursor-pointer shadow-md"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting secure files...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Secure Request</span>
                      </>
                    )}
                  </button>
                </div>

              </motion.form>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
