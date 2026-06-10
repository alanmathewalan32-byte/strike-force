import React, { useState } from "react";
import { Shield, Sparkles, X, Terminal, CheckCircle, Cpu, Crosshair, Zap, Award } from "lucide-react";
import { UserProfile } from "../types";

interface JoinSystemModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  setUserProfile: (profile: UserProfile) => void;
}

export default function JoinSystemModal({
  isOpen,
  onClose,
  userProfile,
  setUserProfile,
}: JoinSystemModalProps) {
  const [callsign, setCallsign] = useState(userProfile.callsign || "SPECTRE_RECON_ALPHA");
  const [email, setEmail] = useState(userProfile.email || "");
  const [role, setRole] = useState<UserProfile["role"]>(userProfile.role || "SPECTRE");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !callsign.trim()) return;

    setSubmitting(true);
    
    // Cybernetic authentication sequence delay
    setTimeout(() => {
      setUserProfile({
        callsign: callsign.toUpperCase(),
        email: email.trim(),
        role,
        level: 1,
        xp: 150,
        unlockedBadges: ["COMMENCEMENT_BADGE", `${role}_TACTICAL_CERT`],
        isRegistered: true,
      });

      setSubmitting(false);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div 
        className="w-full max-w-lg bg-surface-cyber border border-outline-cyber p-6 md:p-8 relative overflow-hidden rounded-sm space-y-6"
        id="cyber-authentication-modal"
      >
        {/* HUD Glitch line decorations */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container-cyber via-primary-cyber to-electric-blue"></div>
        
        {/* Close Button Trigger */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4 animate-fade-in font-mono">
            <CheckCircle className="w-16 h-16 text-primary-cyber mx-auto animate-pulse" />
            <h3 className="font-display text-2xl text-white uppercase tracking-tight">
              NEURAL SECURITY CODE GENERATED!
            </h3>
            <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed">
              Call sign [ <span className="text-primary-cyber font-bold">{callsign.toUpperCase()}</span> ] registered to server node security list. Decryption authorization tokens successfully mapped.
            </p>
            <div className="text-[10px] text-gray-600">
              HASH MAP REGISTERED: sha256_b39d10e...
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Modal Title */}
            <div className="space-y-1">
              <h3 className="font-display text-2xl text-white uppercase tracking-tight flex items-center gap-2">
                <Terminal className="text-primary-cyber w-5 h-5 animate-pulse" /> AUTHORIZE SYSTEM LINK
              </h3>
              <p className="font-mono text-[10.5px] text-gray-500 uppercase tracking-widest">
                Deploy credentials to compile custom certified warfare profiles
              </p>
            </div>

            <div className="space-y-4 font-mono text-xs text-secondary-cyber">
              {/* Callsign codename field */}
              <div className="space-y-1.5 animate-fade-in">
                <label className="text-[10px] text-primary-cyber font-bold uppercase tracking-widest block">
                  Codenamed Callsign
                </label>
                <input
                  type="text"
                  required
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  placeholder="GHOST_APEX_ALPHA"
                  className="w-full bg-surface-cyber-lowest border border-outline-cyber/30 focus:border-primary-cyber/60 rounded-sm p-3 outline-none text-white font-mono text-xs"
                />
              </div>

              {/* Email address field */}
              <div className="space-y-1.5 animate-fade-in">
                <label className="text-[10px] text-primary-cyber font-bold uppercase tracking-widest block">
                  Encrypted Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="CLASSIFIED_EMAIL@SECURE_GRID.COM"
                  className="w-full bg-surface-cyber-lowest border border-outline-cyber/30 focus:border-primary-cyber/60 rounded-sm p-3 outline-none text-white font-mono text-xs"
                />
              </div>

              {/* Specialization faction / roles sector selection */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest block font-bold">
                  Specialized Warfare Role Class
                </label>
                
                <div className="grid grid-cols-2 gap-3 text-[10.5px]">
                  
                  {/* Recon */}
                  <div 
                    onClick={() => setRole("RECON")}
                    className={`p-3 border rounded-sm flex items-center gap-2.5 cursor-pointer transition-all ${
                      role === "RECON" 
                        ? "border-primary-cyber bg-primary-cyber/15 text-white" 
                        : "border-outline-cyber/15 hover:border-outline-cyber/35 bg-surface-cyber-lowest text-gray-500"
                    }`}
                  >
                    <Crosshair className="w-4 h-4 shrink-0 text-primary-cyber" />
                    <div>
                      <div className="font-bold uppercase">Recon Class</div>
                      <span className="text-[8.5px] text-gray-500 uppercase">Long-range Sniper</span>
                    </div>
                  </div>

                  {/* Heavy */}
                  <div 
                    onClick={() => setRole("HEAVY")}
                    className={`p-3 border rounded-sm flex items-center gap-2.5 cursor-pointer transition-all ${
                      role === "HEAVY" 
                        ? "border-primary-cyber bg-primary-cyber/15 text-white" 
                        : "border-outline-cyber/15 hover:border-outline-cyber/35 bg-surface-cyber-lowest text-gray-500"
                    }`}
                  >
                    <Shield className="w-4 h-4 shrink-0 text-primary-cyber" />
                    <div>
                      <div className="font-bold uppercase">Heavy Armor</div>
                      <span className="text-[8.5px] text-gray-500 uppercase">Suppressing Defense</span>
                    </div>
                  </div>

                  {/* Spectre */}
                  <div 
                    onClick={() => setRole("SPECTRE")}
                    className={`p-3 border rounded-sm flex items-center gap-2.5 cursor-pointer transition-all ${
                      role === "SPECTRE" 
                        ? "border-primary-cyber bg-primary-cyber/15 text-white" 
                        : "border-outline-cyber/15 hover:border-outline-cyber/35 bg-surface-cyber-lowest text-gray-500"
                    }`}
                  >
                    <Cpu className="w-4 h-4 shrink-0 text-primary-cyber" />
                    <div>
                      <div className="font-bold uppercase">Spectre Cyber</div>
                      <span className="text-[8.5px] text-gray-500 uppercase">Intel Network Hacker</span>
                    </div>
                  </div>

                  {/* Demo */}
                  <div 
                    onClick={() => setRole("DEMO")}
                    className={`p-3 border rounded-sm flex items-center gap-2.5 cursor-pointer transition-all ${
                      role === "DEMO" 
                        ? "border-primary-cyber bg-primary-cyber/15 text-white" 
                        : "border-outline-cyber/15 hover:border-outline-cyber/35 bg-surface-cyber-lowest text-gray-500"
                    }`}
                  >
                    <Zap className="w-4 h-4 shrink-0 text-primary-cyber" />
                    <div>
                      <div className="font-bold uppercase">Demo Explosions</div>
                      <span className="text-[8.5px] text-gray-500 uppercase">Mainframe Demolitions</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Submit Action Block */}
            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="bg-primary-container-cyber hover:bg-white hover:text-black text-white font-mono text-xs uppercase px-10 py-4.5 asymmetric-clip w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all duration-150"
              >
                {submitting ? (
                  <>COMPILES MATRIX SYSTEMS...</>
                ) : (
                  <>SUBMIT SECURITY ENROLLMENT</>
                )}
              </button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}
