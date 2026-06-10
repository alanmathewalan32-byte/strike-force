import { useState } from "react";
import { Gauge, Radio, Sun, Eye, Zap, RefreshCw, LockOpen, Compass, ShieldAlert } from "lucide-react";

export default function DeepVisionPanel() {
  const [frequency, setFrequency] = useState<number>(440);
  const [gain, setGain] = useState<number>(6.5);
  const [spectrums, setSpectrums] = useState<"thermal" | "sonic" | "EMF">("EMF");
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string>("");
  const [vulnerabilities, setVulnerabilities] = useState<{ id: string; target: string; signature: string }[]>([]);

  const handleScan = async () => {
    setScanning(true);
    setScanResult("");
    setVulnerabilities([]);

    // Standard high-tech timeout to simulate neural scan processing
    setTimeout(async () => {
      try {
        const accuracyRating = Math.round((frequency / 900) * 100);
        const response = await fetch("/api/decrypt-signal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ level: accuracyRating }),
        });

        const data = await response.json();
        setScanResult(data.text);

        // Generate tactical radar list based on the scanner inputs
        setVulnerabilities([
          { id: "NODE-A49", target: "Classified Rogue Mech Core", signature: `SIG-${frequency}Ghz-TG` },
          { id: "DRONE-90", target: "Hover Sentinel Recon Wing", signature: `THR-${gain}dB-EM` },
          { id: "GRID-V3B", target: "Neural Network Terminal Breach", signature: "DECRYPTED_VULNERABILITY" }
        ]);
      } catch (err) {
        setScanResult("[ORBITAL ERROR] Terminal stream failed to bind radar nodes. Threat decryption unavailable.");
      } finally {
        setScanning(false);
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12" id="deep-vision-panel">
      
      {/* Panel Headers */}
      <div className="border-b border-outline-cyber/20 pb-4">
        <h2 className="font-display text-3xl md:text-4xl text-white uppercase tracking-tight">
          Deep Vision Calibration Console
        </h2>
        <p className="font-mono text-xs text-primary-cyber uppercase tracking-wider">
          Calibrate electromagnetic spectrograph feeds to locate thermal signatures across Sector 7-G
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Calibration Controllers */}
        <div className="bg-surface-cyber border border-outline-cyber/20 p-6 rounded-sm space-y-6 lg:col-span-4">
          <h3 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest font-bold">
            // SPECTROGRAPH SENSOR TUNING
          </h3>

          {/* Selector matrix */}
          <div className="grid grid-cols-3 gap-2">
            {(["EMF", "thermal", "sonic"] as const).map((spec) => {
              const active = spectrums === spec;
              return (
                <button
                  key={spec}
                  onClick={() => setSpectrums(spec)}
                  className={`py-2 rounded-sm font-mono text-[10.5px] uppercase tracking-wider border cursor-pointer transition-all ${
                    active 
                      ? "border-primary-cyber bg-primary-cyber/10 text-white" 
                      : "border-outline-cyber/15 hover:border-outline-cyber/30 bg-surface-cyber-lowest text-gray-400"
                  }`}
                >
                  {spec} FEED
                </button>
              );
            })}
          </div>

          <div className="space-y-5 font-mono text-xs text-secondary-cyber pt-2">
            
            {/* Frequency Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-bold">
                <span className="flex items-center gap-1.5 uppercase">
                  <Radio className="w-3.5 h-3.5 text-primary-cyber" /> Spectrum Bandwidth
                </span>
                <span className="text-white">{frequency} GHz</span>
              </div>
              <input 
                type="range"
                min="100"
                max="900"
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-primary-cyber"
              />
              <div className="flex justify-between text-[9px] text-gray-500">
                <span>100 GHz (LOW-BAND)</span>
                <span>900 GHz (HIGH-BAND)</span>
              </div>
            </div>

            {/* Gain Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between font-bold">
                <span className="flex items-center gap-1.5 uppercase">
                  <Sun className="w-3.5 h-3.5 text-primary-cyber" /> Contrast Multiplier
                </span>
                <span className="text-white">x{gain.toFixed(1)}</span>
              </div>
              <input 
                type="range"
                min="1"
                max="12"
                step="0.5"
                value={gain}
                onChange={(e) => setGain(Number(e.target.value))}
                className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-primary-cyber"
              />
              <div className="flex justify-between text-[9px] text-gray-500">
                <span>1.0x GAIN</span>
                <span>12.0x SENSITIVITY</span>
              </div>
            </div>

          </div>

          {/* Core scan command triggers */}
          <div className="pt-4 border-t border-outline-cyber/15">
            <button
              onClick={handleScan}
              disabled={scanning}
              className="w-full bg-primary-container-cyber hover:bg-white hover:text-black text-white font-mono text-xs uppercase py-4 asymmetric-clip flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-50 active:scale-95 duration-100"
              id="radar-scan-trigger"
            >
              {scanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" /> Scanners Sweeping...
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-white animate-pulse" /> Calibrate & Initialize Scan
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Dynamic Holo-Grid Radar Simulation and Output Terminals */}
        <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
          
          {/* Holographic HUD Simulator Screen */}
          <div className="flex-1 bg-surface-cyber-lowest border border-outline-cyber/20 rounded-sm p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[350px]">
            {/* HUD Scanning Grid Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:25px_25px] opacity-40"></div>
            
            {/* Holographic concentric circles */}
            <div className="absolute w-64 h-64 border border-outline-cyber/10 rounded-full flex items-center justify-center">
              <div className="w-44 h-44 border border-outline-cyber/15 rounded-full flex items-center justify-center border-dashed">
                <div className="w-24 h-24 border border-outline-cyber/25 rounded-full flex items-center justify-center animate-pulse">
                  <Compass className={`w-10 h-10 text-primary-cyber ${scanning ? "animate-spin" : ""}`} />
                </div>
              </div>
            </div>

            {/* Simulated Sweep Beam overlay (always present but spins or translates if scanning is true) */}
            <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-primary-cyber/10 to-transparent w-full ${scanning ? "animate-[pulse_1.5s_infinite]" : "opacity-30"}`}></div>

            <div className="relative z-20 text-center font-mono space-y-1 mt-64">
              <span className="text-[10px] text-primary-cyber uppercase tracking-widest font-bold">
                RADAR FEEDS: {spectrums.toUpperCase()} BAND
              </span>
              <p className="text-[9px] text-gray-500 uppercase">
                TUNED CORE FREQUENCY: {frequency}Ghz
              </p>
            </div>
          </div>

          {/* Signal decryption printout monitor terminal */}
          <div className="flex-1 bg-surface-cyber border border-outline-cyber/25 rounded-sm p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] text-primary-cyber uppercase tracking-widest font-bold flex items-center gap-1.5">
                <LockOpen className="w-3.5 h-3.5" />CLASSIFIED INTELLIGENCE REPORT
              </h4>
              
              <div className="p-4 bg-black rounded-sm border border-outline-cyber/10 font-mono text-[11px] text-emerald-400 min-h-[180px] break-words whitespace-pre-wrap leading-relaxed max-h-[250px] overflow-y-auto">
                {scanning ? (
                  <div className="flex flex-col gap-2 text-primary-cyber animate-pulse">
                    <span>[MAIN CORE SCAN INTRODUCED]...</span>
                    <span>RECEIVING CLOUD EXOSKELETON SIGNALS...</span>
                    <span>ALIGNING SIGNAL ENVELOPE SPECTRUM RANGE...</span>
                  </div>
                ) : scanResult ? (
                  <div className="text-gray-300">
                    {scanResult}
                  </div>
                ) : (
                  <div className="text-gray-500 italic">
                    Console idle. Trigger sensor sweeps on the control deck to de-scramble active hostile thermal signatures.
                  </div>
                )}
              </div>
            </div>

            {/* List of located threat coordinates */}
            {vulnerabilities.length > 0 && (
              <div className="space-y-2 animate-fade-in">
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block font-bold">
                  // DECRYPTED RADAR ANOMALIES ({vulnerabilities.length})
                </span>
                <div className="space-y-2">
                  {vulnerabilities.map((vul) => (
                    <div key={vul.id} className="bg-surface-cyber-lowest border border-outline-cyber/15 px-3 py-2 rounded-sm flex justify-between items-center text-[10.5px] font-mono">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-primary-container-cyber animate-pulse" />
                        <span className="text-white font-bold">{vul.id}</span>
                        <span className="text-gray-400">| {vul.target}</span>
                      </div>
                      <span className="text-[9px] bg-primary-cyber/10 text-primary-cyber border border-primary-cyber/20 px-1 uppercase rounded-sm">
                        {vul.signature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
