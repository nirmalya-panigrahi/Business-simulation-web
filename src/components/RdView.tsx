import React from "react";
import { 
  Zap, 
  HelpCircle, 
  ArrowRight,
  Target,
  Globe,
  Ship,
  TrendingUp,
  Percent
} from "lucide-react";
import { 
  CompanyDecisions, 
  MacroEnvironment, 
  GameConfig, 
  Company 
} from "../gameEngine";

interface RdViewProps {
  decisions: CompanyDecisions;
  setDecisions: React.Dispatch<React.SetStateAction<CompanyDecisions>>;
  macro: MacroEnvironment;
  config: GameConfig;
  company: Company;
  companies: Company[];
  liveUtilityApexLow: number;
  liveUtilityApexHigh: number;
  theme?: string;
}

export const RdView: React.FC<RdViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company,
  companies,
  liveUtilityApexLow,
  liveUtilityApexHigh,
  theme = "sketch"
}) => {
  const currentExpectedQualityLow = macro.expectedQualityLow;
  const currentExpectedQualityHigh = macro.expectedQualityHigh;

  const updateLowEnd = (key: string, val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEnd: {
        ...prev.lowEnd,
        [key]: val
      }
    }));
  };

  const updateHighEnd = (key: string, val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEnd: {
        ...prev.highEnd,
        [key]: val
      }
    }));
  };

  // Advanced Region A & B decision updates
  const updateLowPriceA = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEndPriceRegionA: val,
      lowEnd: { ...prev.lowEnd, price: val }
    }));
  };

  const updateLowPriceB = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEndPriceRegionB: val
    }));
  };

  const updateLowMarketingA = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEndMarketingRegionA: val,
      lowEnd: { ...prev.lowEnd, marketingSpend: val }
    }));
  };

  const updateLowMarketingB = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEndMarketingRegionB: val
    }));
  };

  const updateLowAllocation = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEndRegionBAllocation: val
    }));
  };

  const updateHighPriceA = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEndPriceRegionA: val,
      highEnd: { ...prev.highEnd, price: val }
    }));
  };

  const updateHighPriceB = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEndPriceRegionB: val
    }));
  };

  const updateHighMarketingA = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEndMarketingRegionA: val,
      highEnd: { ...prev.highEnd, marketingSpend: val }
    }));
  };

  const updateHighMarketingB = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEndMarketingRegionB: val
    }));
  };

  const updateHighAllocation = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEndRegionBAllocation: val
    }));
  };

  // Pre-calculate live utility factors
  const priceCeilingLow = 135 * macro.cumulativeInflation;
  const priceCeilingHigh = 320 * macro.cumulativeInflation;

  // Quality Scores
  const liveQualityScoreLow = Math.max(0, 1 - Math.abs(company.productQualityLow - currentExpectedQualityLow) / currentExpectedQualityLow);
  const liveQualityScoreHigh = Math.max(0, 1 - Math.abs(company.productQualityHigh - currentExpectedQualityHigh) / currentExpectedQualityHigh);

  // Age Penalties
  const estAgeLow = decisions.lowEnd.qualityRDSpend > 0 ? 0 : company.productAgeLow;
  const estAgeHigh = decisions.highEnd.qualityRDSpend > 0 ? 0 : company.productAgeHigh;

  const liveAgeModLow = Math.max(0, 1 - (estAgeLow * 0.15));
  const liveAgeModHigh = Math.max(0, 1 - (estAgeHigh * 0.15));

  // Region parameters
  const exchangeRate = macro.exchangeRateModifier || 1.0;
  const priceCeilingLowA = priceCeilingLow;
  const priceCeilingLowB = priceCeilingLow * 1.1 * exchangeRate;
  const priceCeilingHighA = priceCeilingHigh;
  const priceCeilingHighB = priceCeilingHigh * 1.15 * exchangeRate;

  return (
    <div className={`space-y-8 transition-all duration-300 ${theme === "cyber" ? "text-slate-100 font-mono" : "text-[#2e2a22]"}`}>
      {/* 1. DRIFT ZONE EXPLAINER & TARGET PLOT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className={`lg:col-span-4 p-6 rounded-lg shadow-sm space-y-5 flex flex-col justify-between relative transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-yellow-200/40 masking-tape -translate-y-2 rotate-2" />
          )}
          <div className="space-y-4">
            <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
              theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
            }`}>
              <Target size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Segment Specifications & Drift Map
            </h3>
            <p className={`text-xs leading-relaxed ${theme === "cyber" ? "text-slate-400" : "text-stone-600 font-sans"}`}>
              Customer performance expectations drift upward each quarter as technology matures. Align your products within their expectation zones!
            </p>
            <div className={`space-y-2 text-xs border-t pt-4 ${
              theme === "cyber" ? "border-slate-800 font-mono" : "border-dashed border-stone-300 font-hand border-t-2"
            }`}>
              <div className="flex justify-between">
                <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500"}>Low-End Expectation (E):</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{(currentExpectedQualityLow).toFixed(2)} pts</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500"}>Low-End Drift Rate:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-600"}`}>~2% / quarter</span>
              </div>
              <div className={`flex justify-between border-t pt-2.5 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
                <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500"}>High-End Expectation (E):</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-amber-800"}`}>{(currentExpectedQualityHigh).toFixed(2)} pts</span>
              </div>
              <div className="flex justify-between">
                <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500"}>High-End Drift Rate:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-600"}`}>~4% / quarter</span>
              </div>
            </div>
          </div>
          
          <div className={`p-4 rounded text-xs space-y-2 mt-4 shadow-sm transition-all duration-300 ${
            theme === "cyber" 
              ? "bg-[#211215]/60 border border-red-900/60 text-red-200" 
              : "bg-[#fffbeb] border border-amber-900/30 text-amber-950 font-hand"
          }`}>
            <div className={`font-bold uppercase tracking-wider flex items-center gap-1.5 text-[11px] ${
              theme === "cyber" ? "text-red-400" : "font-marker text-amber-900"
            }`}>
              <Zap size={12} className={theme === "cyber" ? "text-red-400" : "text-amber-700"} /> Age Decay Warning:
            </div>
            <p className={`leading-relaxed text-xs ${theme === "cyber" ? "text-red-300/90" : "font-sans text-stone-700"}`}>
              If R&D remains <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold"}>$0</span>, your products age naturally, causing a brutal <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold"}>15% utility deduction</span>. Funding any amount resets product age to <span className={theme === "cyber" ? "text-cyan-400 font-bold" : "text-blue-800 font-bold"}>0</span>.
            </p>
          </div>
        </div>

        {/* DRIFT CIRCLES TARGET RADAR */}
        <div className={`lg:col-span-8 p-6 rounded-lg shadow-sm flex flex-col justify-between transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          <h4 className={`text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 ${
            theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
          }`}>
            <Target size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Blueprint spec-drift grid (Target Zones)
          </h4>

          <div className={`relative h-[240px] w-full rounded border-2 border-dashed p-4 flex items-center justify-center shadow-sm transition-all duration-300 ${
            theme === "cyber" ? "bg-[#0c0f16] border-slate-800" : "bg-[#faf8f5] border-stone-300"
          }`}>
            <svg viewBox="0 0 500 240" className="w-full h-full overflow-visible">
              {/* Drafting grid cross lines */}
              <line x1="50" y1="120" x2="450" y2="120" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.15)"} strokeWidth="1.5" />
              <line x1="250" y1="20" x2="250" y2="220" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.15)"} strokeWidth="1.5" />

              {(() => {
                const mapQualityToX = (q: number) => 50 + (q / 100) * 400;
                const mapAgeToY = (a: number) => 220 - (a / 6) * 200;

                const lowX = mapQualityToX(currentExpectedQualityLow);
                const highX = mapQualityToX(currentExpectedQualityHigh);

                return (
                  <>
                    {/* Sketched target circles */}
                    <circle cx={lowX} cy="120" r="30" fill={theme === "cyber" ? "rgba(6, 182, 212, 0.02)" : "rgba(37, 99, 235, 0.04)"} stroke={theme === "cyber" ? "#06b6d4" : "#2563eb"} strokeWidth="1.2" strokeDasharray="3,3" />
                    <text x={lowX} y="80" fill={theme === "cyber" ? "#06b6d4" : "#2563eb"} className={`text-[10px] font-bold ${theme === "cyber" ? "font-mono" : "font-hand"}`} textAnchor="middle">Low-End Zone</text>

                    <circle cx={highX} cy="120" r="40" fill={theme === "cyber" ? "rgba(245, 158, 11, 0.02)" : "rgba(217, 119, 6, 0.04)"} stroke={theme === "cyber" ? "#f59e0b" : "#d97706"} strokeWidth="1.2" strokeDasharray="3,3" />
                    <text x={highX} y="70" fill={theme === "cyber" ? "#f59e0b" : "#d97706"} className={`text-[10px] font-bold ${theme === "cyber" ? "font-mono" : "font-hand"}`} textAnchor="middle">High-End Zone</text>

                    {companies.map(c => {
                      const isPlayer = c.id === "comp_1";
                      const xLow = mapQualityToX(c.productQualityLow);
                      const yLow = mapAgeToY(isPlayer ? estAgeLow : c.productAgeLow);

                      const xHigh = mapQualityToX(c.productQualityHigh);
                      const yHigh = mapAgeToY(isPlayer ? estAgeHigh : c.productAgeHigh);

                      return (
                        <g key={c.id}>
                          {/* Low End Dot */}
                          <circle cx={xLow} cy={yLow} r={isPlayer ? "7" : "4.5"} fill={isPlayer ? (theme === "cyber" ? "#06b6d4" : "#2563eb") : "#78716c"} stroke={theme === "cyber" ? "#0c0f16" : "#2e2a22"} strokeWidth="1.5" />
                          <text x={xLow} y={yLow - 8} fill={isPlayer ? (theme === "cyber" ? "#06b6d4" : "#2563eb") : "#78716c"} className={`text-[9px] font-bold ${theme === "cyber" ? "font-mono" : "font-marker"}`} textAnchor="middle">
                            {isPlayer ? "CoreX" : c.name.split(" ")[0]}
                          </text>

                          {/* High End Dot */}
                          <circle cx={xHigh} cy={yHigh} r={isPlayer ? "7" : "4.5"} fill={isPlayer ? (theme === "cyber" ? "#f59e0b" : "#d97706") : "#78716c"} stroke={theme === "cyber" ? "#0c0f16" : "#2e2a22"} strokeWidth="1.5" />
                          <text x={xHigh} y={yHigh - 8} fill={isPlayer ? (theme === "cyber" ? "#f59e0b" : "#d97706") : "#78716c"} className={`text-[9px] font-bold ${theme === "cyber" ? "font-mono" : "font-marker"}`} textAnchor="middle">
                            {isPlayer ? "PrimeX" : c.name.split(" ")[0]}
                          </text>
                        </g>
                      );
                    })}
                    <text x="50" y="235" fill={theme === "cyber" ? "#475569" : "#78716c"} className={`text-[10px] ${theme === "cyber" ? "font-mono" : "font-hand font-bold"}`}>Quality Spec axis (0 to 100) • Age Penalty axis (0 to 6 Quarters)</text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      </div>

      {/* GLOBAL MACRO INDICATOR BAR FOR EXCHANGE & TARIFFS */}
      <div className={`p-5 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-5 shadow-sm transition-all duration-300 ${
        theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded border transition-all duration-300 ${
            theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-cyan-400" : "bg-blue-50 border-blue-200 text-blue-800"
          }`}>
            <Globe size={16} />
          </div>
          <div>
            <div className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Exchange Rate Standard</div>
            <div className={`text-sm font-bold mt-0.5 ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>1 USD = {exchangeRate.toFixed(2)} Region B Credits</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded border transition-all duration-300 ${
            theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-cyan-400" : "bg-amber-50 border-amber-200 text-amber-800"
          }`}>
            <Ship size={16} />
          </div>
          <div>
            <div className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Logistics Shipping Fees</div>
            <div className={`text-sm font-bold mt-0.5 ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>$10.00 / unit shipped</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded border transition-all duration-300 ${
            theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-cyan-400" : "bg-stone-100 border-stone-300 text-stone-800"
          }`}>
            <Percent size={16} />
          </div>
          <div>
            <div className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Customs & Import Tariffs</div>
            <div className={`text-sm font-bold mt-0.5 ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>8.00% of regional price</div>
          </div>
        </div>
      </div>

      {/* 2. PORTFOLIO SEGMENTS WORKBENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LOW-END PRODUCT WORKBENCH */}
        <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 border-t-4 border-t-emerald-500" 
            : "bg-[#fcfbf9] border-2 border-stone-800 border-t-8 border-t-emerald-700"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-yellow-200/40 masking-tape -translate-y-2.5 rotate-1" />
          )}
          <div className={`flex justify-between items-center border-b pb-4 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
            <div>
              <h4 className={`text-md font-bold uppercase tracking-wider flex items-center gap-2 ${
                theme === "cyber" ? "text-slate-100" : "text-stone-800 font-display"
              }`}>
                <span className="w-3 h-3 rounded-full bg-emerald-600 border border-stone-800 animate-pulse"></span> CoreX (Low-End Portfolio)
              </h4>
              <p className={`text-[11px] mt-0.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Higher volume, price-sensitive client accounts</p>
            </div>
            <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded border ${
              theme === "cyber" ? "bg-emerald-950/40 text-emerald-400 border-emerald-800" : "bg-emerald-50 text-emerald-800 border-emerald-300 font-marker border-2"
            }`}>
              Ideal Quality: {(currentExpectedQualityLow).toFixed(1)}
            </span>
          </div>

          {/* Current product specs */}
          <div className={`grid grid-cols-3 gap-4 text-center p-4 rounded border shadow-inner transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
          }`}>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Current Quality</span>
              <div className="text-sm font-bold text-emerald-500 font-mono">{(company.productQualityLow).toFixed(2)} pts</div>
            </div>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Product Age</span>
              <div className="text-sm font-bold text-amber-500 font-mono">{company.productAgeLow} Qtrs</div>
            </div>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Warehouse Stock</span>
              <div className="text-sm font-bold text-slate-400 font-mono">{company.inventoryLow} units</div>
            </div>
          </div>

          {/* Global R&D Input */}
          <div className={`space-y-3 p-4 rounded border shadow-inner transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
          }`}>
            <span className={`uppercase font-bold text-[11px] tracking-wider block ${theme === "cyber" ? "text-slate-300" : "text-stone-700 font-marker"}`}>1. Global R&D Investment:</span>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>R&D Spec Spend:</span>
                <span className={theme === "cyber" ? "text-cyan-400" : "text-blue-800"}>${decisions.lowEnd.qualityRDSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={decisions.lowEnd.qualityRDSpend}
                onChange={(e) => updateLowEnd("qualityRDSpend", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
              <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Spending resets product age to 0, completely avoiding age penalties.</span>
            </div>
          </div>

          {/* Regional Decisions Deck */}
          <div className={`space-y-4 border-t pt-4 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
            <span className={`uppercase font-bold text-[11px] tracking-wider block ${theme === "cyber" ? "text-slate-300" : "text-stone-700 font-marker"}`}>2. Regional Marketing & Prices:</span>
            
            {/* REGION A - DOMESTIC */}
            <div className={`p-5 rounded border space-y-4 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
            }`}>
              <div className={`font-bold text-xs uppercase flex items-center gap-2 border-b pb-2 ${
                theme === "cyber" ? "text-emerald-400 border-slate-800" : "text-emerald-700 border-stone-200 font-marker"
              }`}>
                <span className="w-2 h-2 bg-emerald-600 rounded-full border border-stone-800"></span> Region A (Domestic Market)
              </div>
              
              {/* Region A Price */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Unit Price:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${decisions.lowEndPriceRegionA ?? decisions.lowEnd.price}</span>
                </div>
                <input 
                  type="range" 
                  min="40" 
                  max="150" 
                  step="1"
                  value={decisions.lowEndPriceRegionA ?? decisions.lowEnd.price}
                  onChange={(e) => updateLowPriceA(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-red-400" : "text-red-700 font-sans"}`}>Price ceiling: ${Math.round(priceCeilingLowA)}</span>
              </div>

              {/* Region A Marketing */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Marketing Spend:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${(decisions.lowEndMarketingRegionA ?? decisions.lowEnd.marketingSpend).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.lowEndMarketingRegionA ?? decisions.lowEnd.marketingSpend}
                  onChange={(e) => updateLowMarketingA(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                  }`}
                />
              </div>
            </div>

            {/* REGION B - INTERNATIONAL */}
            <div className={`p-5 rounded border space-y-4 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
            }`}>
              <div className={`font-bold text-xs uppercase flex items-center gap-2 border-b pb-2 ${
                theme === "cyber" ? "text-cyan-400 border-slate-800" : "text-blue-700 border-stone-200 font-marker"
              }`}>
                <span className="w-2 h-2 bg-blue-600 rounded-full border border-stone-800"></span> Region B (Global Market)
              </div>
              
              {/* Region B Price */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Unit Price:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${decisions.lowEndPriceRegionB ?? 115}</span>
                </div>
                <input 
                  type="range" 
                  min="40" 
                  max="150" 
                  step="1"
                  value={decisions.lowEndPriceRegionB ?? 115}
                  onChange={(e) => updateLowPriceB(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-blue-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-red-400" : "text-red-700 font-sans"}`}>Price ceiling (adjusted): ${Math.round(priceCeilingLowB)}</span>
              </div>

              {/* Region B Marketing */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Marketing Spend:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${(decisions.lowEndMarketingRegionB ?? 3000).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.lowEndMarketingRegionB ?? 3000}
                  onChange={(e) => updateLowMarketingB(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-blue-700"
                  }`}
                />
              </div>

              {/* Region B Shipping Allocation */}
              <div className={`space-y-2 border-t pt-3 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Shipping Allocation to B:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-amber-800"}>{decisions.lowEndRegionBAllocation ?? 30}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={decisions.lowEndRegionBAllocation ?? 30}
                  onChange={(e) => updateLowAllocation(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-amber-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Percentage of total production shipped to Global.</span>
              </div>
            </div>
          </div>

          {/* Low End Estimate Outputs */}
          <div className={`border-t pt-4 space-y-3 text-xs ${theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-200 font-hand"}`}>
            <span className={`font-bold block mb-1 ${theme === "cyber" ? "text-slate-400" : "text-stone-500"}`}>Estimated Customer Attractiveness:</span>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-3 rounded border space-y-1 transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className="text-stone-500 text-[10px]">R&D Deviation:</span>
                <div className={`font-bold ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>{(liveQualityScoreLow * 100).toFixed(0)}% Match</div>
              </div>
              <div className={`p-3 rounded border space-y-1 transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className="text-stone-500 text-[10px]">Age Modifier:</span>
                <div className={`font-bold ${liveAgeModLow < 1 ? "text-amber-500" : "text-emerald-500"}`}>{(liveAgeModLow * 100).toFixed(0)}% Utility</div>
              </div>
            </div>
            <div className={`p-4 rounded border flex justify-between items-center mt-2 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-cyan-950/20 border-cyan-900" : "bg-[#faf8f5] border-stone-300"
            }`}>
              <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800 font-marker"}`}>Projected Domestic Utility:</span>
              <span className={`text-base font-extrabold font-mono px-3 py-1 rounded border ${
                theme === "cyber" ? "bg-cyan-950/40 text-cyan-400 border-cyan-800" : "bg-emerald-50 text-emerald-800 border-emerald-200"
              }`}>{(liveUtilityApexLow).toFixed(2)} pts</span>
            </div>
          </div>
        </div>

        {/* HIGH-END PRODUCT WORKBENCH */}
        <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 border-t-4 border-t-indigo-500" 
            : "bg-[#fcfbf9] border-2 border-stone-800 border-t-8 border-t-indigo-700"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-blue-200/20 masking-tape -translate-y-2.5 rotate-[-1deg]" />
          )}
          <div className={`flex justify-between items-center border-b pb-4 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
            <div>
              <h4 className={`text-md font-bold uppercase tracking-wider flex items-center gap-2 ${
                theme === "cyber" ? "text-slate-100" : "text-stone-800 font-display"
              }`}>
                <span className="w-3 h-3 rounded-full bg-indigo-600 border border-stone-800 animate-pulse"></span> PrimeX (High-End Portfolio)
              </h4>
              <p className={`text-[11px] mt-0.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>High performance-selective, price-tolerant customer accounts</p>
            </div>
            <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded border ${
              theme === "cyber" ? "bg-indigo-950/40 text-indigo-400 border-indigo-800" : "bg-indigo-50 text-indigo-800 border-indigo-300 font-marker border-2"
            }`}>
              Ideal Quality: {(currentExpectedQualityHigh).toFixed(1)}
            </span>
          </div>

          {/* Current product specs */}
          <div className={`grid grid-cols-3 gap-4 text-center p-4 rounded border shadow-inner transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
          }`}>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Current Quality</span>
              <div className="text-sm font-bold text-indigo-500 font-mono">{(company.productQualityHigh).toFixed(2)} pts</div>
            </div>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Product Age</span>
              <div className="text-sm font-bold text-amber-500 font-mono">{company.productAgeHigh} Qtrs</div>
            </div>
            <div className="space-y-1">
              <span className={`text-[10px] uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Warehouse Stock</span>
              <div className="text-sm font-bold text-slate-400 font-mono">{company.inventoryHigh} units</div>
            </div>
          </div>

          {/* Global R&D Input */}
          <div className={`space-y-3 p-4 rounded border shadow-inner transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
          }`}>
            <span className={`uppercase font-bold text-[11px] tracking-wider block ${theme === "cyber" ? "text-slate-300" : "text-stone-700 font-marker"}`}>1. Global R&D Investment:</span>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>R&D Spec Spend:</span>
                <span className={theme === "cyber" ? "text-cyan-400" : "text-indigo-800"}>${decisions.highEnd.qualityRDSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={decisions.highEnd.qualityRDSpend}
                onChange={(e) => updateHighEnd("qualityRDSpend", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
              <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Spending resets product age to 0, completely avoiding age penalties.</span>
            </div>
          </div>

          {/* Regional Decisions Deck */}
          <div className={`space-y-4 border-t pt-4 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
            <span className={`uppercase font-bold text-[11px] tracking-wider block ${theme === "cyber" ? "text-slate-300" : "text-stone-700 font-marker"}`}>2. Regional Marketing & Prices:</span>
            
            {/* REGION A - DOMESTIC */}
            <div className={`p-5 rounded border space-y-4 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
            }`}>
              <div className={`font-bold text-xs uppercase flex items-center gap-2 border-b pb-2 ${
                theme === "cyber" ? "text-emerald-400 border-slate-800" : "text-emerald-700 border-stone-200 font-marker"
              }`}>
                <span className="w-2 h-2 bg-emerald-600 rounded-full border border-stone-800"></span> Region A (Domestic Market)
              </div>
              
              {/* Region A Price */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Unit Price:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${decisions.highEndPriceRegionA ?? decisions.highEnd.price}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="340" 
                  step="1"
                  value={decisions.highEndPriceRegionA ?? decisions.highEnd.price}
                  onChange={(e) => updateHighPriceA(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-red-400" : "text-red-700 font-sans"}`}>Price ceiling: ${Math.round(priceCeilingHighA)}</span>
              </div>

              {/* Region A Marketing */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Marketing Spend:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${(decisions.highEndMarketingRegionA ?? decisions.highEnd.marketingSpend).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.highEndMarketingRegionA ?? decisions.highEnd.marketingSpend}
                  onChange={(e) => updateHighMarketingA(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                  }`}
                />
              </div>
            </div>

            {/* REGION B - INTERNATIONAL */}
            <div className={`p-5 rounded border space-y-4 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border-2 border-stone-200"
            }`}>
              <div className={`font-bold text-xs uppercase flex items-center gap-2 border-b pb-2 ${
                theme === "cyber" ? "text-indigo-400 border-slate-800" : "text-indigo-700 border-stone-200 font-marker"
              }`}>
                <span className="w-2 h-2 bg-indigo-600 rounded-full border border-stone-800"></span> Region B (Global Market)
              </div>
              
              {/* Region B Price */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Unit Price:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${decisions.highEndPriceRegionB ?? 210}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="340" 
                  step="1"
                  value={decisions.highEndPriceRegionB ?? 210}
                  onChange={(e) => updateHighPriceB(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-indigo-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-red-400" : "text-red-700 font-sans"}`}>Price ceiling (adjusted): ${Math.round(priceCeilingHighB)}</span>
              </div>

              {/* Region B Marketing */}
              <div className="space-y-2">
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Marketing Spend:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-stone-800"}>${(decisions.highEndMarketingRegionB ?? 4000).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.highEndMarketingRegionB ?? 4000}
                  onChange={(e) => updateHighMarketingB(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-indigo-700"
                  }`}
                />
              </div>

              {/* Region B Shipping Allocation */}
              <div className={`space-y-2 border-t pt-3 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>Shipping Allocation to B:</span>
                  <span className={theme === "cyber" ? "text-cyan-400" : "text-amber-800"}>{decisions.highEndRegionBAllocation ?? 30}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={decisions.highEndRegionBAllocation ?? 30}
                  onChange={(e) => updateHighAllocation(parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-amber-700"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Percentage of total production shipped to Global.</span>
              </div>
            </div>
          </div>

          {/* High End Estimate Outputs */}
          <div className={`border-t pt-4 space-y-3 text-xs ${theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-200 font-hand"}`}>
            <span className={`font-bold block mb-1 ${theme === "cyber" ? "text-slate-400" : "text-stone-500"}`}>Estimated Customer Attractiveness:</span>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-3 rounded border space-y-1 transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className="text-stone-500 text-[10px]">R&D Deviation:</span>
                <div className={`font-bold ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>{(liveQualityScoreHigh * 100).toFixed(0)}% Match</div>
              </div>
              <div className={`p-3 rounded border space-y-1 transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className="text-stone-500 text-[10px]">Age Modifier:</span>
                <div className={`font-bold ${liveAgeModHigh < 1 ? "text-amber-500" : "text-emerald-500"}`}>{(liveAgeModHigh * 100).toFixed(0)}% Utility</div>
              </div>
            </div>
            <div className={`p-4 rounded border flex justify-between items-center mt-2 shadow-inner transition-colors ${
              theme === "cyber" ? "bg-indigo-950/20 border-indigo-900" : "bg-[#faf8f5] border-stone-300"
            }`}>
              <span className={`font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-800 font-marker"}`}>Projected Domestic Utility:</span>
              <span className={`text-base font-extrabold font-mono px-3 py-1 rounded border ${
                theme === "cyber" ? "bg-indigo-950/40 text-indigo-400 border-indigo-800" : "bg-[#faf8f5] text-indigo-800 border-stone-300"
              }`}>{(liveUtilityApexHigh).toFixed(2)} pts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
