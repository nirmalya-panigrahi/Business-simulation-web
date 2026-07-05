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
}

export const OperationsView: React.FC<OperationsViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company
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
    <div className="space-y-8 font-mono text-xs">
      {/* BOTTLENECK ANALYSIS ALERTS */}
      {(isCappedByPlant || isCappedByLabor) && (
        <div className="bg-rose-950/20 border border-rose-900/40 p-5 rounded-2xl text-rose-400 space-y-3 flex items-start gap-4 shadow-xl">
          <AlertOctagon size={20} className="mt-0.5 flex-shrink-0 text-rose-400" />
          <div className="space-y-1.5 font-sans">
            <h4 className="font-bold text-sm uppercase font-mono tracking-wide">Operations Warning: Production Bottleneck Detected!</h4>
            <p className="text-[11px] leading-relaxed text-slate-300">
              Your requested production volume of <span className="text-rose-400 font-bold font-mono">{attemptedProductionTotal.toLocaleString()} units</span> exceeds your operational limits. Your actual factory output will be capped at <span className="text-emerald-400 font-bold font-mono">{finalActualProduction.toLocaleString()} units</span>.
            </p>
            <div className="flex gap-4 pt-1 font-mono text-[9px] uppercase">
              {isCappedByPlant && <span className="text-amber-400 font-bold">● Capped by Plant Capacity ({plantCapacity.toLocaleString()} u)</span>}
              {isCappedByLabor && <span className="text-red-400 font-bold">● Capped by workforce headcount ({maxWorkforceLimit.toLocaleString()} u)</span>}
            </div>
          </div>
        </div>
      )}

      {/* 1. FACTORY VOLUME CONTROL CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <Wrench size={14} className="text-cyan-400" /> Shared Factory Floor Allocation
          </h3>

          <div className="space-y-5">
            {/* Low volume slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">CoreX (Low-End) Production:</span>
                <span className="text-cyan-400 font-bold">{decisions.lowEnd.productionVolume.toLocaleString()} <span className="text-slate-500 font-normal">units</span></span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={plantCapacity} 
                step="50"
                value={decisions.lowEnd.productionVolume}
                onChange={(e) => updateLowVolume(parseInt(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>

            {/* High volume slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">PrimeX (High-End) Production:</span>
                <span className="text-indigo-400 font-bold">{decisions.highEnd.productionVolume.toLocaleString()} <span className="text-slate-500 font-normal">units</span></span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={plantCapacity} 
                step="50"
                value={decisions.highEnd.productionVolume}
                onChange={(e) => updateHighVolume(parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>

            {/* Region A Capacity Expansion Investment */}
            <div className="space-y-2 pt-4 border-t border-slate-800/40">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Region A (Domestic) Capacity Purchase:</span>
                <span className="text-emerald-400 font-bold">+{decisions.capacityInvestmentRegionA ?? 0} <span className="text-slate-500 font-normal">capacity units</span></span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="50"
                value={decisions.capacityInvestmentRegionA ?? 0}
                onChange={(e) => updateCapacityA(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>

            {/* Region B Capacity Expansion Investment */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Region B (International) Capacity Purchase:</span>
                <span className="text-indigo-400 font-bold">+{decisions.capacityInvestmentRegionB ?? 0} <span className="text-slate-500 font-normal">capacity units</span></span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="50"
                value={decisions.capacityInvestmentRegionB ?? 0}
                onChange={(e) => updateCapacityB(parseInt(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[9px] text-[#718096] uppercase pt-2 border-t border-slate-800/20 mt-3">
                <span>Unit Cost: ${Math.round(config.costPerCapacityUnit * cumulativeInflation * activeEvent.costModifier)} / unit</span>
                <span>Capital Outflow: ${capacityInvestmentCost.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800/40 pt-4 space-y-3 text-[10px] uppercase">
            <span className="text-[#718096] font-bold block mb-1">Plant Utilization Analysis:</span>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px] block uppercase mb-1 font-bold">Active Plant Capacity</span>
                <div className="text-xs font-bold text-[#E2E8F0]">{plantCapacity.toLocaleString()} units</div>
              </div>
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px] block uppercase mb-1 font-bold">Capacity Utilization</span>
                <div className={`text-xs font-bold ${attemptedProductionTotal > plantCapacity ? "text-rose-400" : "text-emerald-400"}`}>
                  {((attemptedProductionTotal / (plantCapacity > 0 ? plantCapacity : 1)) * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. LEAN TQM INITIATIVE CARD */}
        <div className="bg-[#121622]/90 border border-slate-800/60 border-l-4 border-indigo-500 p-6 rounded-2xl shadow-xl space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-slate-800/40 pb-4 mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                  <Settings size={14} className="text-cyan-400" /> Lean TQM & Six Sigma Quality Systems
                </h3>
                <p className="text-[10px] text-slate-400 font-sans mt-0.5">Permanent manufacturing process improvements</p>
              </div>
              <span className="bg-indigo-950/45 text-indigo-400 border border-indigo-900/50 text-[10px] uppercase font-bold px-3 py-1 rounded-lg">
                Savings: {(company.tqmSavings * 100).toFixed(1)}%
              </span>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-300 font-sans mb-4">
              Unlike marketing or standard R&D which decay over time, TQM investments in Green Energy, Six Sigma, and Lean permanent initiatives improve your factory’s operating metrics forever. Every $10,000 invested reduces unit variable costs permanently.
            </p>

            <div className="space-y-4">
              <div className="space-y-2 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner">
                <div className="flex justify-between text-[10px] uppercase">
                  <span className="text-slate-400">TQM Initiative Funding:</span>
                  <span className="text-cyan-400 font-bold">${decisions.tqmSpend.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="1000"
                  value={decisions.tqmSpend}
                  onChange={(e) => updateCorporate("tqmSpend", parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
                />
                <span className="text-[8px] text-[#718096] block font-sans">Max permanent variable cost savings cap: 40%</span>
              </div>
            </div>
          </div>

          {/* Savings visual comparison */}
          <div className="border-t border-slate-800/40 pt-4 space-y-3">
            <div className="text-[9px] uppercase font-bold text-[#718096] tracking-wider mb-2">TQM Variable Cost Savings feedback</div>
            
            <div className="space-y-2">
              {/* Low end variable cost line */}
              <div className="flex justify-between items-center bg-slate-950/20 p-3.5 rounded-xl border border-slate-800/30 shadow-inner">
                <span className="text-[10px] text-slate-400">CoreX Var Cost:</span>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-slate-500 line-through">${baseVarLow.toFixed(1)}</span>
                  <ArrowRight size={11} className="text-slate-600" />
                  <span className="text-emerald-400 font-bold font-mono">${actualVarLow.toFixed(2)}</span>
                </div>
              </div>

              {/* High end variable cost line */}
              <div className="flex justify-between items-center bg-slate-950/20 p-3.5 rounded-xl border border-slate-800/30 shadow-inner">
                <span className="text-[10px] text-slate-400">PrimeX Var Cost:</span>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-slate-500 line-through">${baseVarHigh.toFixed(1)}</span>
                  <ArrowRight size={11} className="text-slate-600" />
                  <span className="text-emerald-400 font-bold font-mono">${actualVarHigh.toFixed(2)}</span>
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
