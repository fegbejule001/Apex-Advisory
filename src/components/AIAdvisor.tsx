import React, { useState, useEffect, useRef } from "react";
import { Send, User, Bot, HelpCircle, Laptop, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  suggestions?: { text: string; actionText: string }[];
}

interface AIAdvisorProps {
  onPreFillAndGo: (text: string) => void;
  onClose?: () => void;
}

export default function AIAdvisor({ onPreFillAndGo, onClose }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      text: "Welcome to Apex Advisory. I am your Virtual Statutory Compliance & Regulatory Risk Counselor. State your industry and primary compliance concern, or click any common practice prompt below:",
      suggestions: [
        { text: "How to prepare for Statutory Audits?", actionText: "statutory-audit" },
        { text: "Do we need Transfer Pricing tax checks?", actionText: "transfer-pricing" },
        { text: "Setup proper Internal Controls?", actionText: "internal-controls" },
        { text: "Recovering wire diverted corporate assets?", actionText: "asset-diversion" }
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate smart corporate response based on keywords
    setTimeout(() => {
      let responseText = "";
      let responseSugs: { text: string; actionText: string }[] = [];
      const inputLower = text.toLowerCase();

      if (inputLower.includes("statutory") || inputLower.includes("audit") || inputLower.includes("statutory-audit")) {
        responseText = "Statutory Audits require rigorous baseline verifications. To ensure a pristine filing process:\n1. Reconcile all outstanding inter-company balances.\n2. Standardize change-log tracking on ledger adjustments.\n3. Make sure all asset depreciation records are calculated under IFRS standard rules.\n\nApex Advisory partners directly with corporate finance departments to pre-audit files, ensuring zero regulatory triggers.";
        responseSugs = [{ text: "Schedule Statutory Pre-Audit Review", actionText: "Inquiry: Initiate a pre-audit statutory corporate review." }];
      } else if (inputLower.includes("pricing") || inputLower.includes("tax") || inputLower.includes("transfer-pricing")) {
        responseText = "Cross-border operations and transfer pricing represent high-priority audit triggers for global tax regulators. You must document that all associated company sales are conducted at an independent arm's length valuation. We configure robust transfer-pricing documentation files to protect companies during agency inspections.";
        responseSugs = [{ text: "Request Strategic Tax Planning Session", actionText: "Inquiry: Review cross-border transfer pricing policies and corporate tax structuring." }];
      } else if (inputLower.includes("controls") || inputLower.includes("internal") || inputLower.includes("internal-controls")) {
        responseText = "Strong internal controls are essential to prevent accounting errors and protect assets. We recommend:\n1. Establishing strict segregation of financial approval duties.\n2. Deploying automated reconciliations on key general accounts.\n3. Running annual mock stress tests on corporate digital systems.\n\nWe design customized internal control safety guidelines matching FRC codes.";
        responseSugs = [{ text: "Coordinate Internal Controls Audit", actionText: "Inquiry: Design and stress-test our firm's internal controls and operating procedures." }];
      } else if (inputLower.includes("divert") || inputLower.includes("fraud") || inputLower.includes("embezzle") || inputLower.includes("asset-diversion")) {
        responseText = "Discretion and speed are critical in forensic audits. If you detect asset diversion:\n1. Isolate the affected ledger and freeze associated payment systems.\n2. Do NOT alert involved suspects as this can lead to record destruction.\n3. Engage licensed forensic examiners immediately to build court-admissible trails.\n\nElena Rostova's forensic response team secures evidence while maintaining absolute confidentiality.";
        responseSugs = [{ text: "Initiate Discreet Forensic Advice", actionText: "Inquiry: Urgently consult on potential ledger irregularities and forensic asset tracing." }];
      } else {
        responseText = "Understood. Our principal statutory compliance and corporate advisory team handles multi-jurisdictional statutory audits, financial process reviews, corporate tax planning, and forensic audits.\n\nI recommend we coordinate a formal scoping session with a regional partner to discuss your exact requirements.";
        responseSugs = [{ text: "Book Partner Scoping Session", actionText: `Inquiry: General scoping review. Reference user notes: "${text}"` }];
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: responseText,
          suggestions: responseSugs
        }
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="bg-[#0B1F3A] border border-[#1E3A5F] rounded-lg shadow-2xl h-[500px] flex flex-col justify-between overflow-hidden text-xs text-white">
      
      {/* Header Panel */}
      <div className="bg-gradient-to-r from-[#0B1F3A] to-[#122A47] px-4 py-3.5 border-b border-[#1E3A5F] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 bg-[#D4A017] rounded-full text-[#0B1F3A] flex items-center justify-center font-bold text-xs">
            <Bot className="w-4 h-4 stroke-[2]" />
          </div>
          <div>
            <span className="font-bold text-slate-100 block tracking-wide">Apex Virtual AI Advisor</span>
            <span className="text-[9px] text-slate-400 font-mono tracking-wider block">Compliance &amp; Assurance Copilot</span>
          </div>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white font-bold text-sm"
          >
            &times;
          </button>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#081526]/80 selection:bg-slate-700">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-start space-x-2.5 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
          >
            
            <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border shrink-0 mt-0.5
              ${msg.sender === "user" 
                ? "bg-[#1E3A5F] text-[#D4A017] border-[#1E3A5F]/50" 
                : "bg-amber-500/10 text-[#D4A017] border-[#D4A017]/20"}`}
            >
              {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            <div className={`max-w-[85%] rounded-lg p-3 space-y-3 leading-normal font-sans
              ${msg.sender === "user"
                ? "bg-[#1E3A5F] text-slate-100 border border-slate-700/30"
                : "bg-white/5 text-slate-200 border border-slate-800"}`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>

              {/* Inline Suggestions Toggles */}
              {msg.suggestions && msg.suggestions.length > 0 && (
                <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-800/60 font-mono">
                  {msg.suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        if (msg.id === "init") {
                          handleSend(sug.text);
                        } else {
                          onPreFillAndGo(sug.actionText);
                        }
                      }}
                      className="text-left w-full p-2 bg-slate-800/40 hover:bg-slate-700/50 hover:text-white text-slate-300 rounded border border-slate-800 text-[10px] tracking-wide transition-all inline-flex items-center justify-between"
                    >
                      <span>{sug.text}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4A017] shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              )}

            </div>

          </div>
        ))}

        {/* Typing Placeholder */}
        {isTyping && (
          <div className="flex items-start space-x-2.5">
            <div className="w-6.5 h-6.5 rounded-full bg-slate-800 text-slate-500 border border-slate-750 flex items-center justify-center shrink-0 mt-0.5">
              <Bot className="w-3.5 h-3.5 animate-pulse" />
            </div>
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-800 text-slate-400 font-mono">
              <span className="animate-pulse">Practitioner drafting response...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input panel Form */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
        className="p-3 bg-gradient-to-t from-[#051121] to-[#0B1F3A] border-t border-[#1E3A5F] flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="State your compliance concern (e.g. internal controls, tax VAT)..."
          className="flex-1 bg-[#081526] border border-[#1E3A5F] rounded py-2.5 px-3 focus:outline-none focus:border-[#D4A017] text-slate-200 placeholder-slate-500"
        />
        <button
          type="submit"
          className="p-2.5 bg-[#D4A017] text-[#0B1F3A] rounded hover:bg-white transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 fill-current" />
        </button>
      </form>

    </div>
  );
}
