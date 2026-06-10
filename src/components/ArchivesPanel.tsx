import { useState, useEffect } from "react";
import { Film, Play, Pause, ChevronRight, Download, Activity, Heart, Eye } from "lucide-react";
import { MissionLog } from "../types";

// Dynamic logs mapped to particular framework indexes
const COMBAT_ARCHIVES: MissionLog[] = [
  {
    id: "SKIRMISH-019",
    sector: "SECTOR 7-G INCURSION",
    timestamp: "2026-06-09 // 22:45 UTC",
    severity: "CRITICAL",
    description: "Deep server infiltration against automated sentinel defense shields in Sector 7-G.",
    reconstructedTelemetry: [
      {
        frame: 0, alliesOnline: 4, enemiesDefeated: 0, signalIntegrity: 100,
        logs: ["[INITIAL STATUS] Neural link synchronized. Deploying squad in Section G-9.", "[RADAR] Detected sentinel radar signals on frequency 440MHz."]
      },
      {
        frame: 25, alliesOnline: 4, enemiesDefeated: 2, signalIntegrity: 94,
        logs: ["[CONTACT] Hostile contact verified. Initiating offensive engagement.", "[TACTICAL] Spectre SMG deployed. Thermal visor locking on liquid coolant vents."]
      },
      {
        frame: 50, alliesOnline: 3, enemiesDefeated: 5, signalIntegrity: 82,
        logs: ["[WARNING] Heavy coolant breach on ally node [CALLSIGN RECON].", "[ACTION] Heavy assault sentinel deactivated. Structural blast recorded."]
      },
      {
        frame: 75, alliesOnline: 3, enemiesDefeated: 8, signalIntegrity: 71,
        logs: ["[THREAT] Shield exhaustion registered. Hostile EMP pulse directed towards node Spectre.", "[RADAR] Main core coolant temperatures spike 58%."]
      },
      {
        frame: 100, alliesOnline: 3, enemiesDefeated: 12, signalIntegrity: 92,
        logs: ["[SUCCESS] Master mainframe breach finalized. High-consequence telemetry secure.", "[SYSTEM STATUS] Decompressing archives. Local sectors locked."]
      }
    ]
  },
  {
    id: "SKIRMISH-022",
    sector: "ORBITAL NODE DEFENSE",
    timestamp: "2026-06-05 // 14:12 UTC",
    severity: "WARNING",
    description: "Anti-recoil shield recovery during rogue Drone swarm attack on Core satellite orbital array.",
    reconstructedTelemetry: [
      {
        frame: 0, alliesOnline: 5, enemiesDefeated: 0, signalIntegrity: 100,
        logs: ["[INITIAL STATUS] Orbital satellite array online. Drone swarm inbound.", "[GRID] Establishing secondary decoy shield node."]
      },
      {
        frame: 25, alliesOnline: 5, enemiesDefeated: 8, signalIntegrity: 89,
        logs: ["[FIRE] Engaging Plasma Arc weapon frames.", "[STATUS] Core cooling vents running at 144% capacity."]
      },
      {
        frame: 50, alliesOnline: 4, enemiesDefeated: 18, signalIntegrity: 73,
        logs: ["[ALERT] Satellite solar sails sustain light shrapnel damages.", "[TACTICAL] Redirection of primary ion grid active."]
      },
      {
        frame: 75, alliesOnline: 4, enemiesDefeated: 28, signalIntegrity: 85,
        logs: ["[DECRYPTION] Decoded command transceiver protocols of swarm hive mind.", "[ACTION] Plasma EMF burst emitted. Drone power lines disrupted."]
      },
      {
        frame: 100, alliesOnline: 4, enemiesDefeated: 34, signalIntegrity: 98,
        logs: ["[VICTORY] Orbital sector cleared. Satellite solar arrays folding to secure standby state."]
      }
    ]
  }
];

