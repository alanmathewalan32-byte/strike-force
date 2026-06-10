import { Menu, ShieldAlert, Cpu, Play, Eye, Award } from "lucide-react";
import { UserProfile } from "../types";

interface TopBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: UserProfile;
  setLoginModalOpen: (open: boolean) => void;
}

export default function TopBar({
  activeTab,
  setActiveTab,
  userProfile,
  setLoginModalOpen,
}: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-cyber/95 backdrop-blur-md border-b border-surface-cyber-high flex items-center justify-between px-6 py-4 md:px-12">
      <div className="flex items-center gap-4">
        <Menu 
          className="text-primary-cyber w-6 h-6 cursor-pointer active:scale-95 hover:text-white transition-colors md:hidden"
          onClick={() => setLoginModalOpen(true)}
        />
        <div 
          onClick={() => setActiveTab("intel")}
          className="cursor-pointer group flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-sm bg-primary-container-cyber flex items-center justify-center font-display text-white text-lg group-hover:scale-105 transition-transform">
            SF
          </div>
          <h1 className="font-display text-2xl md:text-3xl text-primary-cyber tracking-tighter uppercase group-hover:text-white transition-colors">
            STRIKE.FORCE
          </h1>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-8 items-center">
        <button
          onClick={() => setActiveTab("intel")}
          className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
            activeTab === "intel" ? "text-primary-cyber border-b border-primary-cyber pb-1" : "text-secondary-cyber hover:text-white"
          }`}
          id="nav-intel"
        >
          Tactical Intel
        </button>
        <button
          onClick={() => setActiveTab("arsenal")}
          className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
            activeTab === "arsenal" ? "text-primary-cyber border-b border-primary-cyber pb-1" : "text-secondary-cyber hover:text-white"
          }`}
          id="nav-arsenal"
        >
          Arsenal customizer
        </button>
        <button
          onClick={() => setActiveTab("deepvision")}
          className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
            activeTab === "deepvision" ? "text-primary-cyber border-b border-primary-cyber pb-1" : "text-secondary-cyber hover:text-white"
          }`}
          id="nav-sensors"
        >
          Deep Vision
        </button>
        <button
          onClick={() => setActiveTab("archives")}
          className={`font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
            activeTab === "archives" ? "text-primary-cyber border-b border-primary-cyber pb-1" : "text-secondary-cyber hover:text-white"
          }`}
          id="nav-archives"
        >
          Combat Replays
        </button>
      </nav>

      {/* Profile/Identity Badge */}
      <div className="flex items-center gap-4">
        {userProfile.isRegistered ? (
          <div 
            onClick={() => setLoginModalOpen(true)}
            className="flex items-center gap-3 bg-surface-cyber/50 border border-outline-cyber/30 px-3 py-1.5 rounded-sm cursor-pointer hover:bg-surface-cyber-high/50 transition-colors"
            id="user-profile-widget"
          >
            <div className="flex flex-col items-end">
              <span className="font-mono text-xs text-white tracking-widest font-bold">
                {userProfile.callsign}
              </span>
              <span className="text-[9px] font-mono text-primary-cyber uppercase">
                {userProfile.role} // LVL {userProfile.level}
              </span>
            </div>
            <Award className="w-5 h-5 text-primary-cyber" />
          </div>
        ) : (
          <button
            onClick={() => setLoginModalOpen(true)}
            className="bg-primary-container-cyber hover:bg-white hover:text-black text-white font-mono text-xs uppercase px-4 py-2 asymmetric-clip transition-all active:scale-95 duration-150"
            id="header-join-system"
          >
            Join System
          </button>
        )}
      </div>
    </header>
  );
}
