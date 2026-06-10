import React, { useState, useEffect } from "react";
import { Terminal, Shield, Zap, RefreshCw, Send, CheckCircle, Info, Menu, Play, Eye } from "lucide-react";
import TopBar from "./components/TopBar";
import IntelPanel from "./components/IntelPanel";
import ArsenalPanel from "./components/ArsenalPanel";
import DeepVisionPanel from "./components/DeepVisionPanel";
import ArchivesPanel from "./components/ArchivesPanel";
import JoinSystemModal from "./components/JoinSystemModal";
import { UserProfile } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("intel");
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  
  // Local persistent state for user profiles
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const cached = localStorage.getItem("sf_user_profile");
    return cached
      ? JSON.parse(cached)
      : {
          callsign: "SPECTRE_RECON_ALPHA",
          email: "",
          role: "SPECTRE",
          level: 4,
          xp: 820,
          unlockedBadges: ["INITIAL_SYNAPSE_LINKED"],
          isRegistered: false,
        };
  });

  // Local persistent state for custom loadouts
  const [activeWeapon, setActiveWeapon] = useState<any>(() => {
    const cached = localStorage.getItem("sf_custom_weapon");
    return cached ? JSON.parse(cached) : null;
  });

  useEffect(() => {
    localStorage.setItem("sf_user_profile", JSON.stringify(userProfile));
  }, [userProfile]);

  const handleSetProfileWeapon = (weaponConfig: any) => {
    setActiveWeapon(weaponConfig);
    localStorage.setItem("sf_custom_weapon", JSON.stringify(weaponConfig));
  };

  // Quick CTA footer email signup validator
  const [ctaEmail, setCtaEmail] = useState("");
  const [ctaSuccess, setCtaSuccess] = useState(false);

  const handleCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ctaEmail.trim()) return;

    setUserProfile((prev) => ({
      ...prev,
      email: ctaEmail,
      isRegistered: true,
      level: prev.level + 1,
    }));

    setCtaSuccess(true);
    setTimeout(() => {
      setCtaSuccess(false);
      setCtaEmail("");
    }, 3000);
  };

  return (
    <div className="bg-cyber min-h-screen text-on-background font-sans selection:bg-primary-cyber selection:text-black overflow-x-hidden relative flex flex-col justify-between">
      {/* Dynamic Cyber Scan Overlay effects */}
      <div className="noise-overlay" />
      <div className="scanline" />

      {/* Top Header App Bar */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={userProfile}
        setLoginModalOpen={setLoginModalOpen}
      />

      {/* Primary Main Content Area */}
      <main className="relative z-25 flex-1 pt-24 pb-12">
        {activeTab === "intel" ? (
          <div className="space-y-12">
            
            {/* High Impact Cinematic Hero Section */}
            <section className="relative w-full h-[760px] md:h-[820px] flex items-center overflow-hidden">
              {/* Back armored soldier backdrop */}
              <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <img
                  className="w-full h-full object-cover grayscale opacity-55 saturate-125 md:object-center"
                  alt="Armored Soldier Backdrop"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAKiB4NtYzuxjW5l2oY2So1ekEfINvrHChoojlvE5bQTsA26YGrFJbJ6MKw_HCakS1_39CId7HiuSWiBrVXHOfpwOHvZXG_naHzhM7QXW5l9pPr3jI9-nzWd5RK9GlXaT2t5Y8EdkdRppVWmITanURO9mT_ibPFOlA7NsjalcstuasqzHJ2uTJYVztQKwFUn1DETn6jNn3y_YM_voP9f_WaYAUxACTQWGij9vUyR1A9RivLqxrv6ba0SgpigIvMCsDmmIN_vP4oxY"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-bg-cyber via-transparent to-transparent opacity-95 md:opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-cyber via-transparent to-transparent"></div>
                
                {/* Neon Laser Glow effects mapped from picture description */}
                <div className="absolute top-1/4 left-1/3 w-1 h-[200%] bg-electric-blue blur-lg -rotate-45 opacity-35 animate-[pulse_3s_infinite]"></div>
                <div className="absolute top-12 right-1/4 w-0.5 h-[200%] bg-electric-blue blur-sm -rotate-12 opacity-25"></div>
              </div>

              {/* Foreground content boxes */}
              <div className="relative z-20 px-6 md:px-12 w-full max-w-7xl mx-auto">
                <div className="max-w-4xl space-y-4 md:space-y-6">
                  
                  {/* Category bullet indicator */}
                  <div className="inline-flex items-center gap-3">
                    <p className="font-mono text-xs text-primary-cyber uppercase tracking-[0.3em] bg-primary-cyber/10 inline-block px-4 py-1.5 border-l-2 border-primary-cyber font-bold">
                      BETA ACCESS 05.24
                    </p>
                  </div>

                  {/* Main Header Title */}
                  <h2 className="font-display text-7xl md:text-9xl text-white uppercase leading-none tracking-tighter glitch-text select-none">
                    CYBER<br />WARFARE
                  </h2>

                  {/* Subtitle description */}
                  <p className="font-mono text-lg md:text-xl text-secondary-cyber uppercase tracking-wider">
                    LEVEL UP OR LOG OUT
                  </p>

                  {/* Operational controls */}
                  <div className="pt-6 flex flex-wrap gap-4">
                    <button
                      onClick={() => setLoginModalOpen(true)}
                      className="bg-primary-container-cyber text-white px-10 py-5 font-display text-lg uppercase asymmetric-clip hover:bg-white hover:text-black transition-all active:scale-95 cursor-pointer"
                      id="hero-join-system"
                    >
                      Join System
                    </button>
                    <button
                      onClick={() => {
                        const target = document.getElementById("tactical-intel-panel");
                        if (target) target.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="border border-outline-cyber px-10 py-5 font-mono text-xs text-white uppercase tracking-widest asymmetric-clip-reverse hover:bg-surface-cyber-high transition-all active:scale-95 cursor-pointer"
                      id="hero-view-intel"
                    >
                      View Intel
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* Bento Grid & Tactical Operations Modules Wrapper */}
            <section className="px-6 md:px-12">
              <IntelPanel userProfile={userProfile} setActiveTab={setActiveTab} />
            </section>

          </div>
        ) : activeTab === "arsenal" ? (
          <section className="px-6 md:px-12 animate-fade-in">
            <ArsenalPanel userProfile={userProfile} setProfileWeapon={handleSetProfileWeapon} />
          </section>
        ) : activeTab === "deepvision" ? (
          <section className="px-6 md:px-12 animate-fade-in">
            <DeepVisionPanel />
          </section>
        ) : (
          <section className="px-6 md:px-12 animate-fade-in">
            <ArchivesPanel />
          </section>
        )}

        {/* Persistent CTA Email Registration Section modeled after picture bottom */}
        <section className="relative py-24 bg-surface-cyber-lowest overflow-hidden border-t border-b border-outline-cyber/15 mt-16">
          <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none select-none z-0">
            <span className="font-display text-[420px] leading-none absolute -right-20 -top-24 text-white">
              CW
            </span>
          </div>

          <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="max-w-2xl space-y-6">
              <h2 className="font-display text-4xl text-white uppercase leading-none">
                Secure Your Position
              </h2>

              <form onSubmit={handleCtaSubmit} className="flex flex-col md:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={ctaEmail}
                  onChange={(e) => setCtaEmail(e.target.value)}
                  placeholder="ENCRYPTED_EMAIL@DOMAIN.COM"
                  className="flex-1 bg-surface-cyber border-b-2 border-outline-cyber focus:border-primary-cyber border-t-0 border-x-0 outline-none p-5 font-mono text-white placeholder:text-gray-600 transition-all text-xs"
                />
                
                {ctaSuccess ? (
                  <button
                    type="button"
                    disabled
                    className="bg-emerald-500 text-white font-mono text-xs uppercase px-12 py-5 cursor-pointer rounded-sm"
                  >
                    AUTHORIZED!
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="bg-white hover:bg-primary-cyber text-black font-display font-bold uppercase px-12 py-5 hover:text-black transition-all cursor-pointer"
                  >
                    Submit
                  </button>
                )}
              </form>

              <p className="font-mono text-[9.5px] text-gray-500 uppercase tracking-tighter leading-normal">
                By clicking submit, you agree to our deep-dive terms of engagement and neural privacy protocols. Credentials will be compiled on orbital main servers.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Cybernetic Footer */}
      <footer className="bg-surface-cyber-lowest border-t border-outline-cyber/20 px-6 md:px-12 py-12 pb-32 md:pb-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h5 className="font-display text-2xl text-primary-cyber uppercase tracking-tighter mb-2">
              STRIKE.FORCE
            </h5>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">
              © 2026 CYBER_WARFARE_SYSTEMS // ALL RIGHTS RESERVED // SECURE NODE CLOUD RUN
            </p>
          </div>
          <div className="flex gap-8 font-mono text-xs tracking-wider">
            <a href="#" className="text-gray-500 hover:text-white transition-colors uppercase">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors uppercase">
              Security
            </a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors uppercase">
              Logs
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar modeling picture bottom layout */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2.5 bg-black/95 backdrop-blur-md border-t border-outline-cyber/20">
        <div
          onClick={() => setActiveTab("intel")}
          className={`flex flex-col items-center justify-center p-2 rounded-sm cursor-pointer transition-all ${
            activeTab === "intel" ? "text-primary-cyber" : "text-gray-500"
          }`}
          id="mobile-tab-intel"
        >
          <Terminal className="w-5 h-5" />
          <span className="text-[8px] font-mono mt-0.5 tracking-widest leading-none font-bold">INTEL</span>
        </div>

        <div
          onClick={() => setActiveTab("arsenal")}
          className={`flex flex-col items-center justify-center p-2 rounded-sm cursor-pointer transition-all ${
            activeTab === "arsenal" ? "text-primary-cyber" : "text-gray-500"
          }`}
          id="mobile-tab-play"
        >
          <Play className="w-5 h-5" />
          <span className="text-[8px] font-mono mt-0.5 tracking-widest leading-none font-bold">PLAY</span>
        </div>

        <div
          onClick={() => setActiveTab("deepvision")}
          className={`flex flex-col items-center justify-center p-2 rounded-sm cursor-pointer transition-all ${
            activeTab === "deepvision" ? "text-primary-cyber" : "text-gray-500"
          }`}
          id="mobile-tab-squad"
        >
          <Eye className="w-5 h-5" />
          <span className="text-[8px] font-mono mt-0.5 tracking-widest leading-none font-bold">SQUAD</span>
        </div>

        <div
          onClick={() => setActiveTab("archives")}
          className={`flex flex-col items-center justify-center p-2 rounded-sm cursor-pointer transition-all ${
            activeTab === "archives" ? "text-primary-cyber" : "text-gray-500"
          }`}
          id="mobile-tab-pro"
        >
          <Shield className="w-5 h-5" />
          <span className="text-[8px] font-mono mt-0.5 tracking-widest leading-none font-bold">PRO</span>
        </div>
      </nav>

      {/* Enlisting System registration modal */}
      <JoinSystemModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
      />
    </div>
  );
}