export default function ArchivesPanel() {
  const [selectedSkirmish, setSelectedSkirmish] = useState<MissionLog>({ ...COMBAT_ARCHIVES[0] });
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Playback timer ticker to automatically cycle telemetry frame index
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentFrame((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 5;
        });
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Match slider numeric value to nearest structural event telemetry state
  const getTelemetryAtFrame = (frame: number) => {
    // Find closest frame segment
    const telemetryMatches = selectedSkirmish.reconstructedTelemetry;
    let selected = telemetryMatches[0];
    
    for (const t of telemetryMatches) {
      if (frame >= t.frame) {
        selected = t;
      }
    }
    return selected;
  };

  const currentStats = getTelemetryAtFrame(currentFrame);

  // Accumulate all event logs up to current slide index
  const getAccumulatedLogs = () => {
    const acc: string[] = [];
    selectedSkirmish.reconstructedTelemetry.forEach((t) => {
      if (currentFrame >= t.frame) {
        acc.push(...t.logs);
      }
    });
    return acc;
  };

  const accumulatedLogs = getAccumulatedLogs();

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12" id="archives-combat-panel">
      
      {/* Title */}
      <div className="border-b border-outline-cyber/20 pb-4">
        <h2 className="font-display text-3xl md:text-4xl text-white uppercase tracking-tight">
          Tactical Record Replay Archives
        </h2>
        <p className="font-mono text-xs text-primary-cyber uppercase tracking-wider">
          Examine combat logs and play back historic squad skirmish telemetry frame-by-frame
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Replay Selector Files */}
        <div className="lg:col-span-4 bg-surface-cyber border border-outline-cyber/20 p-5 rounded-sm h-fit space-y-4">
          <h3 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest font-bold">
            // COMPRESSED LOG FILES
          </h3>

          <div className="space-y-3">
            {COMBAT_ARCHIVES.map((sk) => {
              const active = selectedSkirmish.id === sk.id;
              return (
                <div
                  key={sk.id}
                  onClick={() => {
                    setSelectedSkirmish(sk);
                    setCurrentFrame(0);
                    setIsPlaying(false);
                  }}
                  className={`p-4 border rounded-sm cursor-pointer transition-all ${
                    active 
                      ? "border-primary-cyber bg-primary-cyber/10 text-white" 
                      : "border-outline-cyber/15 hover:border-outline-cyber/30 bg-surface-cyber-lowest text-gray-400"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono text-[10.5px] font-bold text-white bg-white/5 border border-outline-cyber/10 px-1.5 py-0.5 rounded-sm">
                      {sk.id}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-sm border ${
                      sk.severity === "CRITICAL" 
                        ? "border-primary-container-cyber text-primary-container-cyber bg-primary-container-cyber/10" 
                        : "border-amber-500 text-amber-500 bg-amber-500/10"
                    }`}>
                      {sk.severity}
                    </span>
                  </div>
                  <h4 className="font-display text-lg text-white uppercase leading-none">{sk.sector}</h4>
                  <p className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-wider">{sk.timestamp}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Dynamic Timeline slider and Telemetry Monitoring Panel */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Main Monitor Console */}
          <div className="bg-surface-cyber-lowest border border-outline-cyber/20 rounded-sm p-6 space-y-6">
            
            {/* HUD Status Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-cyber/15 pb-4">
              <div>
                <span className="text-[9px] font-mono text-primary-cyber uppercase tracking-widest block font-bold">
                  Classified Combat Log File Review
                </span>
                <h4 className="font-display text-2xl text-white uppercase">
                  {selectedSkirmish.sector}
                </h4>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-gray-400">FRAME INDEX:</span>
                <span className="font-mono text-sm text-white font-bold bg-black px-2.5 py-1 border border-outline-cyber/20 rounded-sm">
                  {String(currentFrame).padStart(3, '0')} / 100
                </span>
              </div>
            </div>

            {/* Simulated Live Camera HUD Feed */}
            <div className="aspect-video bg-black/50 border border-outline-cyber/10 rounded-sm relative flex flex-col justify-between p-4 font-mono text-xs text-secondary-cyber overflow-hidden">
              
              {/* Overlay CRT scan noise lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10"></div>
              
              <div className="flex justify-between relative z-20">
                <div className="flex items-center gap-2 text-primary-container-cyber uppercase font-bold animate-pulse">
                  <span className="h-2 w-2 rounded-full bg-primary-container-cyber inline-block"></span>
                  REC REPLAY
                </div>
                <div className="text-[10px] text-gray-500">
                  CAMERA 1_CH_RECON
                </div>
              </div>

              {/* Graphics or telemetry displays */}
              <div className="flex items-center justify-center py-10 relative z-20">
                <div className="text-center space-y-2">
                  <Film className="w-10 h-10 text-primary-cyber/40 mx-auto animate-pulse" />
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">
                    CINEMATIC DECONSTRUCTION TELEMETRY
                  </span>
                </div>
              </div>

              {/* Active values dashboard overlay */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-3 relative z-20 bg-black/60 p-2 rounded-sm text-[10.5px]">
                <div className="space-y-1">
                  <span className="text-gray-500 uppercase block text-[8px] font-bold">Squad Health Status</span>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-primary-container-cyber shrink-0" />
                    <span className="text-white font-bold">{currentFrame >= 50 ? (currentFrame >= 75 ? "3 / 4 ALLIES" : "3 / 4 ALLIES") : "4 / 4 ALLIES"}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 uppercase block text-[8px] font-bold">Neutralized Sentinels</span>
                  <div className="flex items-center gap-1.5 font-bold text-white">
                    <Eye className="w-3.5 h-3.5 text-primary-cyber" />
                    <span>{currentStats.enemiesDefeated} HOSTILES</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 uppercase block text-[8px] font-bold">Mainframe Synapses</span>
                  <div className="flex items-center gap-1 font-bold text-white">
                    <Activity className="w-3.5 h-3.5 text-electric-blue shrink-0" />
                    <span>{currentStats.signalIntegrity}% QUALITY</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Manual Play/Pause & Range timeline controller */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                
                {/* Trigger Buttons */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`w-11 h-11 flex items-center justify-center rounded-sm border cursor-pointer transition-colors shrink-0 ${
                    isPlaying 
                      ? "bg-primary-cyber/15 border-primary-cyber text-primary-cyber" 
                      : "bg-white/5 border-outline-cyber/35 hover:bg-white/10 text-white"
                  }`}
                  id="skirmish-play-toggle"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-primary-cyber" />
                  ) : (
                    <Play className="w-4 h-4 fill-white" />
                  )}
                </button>

                {/* Timeline slider element */}
                <div className="flex-1 space-y-1 font-mono text-[10px]">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={currentFrame}
                    onChange={(e) => {
                      setCurrentFrame(Number(e.target.value));
                      setIsPlaying(false);
                    }}
                    className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-primary-cyber"
                  />
                  <div className="flex justify-between text-gray-500 uppercase font-bold text-[9px] font-mono pt-1">
                    <span>DEPLOYMENT POINT (000)</span>
                    <span>ENGAGEMENT IN-GRID (050)</span>
                    <span>MISSION OVERWATCH (100)</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Scrolling System Printouts / Combat Log list feed */}
          <div className="bg-surface-cyber border border-outline-cyber/20 p-5 rounded-sm space-y-4">
            <h4 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest font-bold">
              // TELEMETRY PRINTS FEED
            </h4>
            
            <div className="p-4 bg-black rounded-sm border border-outline-cyber/10 font-mono text-[11px] text-gray-400 h-40 overflow-y-auto space-y-1.5 flex flex-col-reverse justify-end rev-container">
              {accumulatedLogs.map((log, idx) => (
                <div key={idx} className="flex gap-2 leading-relaxed animate-fade-in text-[10px]">
                  <ChevronRight className="w-3.5 h-3.5 text-primary-cyber pt-0.5 shrink-0" />
                  <span>{log}</span>
                </div>
              ))}
              {accumulatedLogs.length === 0 && (
                <span className="text-gray-500 italic">Play or scrub timeline ranges to trace real-time coordinate logs...</span>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
