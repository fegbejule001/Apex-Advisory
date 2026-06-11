import React, { useState, useRef } from "react";
import { jobOpeningsData } from "../data/mockData";
import { JobOpening } from "../types";
import { Award, Briefcase, MapPin, Building, Calendar, Users, Heart, GraduationCap, CheckCircle, Upload, Check, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CareersView() {
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [selectedDept, setSelectedDept] = useState("All");
  const [appModalOpen, setAppModalOpen] = useState(false);
  
  // Application form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [formError, setFormError] = useState("");
  const [successTrackingCode, setSuccessTrackingCode] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const departments = ["All", "Audit & Assurance", "Consulting & Risk"];

  const filteredJobs = selectedDept === "All"
    ? jobOpeningsData
    : jobOpeningsData.filter(j => j.department === selectedDept);

  // File handling
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setFormError("Resume file size must be less than 5MB.");
        return;
      }
      setResumeFile(file);
      setResumeName(file.name);
      setFormError("");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    setFormError("");

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (!file.name.endsWith(".pdf") && !file.name.endsWith(".docx") && !file.name.endsWith(".doc")) {
        setFormError("Only PDF, DOCX, or DOC formats are supported.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormError("File size must be less than 5MB.");
        return;
      }
      setResumeFile(file);
      setResumeName(file.name);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!fullName || !email || !phone) {
      setFormError("Please fill out all primary contact slots.");
      return;
    }
    if (!resumeFile) {
      setFormError("Please upload your professional CV or resume file.");
      return;
    }

    // Save in localStorage simulate HR pipeline
    const trackingCode = `APEX-2026-HR-${Math.floor(1000 + Math.random() * 9000)}`;
    const application = {
      trackingCode,
      jobTitle: activeJob?.title || "General Application",
      fullName,
      email,
      phone,
      coverLetter,
      resumeName,
      submittedAt: new Date().toISOString()
    };

    const currentApps = JSON.parse(localStorage.getItem("apex-applications") || "[]");
    currentApps.push(application);
    localStorage.setItem("apex-applications", JSON.stringify(currentApps));

    setSuccessTrackingCode(trackingCode);
    
    // Clear state
    setFullName("");
    setEmail("");
    setPhone("");
    setCoverLetter("");
    setResumeFile(null);
    setResumeName("");
  };

  return (
    <div id="careers-board-view" className="bg-slate-50 pb-12">
      
      {/* Page Header with background image */}
      <div className="relative bg-[#0B1F3A] text-white overflow-hidden py-20 mb-12">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-25" 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80" 
            alt="Corporate partners dynamic collaboration workspace banner" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030914]/95 via-[#051325]/85 to-[#091b32]/60" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[10px] font-mono uppercase bg-amber-500/10 border border-amber-300/20 text-[#D4A017] px-3 py-1 rounded font-bold tracking-widest block w-max mb-4">
            Join the Elite
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-white font-serif tracking-tight leading-tight mb-4">
            Build Your Career at <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#D4A017] font-medium italic font-serif">Apex Advisory</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-light">
            We cherry-pick licensed auditing partners, risk specialists, and financial tax planners. If you value absolute integrity, professional precision, and strategic impact, preview our active vacancies.
          </p>
        </div>
      </div>

      {/* Culture & Benefits Bento Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 text-xs text-slate-600">
        
        <div className="bg-white p-6 rounded-lg border border-slate-200/60 shadow-sm space-y-3">
          <div className="w-9 h-9 bg-amber-50 rounded flex items-center justify-center text-[#D4A017]">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#0B1F3A] font-serif">Firm Culture</h3>
          <p className="leading-relaxed font-sans">
            A flat administrative model built on reciprocal mentorship. We balance rigid client compliance assurance with continuous personal care.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200/60 shadow-sm space-y-3 font-sans">
          <div className="w-9 h-9 bg-indigo-50 rounded flex items-center justify-center text-indigo-500">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#0B1F3A] font-serif">Professional Care</h3>
          <ul className="space-y-1.5 list-disc list-inside">
            <li>Fully funded professional certifications</li>
            <li>Hybrid / Remote hours flexibility</li>
            <li>Executive healthcare insurance</li>
            <li>Quarterly audit-performance credits</li>
          </ul>
        </div>

        <div className="bg-[#0B1F3A] text-white p-6 rounded-lg shadow-inner space-y-3">
          <div className="w-9 h-9 bg-[#1E3A5F] rounded flex items-center justify-center text-[#D4A017]">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-[#D4A017] font-serif">Partnership Path</h3>
          <p className="leading-relaxed text-slate-300 font-sans">
            A designated career advancement trajectory. Exceptional statutory audit directors are advanced to equity partnership metrics in 5-7 year intervals.
          </p>
        </div>

      </div>

      {/* Jobs section filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex items-center space-x-3 border-b border-slate-200 pb-3">
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide transition-all border-b-2 -mb-[14px] cursor-pointer
                ${selectedDept === dept 
                  ? "text-[#0B1F3A] border-[#D4A017]" 
                  : "text-slate-400 border-transparent hover:text-slate-700"}`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs split screen container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        
        {/* Jobs list left */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Available Vacancies</h3>
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setActiveJob(job)}
              className={`bg-white rounded-lg p-5 border cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md
                ${activeJob?.id === job.id 
                  ? "border-[#D4A017] ring-1 ring-[#D4A017]/20" 
                  : "border-slate-200 hover:border-slate-300"}`}
            >
              <div className="space-y-3 text-xs text-slate-500">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0B1F3A] text-sm">{job.title}</span>
                  <span className="text-[9px] font-mono font-bold uppercase bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded leading-none">
                    {job.type}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px]">
                  <span className="flex items-center gap-1"><Building className="w-3.5 h-3.5 text-[#D4A017]" /> {job.department}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#D4A017]" /> {job.location}</span>
                </div>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <p className="text-xs text-slate-400 italic">No job openings are currently published for this practice sector. Check back or submit a general application query.</p>
          )}
        </div>

        {/* Detailed job descriptions right */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8 shadow-sm min-h-[450px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            {activeJob ? (
              <motion.div
                key={activeJob.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="space-y-6"
              >
                {/* Meta Header */}
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-mono uppercase bg-[#1E3A5F] text-white px-2.5 py-0.5 rounded font-bold tracking-wider">
                    {activeJob.experienceLevel}
                  </span>
                  <h2 className="text-lg sm:text-xl font-serif font-black text-[#0B1F3A] mt-2.5 leading-snug">{activeJob.title}</h2>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">Practice Branch: {activeJob.department} &bull; Work Model: {activeJob.location}</p>
                </div>

                {/* Scope Description */}
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 font-mono">Vacancy Overview</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans bg-slate-50 p-4 rounded border border-slate-100">{activeJob.description}</p>
                </div>

                {/* Qualifications & Responsibilities bullet blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600 font-sans">
                  
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-[#0B1F3A] uppercase tracking-wider font-mono flex items-center gap-1">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" /> Practice Responsibilities
                    </h4>
                    <ul className="space-y-1.5 list-disc list-inside">
                      {activeJob.responsibilities.map((resp, i) => (
                        <li key={i} className="leading-relaxed">&bull; {resp}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-[#0B1F3A] uppercase tracking-wider font-mono flex items-center gap-1">
                      <GraduationCap className="w-4 h-4 text-[#D4A017] shrink-0" /> Experience Requirements
                    </h4>
                    <ul className="space-y-1.5 list-disc list-inside">
                      {activeJob.requirements.map((req, i) => (
                        <li key={i} className="leading-relaxed">&bull; {req}</li>
                      ))}
                    </ul>
                  </div>

                </div>

                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-[11px] text-slate-400">
                    * Applications processed in accordance with strict UK equal opportunities guidelines.
                  </div>
                  <button
                    onClick={() => {
                      setFormError("");
                      setSuccessTrackingCode(null);
                      setAppModalOpen(true);
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-[#0B1F3A] text-white hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors rounded text-xs font-sans uppercase font-bold tracking-wider shrink-0"
                  >
                    Apply for this opening
                  </button>
                </div>

              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-20 italic text-slate-400 space-y-2 flex-1">
                <Briefcase className="w-8 h-8 text-slate-300 animate-pulse" />
                <p>Select a job opening on the left to review the full details and submit your application.</p>
              </div>
            )}
          </AnimatePresence>

        </div>

      </div>

      {/* HR Submission Modal */}
      <AnimatePresence>
        {appModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-[#D4A017]/35 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => {
                  setAppModalOpen(false);
                  setSuccessTrackingCode(null);
                }}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 border border-slate-100 text-lg font-bold"
              >
                &times;
              </button>

              <div className="space-y-5">
                <div className="border-b border-slate-100 pb-3">
                  <span className="text-[9px] font-mono text-[#D4A017] bg-[#0B1F3A] px-2.5 py-0.5 rounded font-bold uppercase">Apex Careers Office</span>
                  <h3 className="text-base font-bold text-[#0B1F3A] font-serif mt-1">Submit Application:</h3>
                  <p className="text-xs font-semibold text-slate-500">{activeJob?.title || "General Advisory Practitioner"}</p>
                </div>

                {successTrackingCode ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-200 mx-auto">
                      <Check className="w-6 h-6 stroke-[3]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-[#0B1F3A]">Application Submitted Successfully</h4>
                      <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                        Your professional profile has been saved into our recruiting records. We will review files within 3 working days.
                      </p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded border border-slate-200/60 inline-block">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">HR Tracking Code</span>
                      <strong className="text-sm font-mono text-[#0B1F3A] tracking-wider block mt-0.5">{successTrackingCode}</strong>
                    </div>
                    <button
                      onClick={() => {
                        setAppModalOpen(false);
                        setSuccessTrackingCode(null);
                      }}
                      className="w-full py-2 bg-[#0B1F3A] text-white hover:bg-[#D4A017] hover:text-[#0B1F3A] transition-colors rounded text-xs uppercase font-bold tracking-wider"
                    >
                      Acknowledge &amp; Return
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4 text-xs text-slate-800">
                    
                    <div className="space-y-1">
                      <label className="block font-bold text-slate-600 uppercase tracking-wider text-[10px]">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Marcus Jenkins"
                        className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 focus:outline-none focus:border-[#D4A017]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="block font-bold text-slate-600 uppercase tracking-wider text-[10px]">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="m.jenkins@consultant.co.uk"
                          className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 focus:outline-none focus:border-[#D4A017]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block font-bold text-slate-600 uppercase tracking-wider text-[10px]">Phone Number</label>
                        <input 
                          type="tel" 
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+44 (0) 7911 123456"
                          className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 focus:outline-none focus:border-[#D4A017]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block font-bold text-slate-600 uppercase tracking-wider text-[10px]">Cover Letter Cover</label>
                      <textarea 
                        rows={3}
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        placeholder="State your background in Statutory IFRS Auditing or Enterprise Risk controls..."
                        className="w-full bg-slate-50 border border-slate-300 rounded p-2.5 focus:outline-none focus:border-[#D4A017]"
                      />
                    </div>

                    {/* Integrated Drag & Drop File upload widget */}
                    <div className="space-y-1">
                      <span className="block font-bold text-slate-600 uppercase tracking-wider text-[10px] mb-1">
                        Upload Professional Resume (PDF, DOCX)
                      </span>
                      
                      <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={triggerFileInput}
                        className={`border-2 border-dashed rounded-lg p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2
                          ${isDragOver 
                            ? "border-[#D4A017] bg-amber-500/5 ring-1 ring-[#D4A017]/20" 
                            : resumeFile 
                              ? "border-emerald-500 bg-emerald-500/5" 
                              : "border-slate-300 bg-slate-50 hover:bg-slate-100"}`}
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept=".pdf,.docx,.doc"
                          className="hidden" or trigger
                        />

                        {resumeFile ? (
                          <>
                            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                              <Check className="w-5 h-5 stroke-[2.5]" />
                            </div>
                            <div>
                              <p className="text-emerald-700 font-bold max-w-xs truncate mx-auto text-xs">{resumeName}</p>
                              <p className="text-[10px] text-slate-400 font-mono">{(resumeFile.size / 1024).toFixed(1)} KB &bull; PDF Resume Uploaded</p>
                            </div>
                            <span className="text-[9px] font-mono text-[#0B1F3A] bg-amber-100 px-2.5 py-1 rounded inline-block">Click here to swap resume</span>
                          </>
                        ) : (
                          <>
                            <div className="w-10 h-10 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center">
                              <Upload className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-slate-600 font-semibold leading-relaxed">Drag &amp; drop PDF resume file here</p>
                              <p className="text-[10px] text-slate-400 font-sans mt-0.5">or click to browse local folders (Max File Size: 5MB)</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    {formError && (
                      <div className="flex items-center space-x-1.5 text-xs text-red-600 bg-red-50 p-2.5 border border-red-200 rounded">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 bg-[#0B1F3A] hover:bg-[#D4A017] text-white hover:text-[#0B1F3A] transition-colors rounded text-xs font-sans font-bold uppercase tracking-wider"
                      >
                        Submit Secure Application file
                      </button>
                    </div>

                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
