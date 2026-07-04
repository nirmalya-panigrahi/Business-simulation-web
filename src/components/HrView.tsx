import React from "react";
import { 
  Users, 
  Activity, 
  UserMinus, 
  ShieldAlert, 
  Scale, 
  Briefcase,
  Zap,
  TrendingUp
} from "lucide-react";
import { 
  CompanyDecisions, 
  MacroEnvironment, 
  GameConfig, 
  Company 
} from "../gameEngine";

interface HrViewProps {
  decisions: CompanyDecisions;
  setDecisions: React.Dispatch<React.SetStateAction<CompanyDecisions>>;
  macro: MacroEnvironment;
  config: GameConfig;
  company: Company;
}

export const HrView: React.FC<HrViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company
}) => {
  const updateCorporate = (key: keyof CompanyDecisions, val: any) => {
    setDecisions(prev => ({
      ...prev,
      [key]: val
    }));
  };

  // Pre-calculate live HR factors based on decisions
  const attemptedProductionTotal = decisions.lowEnd.productionVolume + decisions.highEnd.productionVolume;
  const standardLimit = decisions.targetEmployees * company.employeeProductivity * 80;
  
  // Overtime ratio estimation
  const estOvertimeRatio = standardLimit > 0 && attemptedProductionTotal > standardLimit
    ? Math.min(0.25, (attemptedProductionTotal - standardLimit) / standardLimit)
    : 0.0;

  // Morale estimation
  const inflationAdjustedBaseSalary = 4000 * macro.cumulativeInflation;
  const salaryRatio = decisions.salary / inflationAdjustedBaseSalary;
  const salarySat = Math.min(1.2, Math.max(0.2, salaryRatio));

  const trainingRatio = decisions.trainingSpend / 150;
  const trainingSat = Math.min(1.15, Math.max(0.6, 0.5 + 0.5 * trainingRatio));

  const overtimePenalty = estOvertimeRatio * 1.5;
  const estMorale = Math.min(1.5, Math.max(0.05, (salarySat * trainingSat) - overtimePenalty));

  // Productivity
  const estProductivity = 0.5 + (estMorale * 0.5);

  // Strike risk indicator
  const isStrikeRiskHigh = estMorale < 0.6;
  const isStrikeActive = macro.activeEvent.isLaborStrike && !decisions.settleStrike;

  return (
    <div className="space-y-6 font-mono text-xs">
      {/* 1. LABOR STRIKE EMERGENCY CONSOLE (Module 6) */}
      {macro.activeEvent.isLaborStrike && (
        <div className={`p-5 border-2 rounded-sm space-y-3 ${decisions.settleStrike ? "bg-emerald-950/20 border-emerald-500/50 text-emerald-300" : "bg-red-950/25 border-red-500/60 text-red-300 animate-pulse"}`}>
          <div className="flex items-start gap-3">
            <ShieldAlert size={20} className="flex-shrink-0 mt-0.5" />
            <div className="space-y-1 font-sans">
              <h4 className="font-bold text-sm uppercase font-mono">LABOR STRIKE THREAT IS CURRENTLY ACTIVE!</h4>
              <p className="text-[11px] leading-relaxed text-slate-300">
                {macro.activeEvent.description} 
              </p>
              {!decisions.settleStrike ? (
                <p className="text-[11px] font-bold text-red-400 font-sans">
                  PROCEEDING WITHOUT SETTLING DISPUTE WILL TRIGGER A DEVASTATING 50% PRODUCTIVITY PENALTY AT THE FACTORY THIS ROUND!
                </p>
              ) : (
                <p className="text-[11px] font-bold text-emerald-400 font-sans">
                  STRIKE SETTLED: You have authorized a $50,000 corporate settlement fee. Factory productivity will remain at full capacity.
                </p>
              )}
            </div>
          </div>
          <div className="pt-2 border-t border-[#2D3748]/50 flex justify-between items-center font-mono">
            <span className="text-[10px] uppercase font-bold text-slate-400">Strike Action Settlement:</span>
            <button
              onClick={() => updateCorporate("settleStrike", !decisions.settleStrike)}
              className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-wider transition ${decisions.settleStrike ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-red-700 hover:bg-red-600 text-white"}`}
            >
              {decisions.settleStrike ? "Strike Settle: YES (Authorize $50,000)" : "Strike Settle: NO (Suffer 50% Cap)"}
            </button>
          </div>
        </div>
      )}

      {/* 2. LABOUR STUDIO DECISIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#151921] border border-[#2D3748] p-5 rounded-sm space-y-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Users size={14} /> Labor Workforce Decisions
          </h3>

          <div className="space-y-4">
            {/* Target employees */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Target Headcount:</span>
                <span className="text-cyan-400 font-bold">{decisions.targetEmployees} <span className="text-slate-500 font-normal">employees</span></span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="150" 
                step="2"
                value={decisions.targetEmployees}
                onChange={(e) => updateCorporate("targetEmployees", parseInt(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <div className="flex justify-between text-[8px] text-[#718096] uppercase pt-0.5 font-sans">
                <span>Current staff: {company.employees} workers</span>
                <span>Recruiting Cost: ${config.recruitingFee} / hire</span>
              </div>
            </div>

            {/* Salary */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Quarterly Salary per Employee:</span>
                <span className="text-cyan-400 font-bold">${decisions.salary.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="2000" 
                max="7000" 
                step="100"
                value={decisions.salary}
                onChange={(e) => updateCorporate("salary", parseInt(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <span className="text-[8px] text-[#718096] block font-sans">Inflation-adjusted benchmark: ${Math.round(4000 * macro.cumulativeInflation)}. Paying below this severely decays morale.</span>
            </div>

            {/* Training spend */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Training Budget per Employee:</span>
                <span className="text-cyan-400 font-bold">${decisions.trainingSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="800" 
                step="25"
                value={decisions.trainingSpend}
                onChange={(e) => updateCorporate("trainingSpend", parseInt(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <span className="text-[8px] text-[#718096] block font-sans">Boosts employee skills & competence. Maximum productive training limit is $800.</span>
            </div>
          </div>
        </div>

        {/* 3. MORALE & DRIFT ESTIMATIONS */}
        <div className="bg-[#151921] border border-[#2D3748] border-l-2 border-indigo-500 p-5 rounded-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5 border-b border-[#2D3748] pb-3 mb-4">
              <Activity size={14} /> Estimated Workforce Morale Cockpit
            </h3>

            <p className="text-[11px] leading-relaxed text-slate-300 font-sans mb-4">
              Workforce morale directly determines employee productivity. Happy staff work faster and produce more units per hour. Unhappy staff resign, creating heavy recruiting and training overheads.
            </p>

            {/* HR drivers breakdown */}
            <div className="space-y-3 font-mono">
              {/* Morale gauge */}
              <div>
                <div className="flex justify-between text-[9px] uppercase text-slate-400 mb-1">
                  <span>Workforce Morale Index:</span>
                  <span className={estMorale >= 1.0 ? "text-emerald-400 font-bold" : estMorale >= 0.7 ? "text-amber-400 font-bold" : "text-rose-500 font-bold"}>
                    {(estMorale * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-[#0B0E14] h-2.5 rounded-sm overflow-hidden border border-[#2D3748]">
                  <div 
                    className={`h-full transition-all duration-300 ${estMorale >= 1.0 ? "bg-emerald-500" : estMorale >= 0.7 ? "bg-amber-500" : "bg-rose-500"}`}
                    style={{ width: `${Math.min(100, estMorale * 100 / 1.5)}%` }}
                  />
                </div>
              </div>

              {/* Productivity gauge */}
              <div>
                <div className="flex justify-between text-[9px] uppercase text-slate-400 mb-1">
                  <span>Workforce Productivity Factor:</span>
                  <span className="text-indigo-400 font-bold">{(estProductivity * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-[#0B0E14] h-2.5 rounded-sm overflow-hidden border border-[#2D3748]">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${Math.min(100, estProductivity * 100 / 1.25)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* HR estimated overhead warning panel */}
          <div className="border-t border-[#2D3748] pt-4 mt-4 space-y-2.5 text-[9px] uppercase">
            <div className="text-slate-400 font-bold mb-1.5">Estimated Recruitment & Morale Metrics:</div>
            
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-[#0B0E14] p-2.5 rounded-sm border border-[#2D3748]/30">
                <span className="text-slate-400 text-[8px] block">Overtime Ratio</span>
                <div className={`font-bold mt-1 ${estOvertimeRatio > 0.15 ? "text-amber-400" : "text-[#E2E8F0]"}`}>
                  {(estOvertimeRatio * 100).toFixed(0)}%
                </div>
              </div>

              <div className="bg-[#0B0E14] p-2.5 rounded-sm border border-[#2D3748]/30">
                <span className="text-slate-400 text-[8px] block">Workforce Limit</span>
                <div className="text-emerald-400 font-bold mt-1">
                  {standardLimit.toLocaleString()} units
                </div>
              </div>
            </div>

            {isStrikeRiskHigh && (
              <div className="bg-amber-950/20 border border-amber-900/40 p-2 text-[9px] text-amber-400 font-sans rounded-sm leading-relaxed flex items-center gap-1.5">
                <Zap size={10} className="flex-shrink-0 text-amber-400" />
                <span>Strike Risk Warning: Workforce morale is below 60%. Raising salary or training is highly recommended.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
