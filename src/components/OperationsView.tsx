import React from "react";
import { 
  Wrench, 
  Settings, 
  Activity, 
  ShieldAlert,
  AlertOctagon,
  Zap
} from "lucide-react";
import { 
  CompanyDecisions, 
  MacroEnvironment, 
  GameConfig, 
  Company 
} from "../gameEngine";

interface OperationsViewProps {
  decisions: CompanyDecisions;
  setDecisions: React.Dispatch<React.SetStateAction<CompanyDecisions>>;
  macro: MacroEnvironment;
  config: GameConfig;
  company: Company;
  theme?: string;
}

export const OperationsView: React.FC<OperationsViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company,
  theme = "sketch"
}) => {
  const updateLowVolume = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      lowEnd: {
        ...prev.lowEnd,
        productionVolume: val
      }
    }));
  };

  const updateHighVolume = (val: number) => {
    setDecisions(prev => ({
      ...prev,
      highEnd: {
        ...prev.highEnd,
        productionVolume: val
      }
    }));
  };

  const updateCapacityA = (val: number) => {
    setDecisions(prev => {
      const capB = prev.capacityInvestmentRegionB ?? 0;
      return {
        ...prev,
        capacityInvestmentRegionA: val,
        capacityInvestment: val + capB
      };
    });
  };

  const updateCapacityB = (val: number) => {
    setDecisions(prev => {
      const capA = prev.capacityInvestmentRegionA ?? 0;
      return {
        ...prev,
        capacityInvestmentRegionB: val,
        capacityInvestment: capA + val
      };
    });
  };

  const updateCorporate = (key: keyof CompanyDecisions, val: number) => {
    setDecisions(prev => ({
      ...prev,
      [key]: val
    }));
  };

  // Pre-calculate operational bottlenecks
  const attemptedProductionTotal = decisions.lowEnd.productionVolume + decisions.highEnd.productionVolume;
  
  // Standard workforce capacity limit
  const standardLimit = decisions.targetEmployees * company.employeeProductivity * 80;
  const maxWorkforceLimit = decisions.targetEmployees * company.employeeProductivity * 100;
  
  // Bottlenecks
  const plantCapacity = company.capacity;
  const absoluteMaxManufacturable = Math.min(plantCapacity, maxWorkforceLimit);
  
  const isCappedByPlant = attemptedProductionTotal > plantCapacity;
  const isCappedByLabor = attemptedProductionTotal > maxWorkforceLimit && maxWorkforceLimit < plantCapacity;
  const finalActualProduction = Math.min(attemptedProductionTotal, absoluteMaxManufacturable);
  
  // Inflation and event cost adjustments
  const cumulativeInflation = macro.cumulativeInflation;
  const activeEvent = macro.activeEvent;
  
  // Adjusted base variable costs
  const baseVarLow = 20 * cumulativeInflation * activeEvent.costModifier;
  const baseVarHigh = 60 * cumulativeInflation * activeEvent.costModifier;
  
  const actualVarLow = baseVarLow * (1 - company.tqmSavings);
  const actualVarHigh = baseVarHigh * (1 - company.tqmSavings);

  const capacityInvestmentCost = decisions.capacityInvestment * config.costPerCapacityUnit * cumulativeInflation * activeEvent.costModifier;

  return (
    <div className={`space-y-8 transition-all duration-300 ${theme === "cyber" ? "text-slate-100 font-mono" : "text-[#2e2a22]"}`}>
      {/* BOTTLENECK ANALYSIS ALERTS */}
      {(isCappedByPlant || isCappedByLabor) && (
        <div className={`p-5 rounded-lg text-red-950 space-y-3 flex items-start gap-4 shadow-sm relative transition-all duration-300 ${
          theme === "cyber" 
            ? "bg-[#251216]/60 border border-red-950 text-red-200" 
            : "bg-[#fff1f2] border-2 border-red-800 font-hand"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-red-200 masking-tape -translate-y-2 rotate-1" />
          )}
          <AlertOctagon size={20} className={`mt-0.5 flex-shrink-0 ${theme === "cyber" ? "text-red-400" : "text-red-700"}`} />
          <div className="space-y-1.5 font-sans">
            <h4 className={`font-bold text-sm uppercase tracking-wide ${theme === "cyber" ? "text-red-400 font-mono" : "text-red-900 font-marker"}`}>Operations Warning: Production Bottleneck!</h4>
            <p className={`text-xs leading-relaxed ${theme === "cyber" ? "text-red-300/80 font-mono" : "text-stone-700"}`}>
              Your requested production volume of <span className="text-red-400 font-bold font-mono">{attemptedProductionTotal.toLocaleString()} units</span> exceeds your operational limits. Your actual factory output will be capped at <span className="text-emerald-400 font-bold font-mono">{finalActualProduction.toLocaleString()} units</span>.
            </p>
            <div className={`flex gap-4 pt-1 font-mono text-[10px] uppercase font-bold ${theme === "cyber" ? "text-red-400/80" : ""}`}>
              {isCappedByPlant && <span className={theme === "cyber" ? "text-amber-400" : "text-amber-800"}>● Capped by Plant Capacity ({plantCapacity.toLocaleString()} u)</span>}
              {isCappedByLabor && <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold"}>● Capped by workforce headcount ({maxWorkforceLimit.toLocaleString()} u)</span>}
            </div>
          </div>
        </div>
      )}

      {/* 1. FACTORY VOLUME CONTROL CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-yellow-200/40 masking-tape -translate-y-2 rotate-2" />
          )}
          <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
            theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
          }`}>
            <Wrench size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Shared Factory Floor Allocation
          </h3>

          <div className="space-y-5">
            {/* Low volume slider */}
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>CoreX (Low-End) Production:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{decisions.lowEnd.productionVolume.toLocaleString()} units</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={plantCapacity} 
                step="50"
                value={decisions.lowEnd.productionVolume}
                onChange={(e) => updateLowVolume(parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
            </div>

            {/* High volume slider */}
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>PrimeX (High-End) Production:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-indigo-800"}`}>{decisions.highEnd.productionVolume.toLocaleString()} units</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={plantCapacity} 
                step="50"
                value={decisions.highEnd.productionVolume}
                onChange={(e) => updateHighVolume(parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
            </div>

            {/* Region A Capacity Expansion Investment */}
            <div className={`space-y-2 pt-4 border-t ${theme === "cyber" ? "border-slate-800" : "border-dashed border-stone-200 border-t-2"}`}>
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Region A (Domestic) Capacity Purchase:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>+{decisions.capacityInvestmentRegionA ?? 0} capacity units</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="50"
                value={decisions.capacityInvestmentRegionA ?? 0}
                onChange={(e) => updateCapacityA(parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                }`}
              />
            </div>

            {/* Region B Capacity Expansion Investment */}
            <div className="space-y-2 pt-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Region B (International) Capacity Purchase:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-indigo-800"}`}>+{decisions.capacityInvestmentRegionB ?? 0} capacity units</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="50"
                value={decisions.capacityInvestmentRegionB ?? 0}
                onChange={(e) => updateCapacityB(parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-indigo-700"
                }`}
              />
              <div className={`flex justify-between text-[10px] font-bold pt-2 border-t mt-3 ${
                theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-200 text-stone-500 font-hand"
              }`}>
                <span>Cost: ${Math.round(config.costPerCapacityUnit * cumulativeInflation * activeEvent.costModifier)} / unit</span>
                <span className={theme === "cyber" ? "text-red-400" : "text-red-700"}>Total Outflow: ${capacityInvestmentCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className={`border-t pt-4 space-y-3 text-xs ${theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-200 border-t-2 font-hand"}`}>
            <span className={`font-bold block mb-1 ${theme === "cyber" ? "text-slate-400" : "text-stone-500"}`}>Plant Utilization Analysis:</span>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className={`p-3 rounded border transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className={`text-[10px] block uppercase mb-1 font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Active Plant Capacity</span>
                <div className={`text-sm font-bold font-mono ${theme === "cyber" ? "text-slate-200" : "text-stone-800"}`}>{plantCapacity.toLocaleString()} units</div>
              </div>
              <div className={`p-3 rounded border transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className={`text-[10px] block uppercase mb-1 font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Capacity Utilization</span>
                <div className={`text-sm font-bold font-mono ${attemptedProductionTotal > plantCapacity ? (theme === "cyber" ? "text-red-400" : "text-red-700") : (theme === "cyber" ? "text-emerald-400" : "text-emerald-700")}`}>
                  {((attemptedProductionTotal / (plantCapacity > 0 ? plantCapacity : 1)) * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. LEAN TQM INITIATIVE CARD */}
        <div className={`p-6 rounded-lg shadow-sm space-y-6 flex flex-col justify-between relative transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-blue-200/20 masking-tape -translate-y-2.5 rotate-[-1deg]" />
          )}
          <div>
            <div className={`flex justify-between items-center border-b pb-4 mb-4 ${theme === "cyber" ? "border-slate-800" : "border-stone-200"}`}>
              <div>
                <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
                  theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
                }`}>
                  <Settings size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Lean TQM & Six Sigma Systems
                </h3>
                <p className={`text-[11px] mt-0.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Permanent manufacturing process improvements</p>
              </div>
              <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded border ${
                theme === "cyber" ? "bg-emerald-950/40 text-emerald-400 border-emerald-800" : "bg-emerald-50 text-emerald-800 border-emerald-300 font-marker border-2"
              }`}>
                Savings: {(company.tqmSavings * 100).toFixed(1)}%
              </span>
            </div>

            <p className={`text-xs leading-relaxed ${theme === "cyber" ? "text-slate-400" : "text-stone-600 font-sans mb-4"}`}>
              Unlike marketing or standard R&D which decay over time, TQM investments in Green Energy, Six Sigma, and Lean permanent initiatives improve your factory’s operating metrics forever. Every $10,000 invested reduces unit variable costs permanently.
            </p>

            <div className="space-y-4">
              <div className={`p-4 rounded border shadow-inner transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                  <span>TQM Initiative Funding:</span>
                  <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>${decisions.tqmSpend.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="1000"
                  value={decisions.tqmSpend}
                  onChange={(e) => updateCorporate("tqmSpend", parseInt(e.target.value))}
                  className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                    theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                  }`}
                />
                <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-400 font-sans"}`}>Max permanent variable cost savings cap: 40%</span>
              </div>
            </div>
          </div>

          {/* Savings visual comparison */}
          <div className={`border-t pt-4 space-y-3 ${theme === "cyber" ? "border-slate-800" : "border-stone-200 border-t-2"}`}>
            <div className={`text-[10px] uppercase font-bold tracking-wider mb-2 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>TQM Variable Cost Savings feedback</div>
            
            <div className="space-y-2">
              {/* Low end variable cost line */}
              <div className={`flex justify-between items-center p-3.5 rounded border shadow-inner text-xs transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200 font-hand text-stone-600"
              }`}>
                <span>CoreX Var Cost:</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`line-through ${theme === "cyber" ? "text-slate-600" : "text-stone-400"}`}>${baseVarLow.toFixed(1)}</span>
                  <ArrowRight size={11} className={theme === "cyber" ? "text-slate-600" : "text-stone-400"} />
                  <span className={`font-bold font-mono ${theme === "cyber" ? "text-emerald-400" : "text-emerald-700"}`}>${actualVarLow.toFixed(2)}</span>
                </div>
              </div>

              {/* High end variable cost line */}
              <div className={`flex justify-between items-center p-3.5 rounded border shadow-inner text-xs transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200 font-hand text-stone-600"
              }`}>
                <span>PrimeX Var Cost:</span>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`line-through ${theme === "cyber" ? "text-slate-600" : "text-stone-400"}`}>${baseVarHigh.toFixed(1)}</span>
                  <ArrowRight size={11} className={theme === "cyber" ? "text-slate-600" : "text-stone-400"} />
                  <span className={`font-bold font-mono ${theme === "cyber" ? "text-emerald-400" : "text-emerald-700"}`}>${actualVarHigh.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ArrowRightProps {
  size: number;
  className?: string;
}

const ArrowRight: React.FC<ArrowRightProps> = ({ size, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
