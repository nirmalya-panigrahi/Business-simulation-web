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
}

export const RdView: React.FC<RdViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company,
  companies,
  liveUtilityApexLow,
  liveUtilityApexHigh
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
    <div className="space-y-8 font-mono text-xs">
      {/* 1. DRIFT ZONE EXPLAINER & TARGET PLOT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
              <Target size={14} className="text-cyan-400" /> Global Product Specs & Drift Space
            </h3>
            <p className="text-[11px] leading-relaxed text-slate-300 font-sans">
              Customers in Low-End and High-End segments expect quality specs to drift upward each quarter due to industry learning cycles.
            </p>
            <div className="space-y-2 text-[10px] font-mono border-t border-slate-800/40 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-400">Low-End Expectation (E):</span>
                <span className="text-emerald-400 font-bold">{(currentExpectedQualityLow).toFixed(2)} pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Low-End Drift Rate:</span>
                <span className="text-amber-400">2% / quarter</span>
              </div>
              <div className="flex justify-between border-t border-slate-800/20 pt-2.5">
                <span className="text-slate-400">High-End Expectation (E):</span>
                <span className="text-indigo-400 font-bold">{(currentExpectedQualityHigh).toFixed(2)} pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">High-End Drift Rate:</span>
                <span className="text-indigo-400">4% / quarter</span>
              </div>
            </div>
          </div>
          
          <div className="bg-amber-950/20 border border-amber-900/40 p-4 rounded-xl text-[10px] font-mono text-amber-400 space-y-2 mt-4 shadow-inner">
            <div className="font-bold uppercase tracking-wider flex items-center gap-1.5 text-amber-300">
              <Zap size={12} className="text-amber-400" /> The Age Utility Decay:
            </div>
            <p className="leading-relaxed font-sans text-slate-300 text-[10px]">
              Products age over time. If you do not fund R&D (<span className="text-amber-400 font-bold">$0 spent</span>), your age increases, creating a devastating <span className="text-amber-400 font-bold">15% utility penalty</span> each quarter. Spending resets age to <span className="text-emerald-400 font-bold">0</span>.
            </p>
          </div>
        </div>

        {/* DRIFT CIRCLES TARGET RADAR */}
        <div className="lg:col-span-8 bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-4 flex items-center gap-2">
            <Target size={14} className="text-cyan-400" /> Visual Portfolio Spec Radar (Quality Specs)
          </h4>

          <div className="relative h-[240px] w-full bg-slate-950/40 rounded-xl p-4 flex items-center justify-center border border-slate-800/40 shadow-inner">
            <svg viewBox="0 0 500 240" className="w-full h-full overflow-visible">
              <line x1="50" y1="120" x2="450" y2="120" stroke="rgba(45,55,72,0.4)" strokeWidth="1.5" />
              <line x1="250" y1="20" x2="250" y2="220" stroke="rgba(45,55,72,0.4)" strokeWidth="1.5" />

              {(() => {
                const mapQualityToX = (q: number) => 50 + (q / 100) * 400;
                const mapAgeToY = (a: number) => 220 - (a / 6) * 200;

                const lowX = mapQualityToX(currentExpectedQualityLow);
                const highX = mapQualityToX(currentExpectedQualityHigh);

                return (
                  <>
                    <circle cx={lowX} cy="120" r="30" fill="rgba(16, 185, 129, 0.03)" stroke="#10b981" strokeWidth="1.2" strokeDasharray="3,3" />
                    <text x={lowX} y="80" fill="#10b981" className="text-[7.5px] font-bold font-mono" textAnchor="middle">Low-End Target</text>

                    <circle cx={highX} cy="120" r="40" fill="rgba(99, 102, 241, 0.03)" stroke="#6366f1" strokeWidth="1.2" strokeDasharray="3,3" />
                    <text x={highX} y="70" fill="#6366f1" className="text-[7.5px] font-bold font-mono" textAnchor="middle">High-End Target</text>

                    {companies.map(c => {
                      const isPlayer = c.id === "comp_1";
                      const xLow = mapQualityToX(c.productQualityLow);
                      const yLow = mapAgeToY(isPlayer ? estAgeLow : c.productAgeLow);

                      const xHigh = mapQualityToX(c.productQualityHigh);
                      const yHigh = mapAgeToY(isPlayer ? estAgeHigh : c.productAgeHigh);

                      return (
                        <g key={c.id}>
                          {/* Low End Dot */}
                          <circle cx={xLow} cy={yLow} r={isPlayer ? "6" : "4"} fill={isPlayer ? "#10b981" : "#4b5563"} stroke="#07090E" strokeWidth="1.5" className="transition-all hover:scale-125" />
                          <text x={xLow} y={yLow - 8} fill={isPlayer ? "#10b981" : "#718096"} className="text-[7px] font-bold font-mono" textAnchor="middle">
                            {isPlayer ? "Apex" : c.name.split(" ")[0]} L
                          </text>

                          {/* High End Dot */}
                          <circle cx={xHigh} cy={yHigh} r={isPlayer ? "6" : "4"} fill={isPlayer ? "#6366f1" : "#4b5563"} stroke="#07090E" strokeWidth="1.5" className="transition-all hover:scale-125" />
                          <text x={xHigh} y={yHigh - 8} fill={isPlayer ? "#6366f1" : "#718096"} className="text-[7px] font-bold font-mono" textAnchor="middle">
                            {isPlayer ? "Apex" : c.name.split(" ")[0]} H
                          </text>
                        </g>
                      );
                    })}
                    <text x="50" y="235" fill="#718096" className="text-[8px] font-mono">Quality (X: 0 to 100) • Age Penalty (Y: 0 to 6 Qtrs)</text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      </div>

      {/* GLOBAL MACRO INDICATOR BAR FOR EXCHANGE & TARIFFS */}
      <div className="bg-slate-900/30 border border-slate-800/50 p-5 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-5 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Globe size={16} />
          </div>
          <div>
            <div className="text-[8px] text-slate-400 uppercase font-bold tracking-wider">Exchange Rate Modifier</div>
            <div className="text-xs font-bold text-white mt-0.5">1 USD = {exchangeRate.toFixed(2)} Region B Credits</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
            <Ship size={16} />
          </div>
          <div>
            <div className="text-[8px] text-slate-400 uppercase font-bold tracking-wider">Shipping Fees to Region B</div>
            <div className="text-xs font-bold text-white mt-0.5">$10.00 / unit shipped</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Percent size={16} />
          </div>
          <div>
            <div className="text-[8px] text-slate-400 uppercase font-bold tracking-wider">Customs & Import Tariffs</div>
            <div className="text-xs font-bold text-white mt-0.5">8.00% of regional price</div>
          </div>
        </div>
      </div>

      {/* 2. PORTFOLIO SEGMENTS WORKBENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LOW-END PRODUCT WORKBENCH */}
        <div className="bg-[#121622]/90 border border-slate-800/60 border-t-4 border-emerald-500 p-6 rounded-2xl shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800/40 pb-4">
            <div>
              <h4 className="text-sm font-bold text-[#E2E8F0] uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> CoreX (Low-End specs)
              </h4>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5">Higher volume, price-sensitive customer segments</p>
            </div>
            <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-900/50 text-[10px] uppercase font-bold px-3 py-1 rounded-lg">
              Target E: {(currentExpectedQualityLow).toFixed(1)}
            </span>
          </div>

          {/* Current product specs */}
          <div className="grid grid-cols-3 gap-4 text-center bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner">
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Current Quality</span>
              <div className="text-sm font-extrabold text-emerald-400">{(company.productQualityLow).toFixed(2)} pts</div>
            </div>
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Product Age</span>
              <div className="text-sm font-extrabold text-amber-500">{company.productAgeLow} Qtrs</div>
            </div>
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Warehouse Stock</span>
              <div className="text-sm font-extrabold text-slate-300">{company.inventoryLow} units</div>
            </div>
          </div>

          {/* Global R&D Input */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner">
            <span className="text-slate-400 uppercase font-extrabold text-[9px] tracking-wider block">1. Global R&D Investment:</span>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">R&D Spec Spend:</span>
                <span className="text-cyan-400 font-bold">${decisions.lowEnd.qualityRDSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={decisions.lowEnd.qualityRDSpend}
                onChange={(e) => updateLowEnd("qualityRDSpend", parseInt(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <span className="text-[8.5px] text-[#718096] block font-sans">Any investment &gt; $0 instantly resets product age to 0, avoiding age penalties.</span>
            </div>
          </div>

          {/* Regional Decisions Deck */}
          <div className="space-y-4 border-t border-slate-800/40 pt-4">
            <span className="text-slate-400 uppercase font-extrabold text-[9px] tracking-wider block">2. Regional Marketing & Sales Control:</span>
            
            {/* REGION A - DOMESTIC */}
            <div className="bg-slate-950/20 p-5 rounded-xl border border-slate-800/30 space-y-4 shadow-inner">
              <div className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-2 border-b border-slate-800/20 pb-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Region A (Domestic Market)
              </div>
              
              {/* Region A Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Unit Price:</span>
                  <span className="text-white font-bold">${decisions.lowEndPriceRegionA ?? decisions.lowEnd.price}</span>
                </div>
                <input 
                  type="range" 
                  min="40" 
                  max="150" 
                  step="1"
                  value={decisions.lowEndPriceRegionA ?? decisions.lowEnd.price}
                  onChange={(e) => updateLowPriceA(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-rose-400 block font-sans">Price ceiling: ${Math.round(priceCeilingLowA)}</span>
              </div>

              {/* Region A Marketing */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Marketing Spend:</span>
                  <span className="text-white font-bold">${(decisions.lowEndMarketingRegionA ?? decisions.lowEnd.marketingSpend).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.lowEndMarketingRegionA ?? decisions.lowEnd.marketingSpend}
                  onChange={(e) => updateLowMarketingA(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
              </div>
            </div>

            {/* REGION B - INTERNATIONAL */}
            <div className="bg-slate-950/20 p-5 rounded-xl border border-slate-800/30 space-y-4 shadow-inner">
              <div className="text-indigo-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-2 border-b border-slate-800/20 pb-2">
                <span className="w-2 h-2 bg-indigo-400 rounded-full"></span> Region B (Global Market)
              </div>
              
              {/* Region B Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Unit Price:</span>
                  <span className="text-white font-bold">${decisions.lowEndPriceRegionB ?? 115}</span>
                </div>
                <input 
                  type="range" 
                  min="40" 
                  max="150" 
                  step="1"
                  value={decisions.lowEndPriceRegionB ?? 115}
                  onChange={(e) => updateLowPriceB(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-rose-400 block font-sans">Price ceiling (adjusted): ${Math.round(priceCeilingLowB)}</span>
              </div>

              {/* Region B Marketing */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Marketing Spend:</span>
                  <span className="text-white font-bold">${(decisions.lowEndMarketingRegionB ?? 3000).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.lowEndMarketingRegionB ?? 3000}
                  onChange={(e) => updateLowMarketingB(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
              </div>

              {/* Region B Shipping Allocation */}
              <div className="space-y-2 border-t border-slate-800/20 pt-3">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Shipping Allocation to B:</span>
                  <span className="text-amber-400 font-bold">{decisions.lowEndRegionBAllocation ?? 30}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={decisions.lowEndRegionBAllocation ?? 30}
                  onChange={(e) => updateLowAllocation(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-[#718096] block font-sans">Percentage of total quarterly production shipped to Region B.</span>
              </div>
            </div>
          </div>

          {/* Low End Estimate Outputs */}
          <div className="border-t border-slate-800/40 pt-4 space-y-3 text-[10px] uppercase">
            <span className="text-[#718096] font-bold block mb-1">Estimated Customer Attractiveness:</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 space-y-1">
                <span className="text-slate-400 text-[8px]">R&D Deviation:</span>
                <div className="font-extrabold text-[#E2E8F0]">{(liveQualityScoreLow * 100).toFixed(0)}% Match</div>
              </div>
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 space-y-1">
                <span className="text-slate-400 text-[8px]">Age Modifier:</span>
                <div className={`font-extrabold ${liveAgeModLow < 1 ? "text-amber-500" : "text-emerald-400"}`}>{(liveAgeModLow * 100).toFixed(0)}% utility</div>
              </div>
            </div>
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex justify-between items-center mt-2 shadow-inner">
              <span className="font-bold text-cyan-400">Projected Domestic Utility:</span>
              <span className="text-xs text-cyan-400 font-extrabold font-mono bg-cyan-950/25 px-3 py-1 rounded-lg border border-cyan-900/30">{(liveUtilityApexLow).toFixed(2)} pts</span>
            </div>
          </div>
        </div>

        {/* HIGH-END PRODUCT WORKBENCH */}
        <div className="bg-[#121622]/90 border border-slate-800/60 border-t-4 border-indigo-500 p-6 rounded-2xl shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800/40 pb-4">
            <div>
              <h4 className="text-sm font-bold text-[#E2E8F0] uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> PrimeX (High-End specs)
              </h4>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5">High performance-selective, price-tolerant customer segments</p>
            </div>
            <span className="bg-indigo-950/40 text-indigo-400 border border-indigo-900/50 text-[10px] uppercase font-bold px-3 py-1 rounded-lg">
              Target E: {(currentExpectedQualityHigh).toFixed(1)}
            </span>
          </div>

          {/* Current product specs */}
          <div className="grid grid-cols-3 gap-4 text-center bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner">
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Current Quality</span>
              <div className="text-sm font-extrabold text-indigo-400">{(company.productQualityHigh).toFixed(2)} pts</div>
            </div>
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Product Age</span>
              <div className="text-sm font-extrabold text-amber-500">{company.productAgeHigh} Qtrs</div>
            </div>
            <div className="space-y-1">
              <span className="text-[8px] text-slate-400 uppercase font-bold">Warehouse Stock</span>
              <div className="text-sm font-extrabold text-slate-300">{company.inventoryHigh} units</div>
            </div>
          </div>

          {/* Global R&D Input */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner">
            <span className="text-slate-400 uppercase font-extrabold text-[9px] tracking-wider block">1. Global R&D Investment:</span>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">R&D Spec Spend:</span>
                <span className="text-cyan-400 font-bold">${decisions.highEnd.qualityRDSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="500"
                value={decisions.highEnd.qualityRDSpend}
                onChange={(e) => updateHighEnd("qualityRDSpend", parseInt(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <span className="text-[8.5px] text-[#718096] block font-sans">Any investment &gt; $0 instantly resets product age to 0, avoiding age penalties.</span>
            </div>
          </div>

          {/* Regional Decisions Deck */}
          <div className="space-y-4 border-t border-slate-800/40 pt-4">
            <span className="text-slate-400 uppercase font-extrabold text-[9px] tracking-wider block">2. Regional Marketing & Sales Control:</span>
            
            {/* REGION A - DOMESTIC */}
            <div className="bg-slate-950/20 p-5 rounded-xl border border-slate-800/30 space-y-4 shadow-inner">
              <div className="text-emerald-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-2 border-b border-slate-800/20 pb-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Region A (Domestic Market)
              </div>
              
              {/* Region A Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Unit Price:</span>
                  <span className="text-white font-bold">${decisions.highEndPriceRegionA ?? decisions.highEnd.price}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="340" 
                  step="1"
                  value={decisions.highEndPriceRegionA ?? decisions.highEnd.price}
                  onChange={(e) => updateHighPriceA(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-rose-400 block font-sans">Price ceiling: ${Math.round(priceCeilingHighA)}</span>
              </div>

              {/* Region A Marketing */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Marketing Spend:</span>
                  <span className="text-white font-bold">${(decisions.highEndMarketingRegionA ?? decisions.highEnd.marketingSpend).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.highEndMarketingRegionA ?? decisions.highEnd.marketingSpend}
                  onChange={(e) => updateHighMarketingA(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
              </div>
            </div>

            {/* REGION B - INTERNATIONAL */}
            <div className="bg-slate-950/20 p-5 rounded-xl border border-slate-800/30 space-y-4 shadow-inner">
              <div className="text-indigo-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-2 border-b border-slate-800/20 pb-2">
                <span className="w-2 h-2 bg-indigo-400 rounded-full"></span> Region B (Global Market)
              </div>
              
              {/* Region B Price */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Unit Price:</span>
                  <span className="text-white font-bold">${decisions.highEndPriceRegionB ?? 210}</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="340" 
                  step="1"
                  value={decisions.highEndPriceRegionB ?? 210}
                  onChange={(e) => updateHighPriceB(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-rose-400 block font-sans">Price ceiling (adjusted): ${Math.round(priceCeilingHighB)}</span>
              </div>

              {/* Region B Marketing */}
              <div className="space-y-2">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Marketing Spend:</span>
                  <span className="text-white font-bold">${(decisions.highEndMarketingRegionB ?? 4000).toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="40000" 
                  step="500"
                  value={decisions.highEndMarketingRegionB ?? 4000}
                  onChange={(e) => updateHighMarketingB(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
              </div>

              {/* Region B Shipping Allocation */}
              <div className="space-y-2 border-t border-slate-800/20 pt-3">
                <div className="flex justify-between text-[9px] uppercase">
                  <span className="text-slate-400">Shipping Allocation to B:</span>
                  <span className="text-amber-400 font-bold">{decisions.highEndRegionBAllocation ?? 30}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={decisions.highEndRegionBAllocation ?? 30}
                  onChange={(e) => updateHighAllocation(parseInt(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[7.5px] text-[#718096] block font-sans">Percentage of total quarterly production shipped to Region B.</span>
              </div>
            </div>
          </div>

          {/* High End Estimate Outputs */}
          <div className="border-t border-slate-800/40 pt-4 space-y-3 text-[10px] uppercase">
            <span className="text-[#718096] font-bold block mb-1">Estimated Customer Attractiveness:</span>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 space-y-1">
                <span className="text-slate-400 text-[8px]">R&D Deviation:</span>
                <div className="font-extrabold text-[#E2E8F0]">{(liveQualityScoreHigh * 100).toFixed(0)}% Match</div>
              </div>
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 space-y-1">
                <span className="text-slate-400 text-[8px]">Age Modifier:</span>
                <div className={`font-extrabold ${liveAgeModHigh < 1 ? "text-amber-500" : "text-emerald-400"}`}>{(liveAgeModHigh * 100).toFixed(0)}% utility</div>
              </div>
            </div>
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/50 flex justify-between items-center mt-2 shadow-inner">
              <span className="font-bold text-indigo-400">Projected Domestic Utility:</span>
              <span className="text-xs text-indigo-400 font-extrabold font-mono bg-indigo-950/25 px-3 py-1 rounded-lg border border-indigo-900/30 font-mono">{(liveUtilityApexHigh).toFixed(2)} pts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
