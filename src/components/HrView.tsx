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
  theme?: string;
}

export const HrView: React.FC<HrViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  company,
  theme = "sketch"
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
    <div className={`space-y-8 transition-all duration-300 ${theme === "cyber" ? "text-slate-100 font-mono" : "text-[#2e2a22]"}`}>
      {/* 1. LABOR STRIKE EMERGENCY CONSOLE */}
      {macro.activeEvent.isLaborStrike && (
        <div className={`p-6 border rounded-lg space-y-4 shadow-sm relative transition-all duration-300 ${
          decisions.settleStrike 
            ? theme === "cyber" ? "bg-emerald-950/20 border-emerald-900 text-emerald-200" : "bg-emerald-50 border-emerald-800 text-emerald-950 font-hand" 
            : theme === "cyber" ? "bg-red-950/30 border-red-900 text-red-200 animate-pulse" : "bg-red-50 border-red-800 text-red-950 animate-pulse font-hand"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-red-200 masking-tape -translate-y-2 rotate-1" />
          )}
          <div className="flex items-start gap-4">
            <ShieldAlert size={22} className={`flex-shrink-0 mt-0.5 ${theme === "cyber" ? "text-red-400" : "text-red-700"}`} />
            <div className="space-y-1.5 font-sans">
              <h4 className={`font-bold text-sm uppercase tracking-wide ${theme === "cyber" ? "text-red-400 font-mono" : "text-red-900 font-marker"}`}>LABOR STRIKE THREAT IS ACTIVE!</h4>
              <p className={`text-xs leading-relaxed ${theme === "cyber" ? "text-red-300/80 font-mono" : "text-stone-700"}`}>
                {macro.activeEvent.description} 
              </p>
              {!decisions.settleStrike ? (
                <p className={`text-xs font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>
                  PROCEEDING WITHOUT SETTLING DISPUTE WILL TRIGGER A DEVASTATING 50% PRODUCTIVITY PENALTY AT THE FACTORY THIS ROUND!
                </p>
              ) : (
                <p className={`text-xs font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>
                  STRIKE SETTLED: You have authorized a $50,000 corporate settlement fee. Factory productivity will remain at full capacity.
                </p>
              )}
            </div>
          </div>
          <div className={`pt-3 border-t flex justify-between items-center ${theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-300 border-t-2 font-hand"}`}>
            <span className={`text-xs uppercase font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500"}`}>Strike Action Settlement:</span>
            <button
              onClick={() => updateCorporate("settleStrike", !decisions.settleStrike)}
              className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-sm ${
                decisions.settleStrike 
                  ? theme === "cyber" ? "bg-emerald-900/60 hover:bg-emerald-800 text-emerald-100 border border-emerald-800 font-mono" : "bg-emerald-700 hover:bg-emerald-600 text-white font-marker" 
                  : theme === "cyber" ? "bg-red-950/60 hover:bg-red-900 text-red-100 border border-red-800 font-mono" : "bg-red-800 hover:bg-red-700 text-white font-marker"
              }`}
            >
              {decisions.settleStrike ? "Strike Settle: YES (Authorize $50,000)" : "Strike Settle: NO (Suffer 50% Cap)"}
            </button>
          </div>
        </div>
      )}

      {/* 2. LABOUR STUDIO DECISIONS */}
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
            <Users size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Labor Workforce Decisions
          </h3>

          <div className="space-y-5">
            {/* Target employees */}
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Target Headcount:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{decisions.targetEmployees} employees</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="150" 
                step="2"
                value={decisions.targetEmployees}
                onChange={(e) => updateCorporate("targetEmployees", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
              <div className={`flex justify-between text-[10px] font-bold pt-1 border-t mt-1 ${
                theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-200 text-stone-500 font-hand"
              }`}>
                <span>Current staff: {company.employees} workers</span>
                <span>Recruiting Cost: ${config.recruitingFee} / hire</span>
              </div>
            </div>

            {/* Salary */}
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Quarterly Salary per Employee:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>${decisions.salary.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="2000" 
                max="7000" 
                step="100"
                value={decisions.salary}
                onChange={(e) => updateCorporate("salary", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
              <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Inflation benchmark: ${Math.round(4000 * macro.cumulativeInflation)}. Paying below this severely decays morale.</span>
            </div>

            {/* Training spend */}
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Training Budget per Employee:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>${decisions.trainingSpend.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="800" 
                step="25"
                value={decisions.trainingSpend}
                onChange={(e) => updateCorporate("trainingSpend", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
              <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Boosts employee skills & competence. Maximum productive training limit is $800.</span>
            </div>
          </div>
        </div>

        {/* 3. MORALE & DRIFT ESTIMATIONS */}
        <div className={`p-6 rounded-lg shadow-sm flex flex-col justify-between relative transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 right-10 w-8 h-4 bg-blue-200/20 masking-tape -translate-y-2.5 rotate-[-1deg]" />
          )}
          <div>
            <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b pb-4 mb-4 ${
              theme === "cyber" ? "text-cyan-400 border-slate-800" : "text-stone-800 border-stone-200 font-marker"
            }`}>
              <Activity size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Estimated Workforce Morale Cockpit
            </h3>

            <p className={`text-xs leading-relaxed ${theme === "cyber" ? "text-slate-400" : "text-stone-600 font-sans mb-5"}`}>
              Workforce morale directly determines employee productivity. Happy staff work faster and produce more units per hour. Unhappy staff resign, creating heavy recruiting and training overheads.
            </p>

            {/* HR drivers breakdown */}
            <div className={`space-y-4 text-xs font-bold ${theme === "cyber" ? "font-mono" : "font-hand"}`}>
              {/* Morale gauge */}
              <div>
                <div className={`flex justify-between text-[11px] uppercase mb-1.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500"}`}>
                  <span>Workforce Morale Index:</span>
                  <span className={`font-bold ${
                    estMorale >= 1.0 ? "text-emerald-400" : estMorale >= 0.7 ? "text-amber-400" : "text-red-400"
                  }`}>
                    {(estMorale * 100).toFixed(0)}%
                  </span>
                </div>
                <div className={`w-full h-3.5 rounded border p-[2px] shadow-inner ${
                  theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-[#faf8f5] border-stone-300"
                }`}>
                  <div 
                    className={`h-full rounded-sm transition-all duration-300 ${estMorale >= 1.0 ? "bg-emerald-500" : estMorale >= 0.7 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${Math.min(100, estMorale * 100 / 1.5)}%` }}
                  />
                </div>
              </div>

              {/* Productivity gauge */}
              <div>
                <div className={`flex justify-between text-[11px] uppercase mb-1.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500"}`}>
                  <span>Workforce Productivity Factor:</span>
                  <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-indigo-800"}`}>{(estProductivity * 100).toFixed(0)}%</span>
                </div>
                <div className={`w-full h-3.5 rounded border p-[2px] shadow-inner ${
                  theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-[#faf8f5] border-stone-300"
                }`}>
                  <div 
                    className={`h-full rounded-sm transition-all duration-300 ${theme === "cyber" ? "bg-cyan-500" : "bg-indigo-700"}`}
                    style={{ width: `${Math.min(100, estProductivity * 100 / 1.25)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* HR estimated overhead warning panel */}
          <div className={`border-t pt-4 mt-5 space-y-3 text-xs font-bold ${
            theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-200 border-t-2 font-hand"
          }`}>
            <div className={`font-bold mb-1 ${theme === "cyber" ? "text-slate-400" : "text-stone-500"}`}>Estimated Recruitment & Morale Metrics:</div>
            
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className={`p-3 rounded border transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Overtime Ratio</span>
                <div className={`font-bold text-sm mt-1 font-mono ${estOvertimeRatio > 0.15 ? "text-red-400" : "text-stone-800"}`}>
                  {(estOvertimeRatio * 100).toFixed(0)}%
                </div>
              </div>

              <div className={`p-3 rounded border transition-colors ${
                theme === "cyber" ? "bg-[#0b0e14]/40 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
              }`}>
                <span className={`text-[10px] block ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Workforce Limit</span>
                <div className={`font-bold text-sm mt-1 font-mono ${theme === "cyber" ? "text-emerald-400" : "text-emerald-700"}`}>
                  {standardLimit.toLocaleString()} units
                </div>
              </div>
            </div>

            {isStrikeRiskHigh && (
              <div className={`p-3 text-xs rounded leading-relaxed flex items-center gap-2 mt-2 shadow-sm border transition-colors ${
                theme === "cyber" 
                  ? "bg-[#2d2212]/60 border-amber-900 text-amber-200" 
                  : "bg-[#fef3c7] border-amber-500 text-amber-950 font-sans"
              }`}>
                <Zap size={11} className={theme === "cyber" ? "text-amber-400 flex-shrink-0" : "flex-shrink-0 text-amber-700"} />
                <span className={theme === "cyber" ? "text-amber-200/90" : ""}>Strike Risk Warning: Workforce morale is below 60%. Raising salary or training is highly recommended.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
