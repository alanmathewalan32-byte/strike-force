import { useState, useEffect } from "react";
import { Crosshair, Shield, Zap, RefreshCw, Save, CheckCircle, Info } from "lucide-react";
import { Weapon, Attachment, UserProfile } from "../types";

interface ArsenalPanelProps {
  userProfile: UserProfile;
  setProfileWeapon: (weaponConfig: any) => void;
}

// Global static armaments and attachments registry
const WEAPON_TYPES: Weapon[] = [
  {
    id: "cobalt-8",
    name: "COBALT-8 GHOST",
    type: "Kinetic Assault Rifle",
    baseStats: { damage: 65, range: 75, accuracy: 80, fireRate: 70 },
    attachments: { scope: null, muzzle: null, magazine: null, underbarrel: null },
    description: "Standard orbital standard-issue rifle. Extreme kinetic output with low muzzle signature.",
    imageUrl: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "apex-heavy-9",
    name: "APEX HEAVY-9",
    type: "Tactical LMG",
    baseStats: { damage: 85, range: 60, accuracy: 50, fireRate: 85 },
    attachments: { scope: null, muzzle: null, magazine: null, underbarrel: null },
    description: "Sustained suppressive squad platform. Delivers high impact at the expense of agility.",
    imageUrl: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "eclipse-arc",
    name: "ECLIPSE ARC-L",
    type: "Energy Plasma DMR",
    baseStats: { damage: 90, range: 95, accuracy: 85, fireRate: 35 },
    attachments: { scope: null, muzzle: null, magazine: null, underbarrel: null },
    description: "Classification Level 4 lightning projector. Fires ionized plasma bolts across heavy ranges.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "spectre-razor",
    name: "SPECTRE SHREDDER",
    type: "High-Frequency SMG",
    baseStats: { damage: 50, range: 40, accuracy: 70, fireRate: 98 },
    attachments: { scope: null, muzzle: null, magazine: null, underbarrel: null },
    description: "Sub-surface hacking defensive sidearm. Unloads magnetic micro-shards at blazing velocities.",
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop"
  }
];

const ATTACHMENTS: Attachment[] = [
  // SIGHTS
  { id: "scope-holo", name: "Holo Sentinel Sight", type: "scope", stats: { accuracy: 8, range: -4 }, description: "Adds holographic projection matrix. Optimizes close accuracy." },
  { id: "scope-thermal", name: "Thermal Spectroscopic Scope", type: "scope", stats: { range: 12, accuracy: 5 }, description: "Classified thermal sweep visor. Elevates long range target lock." },
  
  // MUZZLES
  { id: "muzzle-silencer", name: "Wraith Sound Silencer", type: "muzzle", stats: { accuracy: 6, damage: -5 }, description: "Full suppressor core. Deceives defensive radars." },
  { id: "muzzle-booster", name: "High-Volt Flash Compensator", type: "muzzle", stats: { range: 8, fireRate: 4 }, description: "Ionized chamber vents that accelerate sub-round pressure." },

  // MAGAZINES
  { id: "mag-ap", name: "Armor Piercing Rods", type: "magazine", stats: { damage: 12, accuracy: -4 }, description: "Depleted uranium core tips. Devastates armored exoskeletons." },
  { id: "mag-quick", name: "Magnetic Reload Drum", type: "magazine", stats: { fireRate: 8, accuracy: -2 }, description: "Pneumatic feeding unit that increases continuous load." },

  // UNDERBARRELS
  { id: "under-grip", name: "Angled Carbon Grips", type: "underbarrel", stats: { accuracy: 10, fireRate: 2 }, description: "Stabilizes recoil path. Enhances target hand-grip timing." },
  { id: "under-laser", name: "Red Dot Trajectory Laser", type: "underbarrel", stats: { accuracy: 15 }, description: "Coherent wave laser pointer. Zero-delay visual acquisition." }
];

