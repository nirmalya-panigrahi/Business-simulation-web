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
    <div className="space-y-8 font-mono text-xs">
      {/* 1. LABOR STRIKE EMERGENCY CONSOLE */}
      {macro.activeEvent.isLaborStrike && (
        <div className={`p-6 border-2 rounded-2xl space-y-4 shadow-xl ${decisions.settleStrike ? "bg-emerald-950/20 border-emerald-500/50 text-emerald-300" : "bg-red-950/25 border-red-500/60 text-red-300 animate-pulse"}`}>
          <div className="flex items-start gap-4">
            <ShieldAlert size={22} className="flex-shrink-0 mt-0.5 text-red-400" />
            <div className="space-y-1.5 font-sans">
              <h4 className="font-bold text-sm uppercase font-mono tracking-wide">LABOR STRIKE THREAT IS CURRENTLY ACTIVE!</h4>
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
          <div className="pt-3 border-t border-slate-800/40 flex justify-between items-center font-mono">
            <span className="text-[10px] uppercase font-bold text-slate-400">Strike Action Settlement:</span>
            <button
              onClick={() => updateCorporate("settleStrike", !decisions.settleStrike)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${decisions.settleStrike ? "bg-emerald-600 hover:bg-emerald-500 text-white" : "bg-red-700 hover:bg-red-600 text-white"}`}
            >
              {decisions.settleStrike ? "Strike Settle: YES (Authorize $50,000)" : "Strike Settle: NO (Suffer 50% Cap)"}
            </button>
          </div>
        </div>
      )}

      {/* 2. LABOUR STUDIO DECISIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
            <Users size={14} className="text-cyan-400" /> Labor Workforce Decisions
          </h3>

          <div className="space-y-5">
            {/* Target employees */}
            <div className="space-y-2">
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
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[8px] text-[#718096] uppercase pt-1 font-sans border-t border-slate-800/10 mt-1">
                <span>Current staff: {company.employees} workers</span>
                <span>Recruiting Cost: ${config.recruitingFee} / hire</span>
              </div>
            </div>

            {/* Salary */}
            <div className="space-y-2">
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
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <span className="text-[8.5px] text-[#718096] block font-sans">Inflation-adjusted benchmark: ${Math.round(4000 * macro.cumulativeInflation)}. Paying below this severely decays morale.</span>
            </div>

            {/* Training spend */}
            <div className="space-y-2">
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
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
              <span className="text-[8.5px] text-[#718096] block font-sans">Boosts employee skills & competence. Maximum productive training limit is $800.</span>
            </div>
          </div>
        </div>

        {/* 3. MORALE & DRIFT ESTIMATIONS */}
        <div className="bg-[#121622]/90 border border-slate-800/60 border-l-4 border-indigo-500 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2 border-b border-slate-800/40 pb-4 mb-4">
              <Activity size={14} className="text-indigo-400" /> Estimated Workforce Morale Cockpit
            </h3>

            <p className="text-[11px] leading-relaxed text-slate-300 font-sans mb-5">
              Workforce morale directly determines employee productivity. Happy staff work faster and produce more units per hour. Unhappy staff resign, creating heavy recruiting and training overheads.
            </p>

            {/* HR drivers breakdown */}
            <div className="space-y-4 font-mono">
              {/* Morale gauge */}
              <div>
                <div className="flex justify-between text-[9px] uppercase text-slate-400 mb-1.5 font-bold">
                  <span>Workforce Morale Index:</span>
                  <span className={estMorale >= 1.0 ? "text-emerald-400 font-bold" : estMorale >= 0.7 ? "text-amber-400 font-bold" : "text-rose-500 font-bold"}>
                    {(estMorale * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-slate-950/40 h-3 rounded-lg overflow-hidden border border-slate-800/40 p-[2px] shadow-inner">
                  <div 
                    className={`h-full rounded-md transition-all duration-300 ${estMorale >= 1.0 ? "bg-emerald-500" : estMorale >= 0.7 ? "bg-amber-500" : "bg-rose-500"}`}
                    style={{ width: `${Math.min(100, estMorale * 100 / 1.5)}%` }}
                  />
                </div>
              </div>

              {/* Productivity gauge */}
              <div>
                <div className="flex justify-between text-[9px] uppercase text-slate-400 mb-1.5 font-bold">
                  <span>Workforce Productivity Factor:</span>
                  <span className="text-indigo-400 font-bold font-mono">{(estProductivity * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-slate-950/40 h-3 rounded-lg overflow-hidden border border-slate-800/40 p-[2px] shadow-inner">
                  <div 
                    className="h-full bg-indigo-500 rounded-md transition-all duration-300"
                    style={{ width: `${Math.min(100, estProductivity * 100 / 1.25)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* HR estimated overhead warning panel */}
          <div className="border-t border-slate-800/40 pt-4 mt-5 space-y-3 text-[9px] uppercase">
            <div className="text-slate-400 font-bold mb-1">Estimated Recruitment & Morale Metrics:</div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px] block font-bold">Overtime Ratio</span>
                <div className={`font-extrabold text-sm mt-1 font-mono ${estOvertimeRatio > 0.15 ? "text-amber-400" : "text-[#E2E8F0]"}`}>
                  {(estOvertimeRatio * 100).toFixed(0)}%
                </div>
              </div>

              <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px] block font-bold">Workforce Limit</span>
                <div className="text-emerald-400 font-extrabold text-sm mt-1 font-mono">
                  {standardLimit.toLocaleString()} units
                </div>
              </div>
            </div>

            {isStrikeRiskHigh && (
              <div className="bg-amber-950/20 border border-amber-900/40 p-3 text-[9px] text-amber-400 font-sans rounded-xl leading-relaxed flex items-center gap-2 mt-2 shadow-inner">
                <Zap size={11} className="flex-shrink-0 text-amber-400" />
                <span>Strike Risk Warning: Workforce morale is below 60%. Raising salary or training is highly recommended.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
