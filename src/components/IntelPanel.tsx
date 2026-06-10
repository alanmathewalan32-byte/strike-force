import { useState, useEffect } from "react";
import { Shield, Users, Timer, Sparkles, Send, Terminal, TrendingUp, AlertTriangle } from "lucide-react";
import { UserProfile } from "../types";

interface IntelPanelProps {
  userProfile: UserProfile;
  setActiveTab: (tab: string) => void;
}

export default function IntelPanel({ userProfile, setActiveTab }: IntelPanelProps) {
  const [patchTime, setPatchTime] = useState({ hours: 2, minutes: 44, seconds: 12 });
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);

  // Pre-configured intelligence prompt buttons to facilitate quick exploration
  const quickPrompts = [
    { label: "Analyze Sector 7-G Threats", query: "Give me an urgent tactical status report of the anomalous readings in Sector 7-G." },
    { label: "Weapon Synergy Advice", query: "What is the optimal attachment setup for close-quarter cyber hacking environments?" },
    { label: "Rogue Sentinels Status", query: "Report on the rogue Spectre heavy assault sentinel guards deployment." },
  ];

  // Countdown timer effect matching mock updates of "02H 44M" with actual countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setPatchTime((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 2, minutes: 44, seconds: 0 }; // Loop backend
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleQueryAi = async (textToSend: string) => {
    const finalQuery = textToSend || aiQuery;
    if (!finalQuery.trim()) return;

    setLoadingAi(true);
    setAiResponse("");

    try {
      const response = await fetch("/api/tactical-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: finalQuery,
          context: `User Call sign: ${userProfile.callsign}, Level: ${userProfile.level}, Selected Role: ${userProfile.role}, Is Registered: ${userProfile.isRegistered}`,
        }),
      });

      const data = await response.json();
      setAiResponse(data.text);
    } catch (err) {
      setAiResponse("[COMMUNICATION GLITCH] Failed to establish connection with Strike Force orbital satellite node. Core offline.");
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-1 pb-12" id="tactical-intel-panel">
      {/* Intro section resembling picture top card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Featured Left Card: "Neural Link Established" */}
        <div className="lg:col-span-8 group relative overflow-hidden border border-outline-cyber/30 bg-surface-cyber-lowest min-h-[380px] flex flex-col justify-end p-8 md:p-12">
          {/* Gritty tactical HUD pattern overlays */}
          <div className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-35 transition-transform duration-700 group-hover:scale-[1.03]"
               style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAxUGQ2oeKgAca_j7w21YsxhPV2nYFcHXL0PpduTyAYIblqQD0DIHsycXX2hrWzbcW-diCG1ocaxfIpkSet2pjXagPxgFOzCPxTAjA6m6JHJo7b-onuomJSmzDuOS1s5skU9QYlcdlKcKZnvUPKNgXlvyD9JnKS7xItKa9_NvdsVH7oQjYT6WETqRTt2zOdf7lfAujyTV6zx7uD6dt-iVc7qU0BL7Md2-p7IqTuFz9Fs4e4KpEpEyVRxV6nahxypns_XLu9dIEPMGc')` }}>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
          
          <div className="relative z-20 space-y-4">
            <span className="font-mono text-xs text-primary-cyber uppercase tracking-[0.2em] font-medium inline-block px-3 py-1 bg-primary-cyber/10 border-l border-primary-cyber">
              [ SYSTEM_STATUS: ONLINE ]
            </span>
            <h3 className="font-display text-4xl md:text-5xl text-white uppercase leading-none tracking-tight">
              Neural Link Established
            </h3>
            <p className="text-secondary-cyber font-sans text-sm md:text-base max-w-xl leading-relaxed">
              Engage in high-fidelity combat synchronization with experimental squad mechanics and zero-latency neural feedback loops. Mainframe online.
            </p>
          </div>
        </div>

        {/* Live Operations & Stats Right Modules */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Operations Parameters Board */}
          <div className="flex-1 bg-surface-cyber border border-outline-cyber/20 p-6 md:p-8 relative overflow-hidden">
            <div className="absolute -right-8 -top-8 text-white opacity-[0.03] pointer-events-none select-none">
              <Shield className="w-40 h-40" />
            </div>
            
            <h4 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest mb-6 font-semibold flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5" /> LIVE OPERATIONS
            </h4>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-outline-cyber/20 pb-2 border-dashed">
                <span className="font-mono text-xs text-secondary-cyber uppercase flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-primary-cyber/70" /> SERVERS
                </span>
                <span className="font-mono text-sm text-primary-cyber font-bold tracking-widest animate-pulse">
                  STABLE
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-cyber/20 pb-2 border-dashed">
                <span className="font-mono text-xs text-secondary-cyber uppercase flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-primary-cyber/70" /> PARTICIPANTS
                </span>
                <span className="font-mono text-sm text-white font-bold">
                  42,891
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-cyber/20 pb-2 border-dashed">
                <span className="font-mono text-xs text-secondary-cyber uppercase flex items-center gap-2">
                  <Timer className="w-3.5 h-3.5 text-primary-cyber/70" /> UPCOMING PATCH
                </span>
                <span className="font-mono text-sm text-white font-bold tracking-widest">
                  {String(patchTime.hours).padStart(2, '0')}H {String(patchTime.minutes).padStart(2, '0')}M {String(patchTime.seconds).padStart(2, '0')}S
                </span>
              </div>
            </div>
          </div>

          {/* Active Bounty banner card */}
          <div className="flex items-center justify-between bg-primary-container-cyber/90 hover:bg-primary-container-cyber text-white p-6 asymmetric-clip transition-all cursor-pointer">
            <div className="flex flex-col">
              <span className="font-mono text-[9px] uppercase tracking-wider text-white/80">
                ACTIVE BOUNTY EXECUTING
              </span>
              <span className="font-display text-2xl md:text-3xl text-white uppercase tracking-tight">
                SECTOR 7-G
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/95 tracking-widest">90% EXHAUSTED</span>
              <TrendingUp className="w-8 h-8 text-white stroke-2 animate-bounce" />
            </div>
          </div>

        </div>
      </div>

      {/* Cyber AI Tactical Intelligence Core */}
      <div className="border border-outline-cyber/30 bg-surface-cyber p-6 md:p-8 rounded-sm space-y-6" id="gemini-ai-terminal">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-cyber/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-cyber/10 border border-primary-cyber flex items-center justify-center animate-pulse">
              <Sparkles className="w-5 h-5 text-primary-cyber" />
            </div>
            <div>
              <h4 className="font-mono text-[13px] text-white uppercase font-bold tracking-widest">
                GEMINI TACTICAL INTEGRATOR
              </h4>
              <p className="text-[10px] font-mono text-secondary-cyber uppercase">
                Zero-Latency Synaptic Support Connection Established
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 border border-emerald-500/20 uppercase rounded-sm self-start sm:self-center">
            Link Operational
          </span>
        </div>

        {/* AI Answer Terminal display block */}
        <div className="p-5 bg-black rounded-sm border border-outline-cyber/15 font-mono text-xs text-gray-300 min-h-[140px] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-3 top-3 text-[9px] text-primary-cyber select-none uppercase font-bold opacity-30">
            Satellite Link telemetry // Node 2026
          </div>
          
          <div className="space-y-4">
            {aiResponse ? (
              <div className="space-y-2 whitespace-pre-wrap leading-relaxed text-secondary-cyber border-l-2 border-primary-cyber pl-3 py-1">
                {aiResponse}
              </div>
            ) : loadingAi ? (
              <div className="flex items-center gap-3 text-primary-cyber py-4 animate-pulse">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-cyber opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-cyber"></span>
                </span>
                <span>DECRYPTING COMBAT STREAMS & COMPILING INTEL BRIEF...</span>
              </div>
            ) : (
              <span className="text-gray-500 italic block py-4">
                Command Terminal ready. Select an assessment protocol below or type custom tactical parameters.
              </span>
            )}
          </div>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          {/* Quick inquiries triggers */}
          <div className="flex flex-wrap gap-2.5">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                disabled={loadingAi}
                onClick={() => handleQueryAi(p.query)}
                className="font-mono text-[10.5px] border border-outline-cyber/20 hover:border-primary-cyber/60 text-secondary-cyber hover:text-white px-3 py-1.5 bg-surface-cyber-lowest rounded-sm transition-all text-left truncate max-w-sm disabled:opacity-50"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Prompt Entry Input */}
          <div className="flex items-center gap-2 bg-surface-cyber-lowest rounded-sm border border-outline-cyber/30 p-1.5 focus-within:border-primary-cyber/60 transition-all">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleQueryAi("")}
              disabled={loadingAi}
              placeholder="ENTER CRITICAL COMM INQUIRY / ENCRYPTED INSTRUCTIONS..."
              className="flex-1 bg-transparent border-0 outline-none focus:outline-none focus:ring-0 text-white font-mono text-xs px-3 py-2 disabled:opacity-50"
            />
            <button
              onClick={() => handleQueryAi("")}
              disabled={loadingAi || !aiQuery.trim()}
              className="bg-primary-cyber/15 hover:bg-primary-cyber/25 text-primary-cyber border border-primary-cyber/35 px-4 py-2 rounded-sm font-mono text-xs uppercase flex items-center gap-2 transition-all disabled:opacity-30 cursor-pointer"
            >
              <span>Transmit</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sub menu action links module cards resembling bottom mockup cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        
        {/* Tactical Arsenal Card */}
        <div 
          onClick={() => setActiveTab("arsenal")}
          className="bg-surface-cyber border border-outline-cyber/25 p-8 rounded-sm group hover:border-primary-cyber transition-all duration-300 cursor-pointer"
        >
          <div className="w-12 h-12 bg-white/5 border border-outline-cyber/20 flex items-center justify-center mb-6 rounded-sm group-hover:bg-primary-cyber/15 transition-colors">
            <Terminal className="text-primary-cyber w-5 h-5" />
          </div>
          <h4 className="font-display text-2xl text-white uppercase mb-2">Tactical Arsenal</h4>
          <p className="text-secondary-cyber text-xs leading-relaxed mb-6">
            Customize over 100+ kinetic and energy-based armaments with modular attachments. Lock in weapons payload.
          </p>
          <span className="font-mono text-xs text-primary-cyber uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-1.5 transition-transform">
            Configure Loadout <span className="font-sans">→</span>
          </span>
        </div>

        {/* Deep Vision Card */}
        <div 
          onClick={() => setActiveTab("deepvision")}
          className="bg-surface-cyber border border-outline-cyber/25 p-8 rounded-sm group hover:border-electric-blue transition-all duration-300 cursor-pointer"
        >
          <div className="w-12 h-12 bg-white/5 border border-outline-cyber/20 flex items-center justify-center mb-6 rounded-sm group-hover:bg-electric-blue/15 transition-colors">
            <Sparkles className="text-electric-blue w-5 h-5" />
          </div>
          <h4 className="font-display text-2xl text-white uppercase mb-2">Deep Vision</h4>
          <p className="text-secondary-cyber text-xs leading-relaxed mb-6">
            Utilize thermal, sonic, and electromagnetic spectrums to hunt your targets across the combat sprawl.
          </p>
          <span className="font-mono text-xs text-electric-blue uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-1.5 transition-transform">
            Calibrate Sensors <span className="font-sans">→</span>
          </span>
        </div>

        {/* Record Replay Card */}
        <div 
          onClick={() => setActiveTab("archives")}
          className="bg-surface-cyber border border-outline-cyber/25 p-8 rounded-sm group hover:border-white transition-all duration-300 cursor-pointer"
        >
          <div className="w-12 h-12 bg-white/5 border border-outline-cyber/20 flex items-center justify-center mb-6 rounded-sm group-hover:bg-white/10 transition-colors">
            <Shield className="text-white w-5 h-5" />
          </div>
          <h4 className="font-display text-2xl text-white uppercase mb-2">Record Replay</h4>
          <p className="text-secondary-cyber text-xs leading-relaxed mb-6">
            Frame-by-frame breakdown of every skirmish with cinematic camera feedback and sector logs telemetry.
          </p>
          <span className="font-mono text-xs text-white uppercase tracking-widest flex items-center gap-2 group-hover:translate-x-1.5 transition-transform">
            Access Archives <span className="font-sans">→</span>
          </span>
        </div>

      </div>

    </div>
  );
}