export default function ArsenalPanel({ userProfile, setProfileWeapon }: ArsenalPanelProps) {
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon>({ ...WEAPON_TYPES[0] });
  const [weaponConfigs, setWeaponConfigs] = useState<Record<string, Weapon["attachments"]>>(() => {
    // Load from localStorage if present
    const cached = localStorage.getItem("sf_weapon_configs");
    return cached ? JSON.parse(cached) : {};
  });

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load configured attachments for the current weapon if cached
  useEffect(() => {
    const currentConfig = weaponConfigs[selectedWeapon.id] || { scope: null, muzzle: null, magazine: null, underbarrel: null };
    setSelectedWeapon(prev => ({
      ...prev,
      attachments: currentConfig
    }));
  }, [selectedWeapon.id, weaponConfigs]);

  // Dynamic values calculators
  const getCalculatedStat = (statName: keyof Weapon["baseStats"]): number => {
    let stat = selectedWeapon.baseStats[statName];
    // Sum active modifiers
    Object.values(selectedWeapon.attachments).forEach((attachment: Attachment | null) => {
      if (attachment && attachment.stats[statName]) {
        stat += attachment.stats[statName]!;
      }
    });
    return Math.max(10, Math.min(100, stat));
  };

  const handleToggleAttachment = (attachment: Attachment) => {
    const slot = attachment.type;
    const isEquipped = selectedWeapon.attachments[slot]?.id === attachment.id;

    const newAttachments = {
      ...selectedWeapon.attachments,
      [slot]: isEquipped ? null : attachment
    };

    // Update active state
    setSelectedWeapon(prev => ({
      ...prev,
      attachments: newAttachments
    }));

    // Update draft configurations
    const updatedConfigs = {
      ...weaponConfigs,
      [selectedWeapon.id]: newAttachments
    };
    setWeaponConfigs(updatedConfigs);
    localStorage.setItem("sf_weapon_configs", JSON.stringify(updatedConfigs));
  };

  const handleSaveConfig = () => {
    setSaveSuccess(true);
    // Propagate up to profile
    setProfileWeapon({
      id: selectedWeapon.id,
      name: selectedWeapon.name,
      recalculatedStats: {
        damage: getCalculatedStat("damage"),
        range: getCalculatedStat("range"),
        accuracy: getCalculatedStat("accuracy"),
        fireRate: getCalculatedStat("fireRate")
      },
      attachments: selectedWeapon.attachments
    });
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12" id="tactical-arsenal-panel">
      
      {/* Intro Header */}
      <div className="border-b border-outline-cyber/20 pb-4">
        <h2 className="font-display text-3xl md:text-4xl text-white uppercase tracking-tight">
          Tactical Arsenal Customizer
        </h2>
        <p className="font-mono text-xs text-primary-cyber uppercase tracking-wider">
          Equip military-grade weapon frames with specialized cybernetic combat modules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Weapon Selector Frame */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-surface-cyber border border-outline-cyber/20 p-5 rounded-sm">
            <h3 className="font-mono text-xs text-primary-cyber uppercase tracking-widest mb-4 font-bold">
              // SELECT WEAPON CHASSIS
            </h3>
            
            <div className="space-y-3">
              {WEAPON_TYPES.map((w) => {
                const isSelected = selectedWeapon.id === w.id;
                return (
                  <button
                    key={w.id}
                    onClick={() => {
                      setSelectedWeapon({ ...w });
                      setSaveSuccess(false);
                    }}
                    className={`w-full text-left p-4 rounded-sm border transition-all flex justify-between items-center cursor-pointer ${
                      isSelected
                        ? "border-primary-cyber bg-primary-cyber/10"
                        : "border-outline-cyber/15 bg-surface-cyber-lowest hover:border-outline-cyber/40"
                    }`}
                  >
                    <div>
                      <div className="font-display text-lg text-white uppercase leading-none">{w.name}</div>
                      <span className="text-[10px] font-mono text-secondary-cyber uppercase tracking-wider">
                        {w.type}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="font-mono text-[9px] bg-primary-cyber/20 text-primary-cyber border border-primary-cyber/30 px-1.5 py-0.5 uppercase rounded-sm">
                        EQUIPPED
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Core instructions panel */}
          <div className="bg-surface-cyber-lowest border border-outline-cyber/15 p-5 rounded-sm space-y-3 text-xs text-secondary-cyber">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-primary-cyber shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Adding attachments modifications directly calibrates the firearm's specifications below. Select attachments to mount onto designated tactical weapon ports.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: High Fidelity HUD workspace */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main weapon visual and recalculated STATS block */}
          <div className="md:col-span-7 bg-surface-cyber-lowest border border-outline-cyber/20 rounded-sm p-6 flex flex-col justify-between space-y-6">
            
            {/* Base info details */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] font-mono text-primary-cyber uppercase tracking-widest block mb-1">
                  Active Weapon Matrix
                </span>
                <h4 className="font-display text-2xl md:text-3xl text-white uppercase leading-none">
                  {selectedWeapon.name}
                </h4>
                <p className="text-secondary-cyber/90 text-xs mt-1.5 leading-relaxed">
                  {selectedWeapon.description}
                </p>
              </div>
            </div>

            {/* Dynamic Calculated Stats parameters section */}
            <div className="space-y-4 pt-4 border-t border-outline-cyber/15">
              <h5 className="font-mono text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                // ACTIVE STAT CALIBRATIONS
              </h5>

              {/* Stats progress blocks */}
              <div className="space-y-3 font-mono text-xs text-secondary-cyber">
                
                {/* Damage */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>DAMAGE OUTPUT</span>
                    <span className="text-white font-bold">{getCalculatedStat("damage")}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-primary-container-cyber h-full transition-all duration-300" 
                      style={{ width: `${getCalculatedStat("damage")}%` }}
                    />
                  </div>
                </div>

                {/* Range */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>EFFECTIVE DEPTH RANGE</span>
                    <span className="text-white font-bold">{getCalculatedStat("range")}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-primary-cyber h-full transition-all duration-300" 
                      style={{ width: `${getCalculatedStat("range")}%` }}
                    />
                  </div>
                </div>

                {/* Accuracy */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>ACCURACY PRECISION</span>
                    <span className="text-white font-bold">{getCalculatedStat("accuracy")}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-electric-blue h-full transition-all duration-300" 
                      style={{ width: `${getCalculatedStat("accuracy")}%` }}
                    />
                  </div>
                </div>

                {/* Fire Rate */}
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>CYCLIC RATE OF FIRE</span>
                    <span className="text-white font-bold">{getCalculatedStat("fireRate")}/100</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-amber-500 h-full transition-all duration-300" 
                      style={{ width: `${getCalculatedStat("fireRate")}%` }}
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Save Button Action */}
            <div className="pt-4 flex items-center justify-end">
              {saveSuccess ? (
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase animate-bounce">
                  <CheckCircle className="w-4 h-4" /> Loadout Registered onto profile!
                </div>
              ) : (
                <button
                  onClick={handleSaveConfig}
                  className="bg-primary-container-cyber hover:bg-white hover:text-black text-white font-mono text-xs uppercase px-6 py-3 asymmetric-clip flex items-center gap-2.5 transition-all cursor-pointer active:scale-95"
                >
                  <Save className="w-4 h-4" /> Save Custom Configuration
                </button>
              )}
            </div>
          </div>

          {/* Attachment Modules Choice list board */}
          <div className="md:col-span-5 bg-surface-cyber border border-outline-cyber/20 rounded-sm p-6 space-y-6">
            <h4 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest font-bold">
              // ATTACHMENT SLOTS MATRIX
            </h4>

            <div className="space-y-5">
              {(["scope", "muzzle", "magazine", "underbarrel"] as const).map((slotName) => {
                const activeInSlot = selectedWeapon.attachments[slotName];
                const slotOptions = ATTACHMENTS.filter(a => a.type === slotName);
                
                return (
                  <div key={slotName} className="space-y-2 border-b border-outline-cyber/10 pb-4 last:border-b-0 last:pb-0">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block font-bold">
                      {slotName} slot
                    </span>
                    
                    <div className="space-y-2">
                      {slotOptions.map((opt) => {
                        const isSelected = activeInSlot?.id === opt.id;
                        return (
                          <div 
                            key={opt.id}
                            onClick={() => handleToggleAttachment(opt)}
                            className={`p-2.5 border rounded-sm flex items-start gap-2.5 cursor-pointer transition-all ${
                              isSelected 
                                ? "border-primary-cyber/60 bg-primary-cyber/5 text-white" 
                                : "border-outline-cyber/15 hover:border-outline-cyber/30 bg-surface-cyber-lowest text-gray-400"
                            }`}
                          >
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              readOnly
                              className="mt-1 rounded-sm border-gray-600 text-primary-cyber focus:ring-0 cursor-pointer pointer-events-none"
                            />
                            <div className="space-y-1">
                              <div className="font-mono text-xs font-bold leading-none uppercase">{opt.name}</div>
                              <p className="text-[9px] text-gray-500 leading-normal">{opt.description}</p>
                              
                              {/* Display specific offsets */}
                              <div className="flex gap-2.5 text-[9px] font-mono mt-1 font-bold">
                                {Object.entries(opt.stats).map(([stat, val]) => (
                                  <span key={stat} className={val! > 0 ? "text-emerald-400" : "text-primary-container-cyber"}>
                                    {stat.toUpperCase()}: {val! > 0 ? `+${val}` : val}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
