import React, { useState } from "react";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  HelpCircle,
  FileText,
  Briefcase,
  Layers,
  Award,
  Zap,
  Globe,
  Leaf,
  Database,
  Lock,
  Unlock,
  Package
} from "lucide-react";
import { 
  CompanyDecisions, 
  MacroEnvironment, 
  GameConfig, 
  FinancialReport,
  Company 
} from "../gameEngine";

interface FinanceViewProps {
  decisions: CompanyDecisions;
  setDecisions: React.Dispatch<React.SetStateAction<CompanyDecisions>>;
  macro: MacroEnvironment;
  config: GameConfig;
  latestApex: FinancialReport;
  latestByte: FinancialReport;
  selectedCpuId: string;
  setSelectedCpuId: (id: string) => void;
  selectedCpuName: string;
  companies: Company[];
  theme?: string;
}

export const FinanceView: React.FC<FinanceViewProps> = ({
  decisions,
  setDecisions,
  macro,
  config,
  latestApex,
  latestByte,
  selectedCpuId,
  setSelectedCpuId,
  selectedCpuName,
  companies,
  theme = "sketch"
}) => {
  const [activeLedgerTab, setActiveLedgerTab] = useState<"income" | "balance" | "cashflow">("income");

  const updateFinanceValue = (key: keyof CompanyDecisions, val: any) => {
    setDecisions(prev => ({
      ...prev,
      [key]: val
    }));
  };

  // Safe rendering helpers
  const formatValue = (val: any) => {
    if (val === undefined || val === null || isNaN(val)) return "$0";
    return `$${Math.round(val).toLocaleString()}`;
  };

  const formatShareValue = (val: any) => {
    if (val === undefined || val === null || isNaN(val)) return "0";
    return Math.round(val).toLocaleString();
  };

  // Industry Report Unlocked indicator
  const reportUnlocked = latestApex.industryReportUnlocked || false;

  // Mask function for competitor private data if the report is locked (Fog of War)
  const maskCompetitorVal = (val: any, isPrivate: boolean, formatFn: (v: any) => string = formatValue) => {
    if (isPrivate && !reportUnlocked) {
      return "??? [Locked]";
    }
    return formatFn(val);
  };

  return (
    <div className={`space-y-8 transition-all duration-300 ${theme === "cyber" ? "text-slate-100 font-mono" : "text-[#2e2a22]"}`}>
      {/* FOG OF WAR INDUSTRIAL SECURITY HEADER */}
      <div className={`p-6 rounded-lg border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 shadow-sm relative ${
        reportUnlocked 
          ? theme === "cyber" ? "bg-emerald-950/20 border-emerald-900 text-emerald-200" : "bg-emerald-50 border-emerald-800 text-emerald-950" 
          : theme === "cyber" ? "bg-amber-950/20 border-amber-900 text-amber-200" : "bg-amber-50 border-amber-800 text-amber-950"
      }`}>
        {theme === "sketch" && (
          <div className="absolute top-0 right-10 w-8 h-4 bg-yellow-200/40 masking-tape -translate-y-2 rotate-2" />
        )}
        <div className="flex items-center gap-4">
          <div className={`p-3 rounded border shrink-0 flex items-center justify-center ${
            theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-[#faf8f5] border-stone-300 shadow-inner"
          }`}>
            {reportUnlocked ? (
              <Unlock className="text-emerald-500 flex-shrink-0 animate-bounce" size={22} />
            ) : (
              <Lock className="text-amber-500 flex-shrink-0 animate-pulse" size={22} />
            )}
          </div>
          <div>
            <h4 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
              theme === "cyber" ? "" : "font-marker"
            }`}>
              Competitive Intelligence Status: <span className={reportUnlocked ? (theme === "cyber" ? "text-emerald-400" : "text-emerald-800") : (theme === "cyber" ? "text-amber-400" : "text-amber-800")}>{reportUnlocked ? "UNLOCKED" : "FOG OF WAR ACTIVE"}</span>
            </h4>
            <p className={`text-xs mt-1 leading-relaxed ${theme === "cyber" ? "text-slate-400" : "text-stone-600 font-sans"}`}>
              {reportUnlocked 
                ? "Full industry report acquired! Rival private spend, capacities, and customer utilities are fully visible in the comparison tables."
                : "Competitor marketing, R&D, operations capacity and ESG metrics are classified as private. Allocate >= $15,000 to lift the Fog of War."}
            </p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded border shrink-0 ${
          theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800 font-mono text-xs text-slate-400" : "bg-[#faf8f5] border-stone-300 font-hand font-bold text-xs"
        }`}>
          <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500 uppercase"}>Unlock threshold:</span>
          <span className={theme === "cyber" ? "text-cyan-400 font-bold" : "text-stone-800 font-mono"}>$15,000 / Q</span>
        </div>
      </div>

      {/* 1. ADVANCED MODULES & STRATEGIC BOARD DECK */}
      <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
        theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
      }`}>
        {theme === "sketch" && (
          <div className="absolute top-0 right-10 w-8 h-4 bg-blue-200/20 masking-tape -translate-y-2 rotate-1" />
        )}
        <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
          theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
        }`}>
          <Layers size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Strategic Decisions & Supply Chain Hedging
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 10: Market Research Slider */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span className="flex items-center gap-1"><Database size={11} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Market Research:</span>
                <span className={`font-bold ${decisions.marketResearchSpend && decisions.marketResearchSpend >= 15000 ? "text-emerald-400" : "text-amber-400"}`}>
                  ${(decisions.marketResearchSpend ?? 0).toLocaleString()}
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="1000"
                value={decisions.marketResearchSpend ?? 0}
                onChange={(e) => updateFinanceValue("marketResearchSpend", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              Funding competitive intelligence buys the Quarter Report. This unlocks your rivals' private COGS, marketing spend, and customer utility indices!
            </div>
          </div>

          {/* Module 11: ESG & Sustainability Slider */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span className="flex items-center gap-1"><Leaf size={11} className={theme === "cyber" ? "text-emerald-400" : "text-emerald-700"} /> ESG & Sustainability:</span>
                <span className="text-emerald-400 font-bold">${(decisions.greenInitiativeSpend ?? 0).toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="1000"
                value={decisions.greenInitiativeSpend ?? 0}
                onChange={(e) => updateFinanceValue("greenInitiativeSpend", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                }`}
              />
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              Funding clean energy and green manufacturing increases your corporate ESG rating, permanently reduces factory emissions per unit, and completely exempts you from carbon taxes.
            </div>
          </div>

          {/* Module 12: Supply Chain Hedging Options */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div>
              <div className={`flex justify-between text-xs font-bold mb-2 ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span className="flex items-center gap-1"><Package size={11} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Procurement Type:</span>
                <span className={`font-bold uppercase ${theme === "cyber" ? "text-cyan-400" : "text-amber-800"}`}>{decisions.rawMaterialProcurement ?? "spot"}</span>
              </div>
              <div className={`grid grid-cols-2 gap-2 font-bold ${theme === "cyber" ? "font-mono" : "font-hand"}`}>
                <button
                  type="button"
                  onClick={() => updateFinanceValue("rawMaterialProcurement", "spot")}
                  className={`py-2 text-xs uppercase transition-all rounded border ${
                    decisions.rawMaterialProcurement === "spot" || !decisions.rawMaterialProcurement 
                      ? theme === "cyber" ? "bg-cyan-950/40 text-cyan-400 border-cyan-800 shadow-sm" : "bg-amber-100 text-amber-950 border-amber-800 shadow-sm"
                      : theme === "cyber" ? "bg-transparent text-slate-600 border-slate-800 hover:bg-slate-900" : "bg-transparent text-stone-400 border-stone-300 hover:bg-stone-100"
                  }`}
                >
                  Spot Market
                </button>
                <button
                  type="button"
                  onClick={() => updateFinanceValue("rawMaterialProcurement", "contract")}
                  className={`py-2 text-xs uppercase transition-all rounded border ${
                    decisions.rawMaterialProcurement === "contract"
                      ? theme === "cyber" ? "bg-cyan-950/40 text-cyan-400 border-cyan-800 shadow-sm" : "bg-indigo-100 text-indigo-950 border-indigo-800 shadow-sm"
                      : theme === "cyber" ? "bg-transparent text-slate-600 border-slate-800 hover:bg-slate-900" : "bg-transparent text-stone-400 border-stone-300 hover:bg-stone-100"
                  }`}
                >
                  Forward Contract
                </button>
              </div>
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              <strong>Spot Price:</strong> ${latestApex.rawMaterialSpotPrice.toFixed(2)}/unit. <br />
              <strong>Forward Contract:</strong> Locks procurement at $15.00/unit for 3 quarters, protecting against volatile price spikes!
              {latestApex.contractRemainingRounds > 0 && (
                <div className={`font-bold mt-1 ${theme === "cyber" ? "text-cyan-400" : "text-indigo-800 font-hand"}`}>Contract Active: {latestApex.contractRemainingRounds} quarters remaining.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. CAPITAL RESTRUCTURE CONTROL CARD */}
      <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
        theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
      }`}>
        {theme === "sketch" && (
          <div className="absolute top-0 right-10 w-8 h-4 bg-yellow-200/40 masking-tape -translate-y-2 rotate-[-2deg]" />
        )}
        <h3 className={`text-sm font-bold uppercase tracking-wider flex items-center gap-2 ${
          theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"
        }`}>
          <Briefcase size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Corporate Finance & Capital Operations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Shares adjustment (buyback vs issue) */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Equity Share Adjustments:</span>
                <span className={`font-bold ${
                  decisions.sharesAdjustment && decisions.sharesAdjustment > 0 
                    ? (theme === "cyber" ? "text-emerald-400" : "text-emerald-800") 
                    : decisions.sharesAdjustment && decisions.sharesAdjustment < 0 
                    ? "text-red-400" 
                    : "text-slate-500"
                }`}>
                  {decisions.sharesAdjustment && decisions.sharesAdjustment > 0 ? `Issue +${decisions.sharesAdjustment.toLocaleString()}` : decisions.sharesAdjustment && decisions.sharesAdjustment < 0 ? `Repurchase ${Math.abs(decisions.sharesAdjustment).toLocaleString()}` : "Hold Constant"}
                </span>
              </div>
              <input 
                type="range" 
                min="-15000" 
                max="15000" 
                step="1000"
                value={decisions.sharesAdjustment ?? 0}
                onChange={(e) => updateFinanceValue("sharesAdjustment", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              Issue shares to raise capital immediately. Repurchase outstanding shares (Buyback) to raise your EPS and stock price permanently.
            </div>
          </div>

          {/* Debt adjustment (borrow vs repay) */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Debt Operations:</span>
                <span className={`font-bold ${
                  decisions.debtAdjustment && decisions.debtAdjustment > 0 
                    ? (theme === "cyber" ? "text-emerald-400" : "text-emerald-800") 
                    : decisions.debtAdjustment && decisions.debtAdjustment < 0 
                    ? "text-red-400" 
                    : "text-slate-500"
                }`}>
                  {decisions.debtAdjustment && decisions.debtAdjustment > 0 ? `Borrow +${formatValue(decisions.debtAdjustment)}` : decisions.debtAdjustment && decisions.debtAdjustment < 0 ? `Payback ${formatValue(Math.abs(decisions.debtAdjustment))}` : "Unchanged"}
                </span>
              </div>
              <input 
                type="range" 
                min="-100000" 
                max="100000" 
                step="5000"
                value={decisions.debtAdjustment ?? 0}
                onChange={(e) => updateFinanceValue("debtAdjustment", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-cyan-500" : "bg-stone-300 accent-stone-800"
                }`}
              />
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              Borrow cash to invest in capacity or Lean systems. Pay back principal to reduce quarterly Interest expenses. Interest rate: {(macro.centralInterestRate * 100).toFixed(1)}%.
            </div>
          </div>

          {/* Dividend Payouts */}
          <div className={`space-y-3 p-4 rounded border shadow-inner flex flex-col justify-between transition-colors ${
            theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800" : "bg-[#faf8f5] border border-stone-200"
          }`}>
            <div className="space-y-2">
              <div className={`flex justify-between text-xs font-bold ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
                <span>Quarterly Dividend:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{formatValue(decisions.dividendsPaid)}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="50000" 
                step="1000"
                value={decisions.dividendsPaid}
                onChange={(e) => updateFinanceValue("dividendsPaid", parseInt(e.target.value))}
                className={`w-full cursor-pointer h-1.5 rounded appearance-none ${
                  theme === "cyber" ? "bg-slate-800 accent-emerald-500" : "bg-stone-300 accent-emerald-700"
                }`}
              />
            </div>
            <div className={`text-[11px] leading-relaxed pt-2 border-t border-dashed mt-1 ${
              theme === "cyber" ? "border-slate-800 text-slate-500 font-mono" : "border-stone-200 text-stone-500 font-sans"
            }`}>
              Distribute cash surplus directly to equity holders. This instantly builds investor sentiment, boosting your firm’s valuation/stock price!
            </div>
          </div>
        </div>

        {/* EMERGENCY LOAN SQUEEZE WARNINGS */}
        {latestApex.emergencyLoanTaken > 0 && (
          <div className={`border p-5 rounded-lg flex items-start gap-4 animate-pulse shadow-sm relative transition-colors ${
            theme === "cyber" ? "bg-red-950/30 border-red-950 text-red-200" : "bg-red-50 border-2 border-red-800 text-red-950 font-hand leading-relaxed"
          }`}>
            {theme === "sketch" && (
              <div className="absolute top-0 right-10 w-8 h-4 bg-red-200 masking-tape -translate-y-2 rotate-1" />
            )}
            <Zap size={20} className={`flex-shrink-0 mt-0.5 ${theme === "cyber" ? "text-red-400" : "text-red-700"}`} />
            <div className="font-sans">
              <h4 className={`font-bold text-sm uppercase tracking-wide ${theme === "cyber" ? "text-red-400 font-mono" : "text-red-900 font-marker"}`}>THE "BIG SQUEEZE" CRITICAL OVERDRAFT ACTIVE!</h4>
              <p className={`text-xs mt-1 leading-relaxed ${theme === "cyber" ? "text-red-300/80 font-mono" : "text-stone-700"}`}>
                Your cash reserves fell below zero in previous quarters. The engine executed an emergency capital line of credit of <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold font-mono"}>${Math.round(latestApex.emergencyLoanTaken).toLocaleString()}</span>. This has triggered a <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold font-mono"}>10% premium interest rate penalty</span> and a <span className={theme === "cyber" ? "text-red-400 font-bold" : "text-red-700 font-bold font-mono"}>25% stock price devaluation</span> penalty!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3. THE COMPREHENSIVE GAAP SIDE-BY-SIDE COMPARATIVE LEDGER */}
      <div className={`p-6 rounded-lg shadow-sm space-y-6 relative transition-all duration-300 ${
        theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fcfbf9] border-2 border-stone-800"
      }`}>
        <div className={`flex flex-col md:flex-row justify-between items-center gap-4 border-b pb-5 ${theme === "cyber" ? "border-slate-800" : "border-stone-800 border-b-2"}`}>
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded border shrink-0 flex items-center justify-center ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-slate-300" : "bg-[#faf8f5] border-stone-300 text-stone-700 shadow-inner"
            }`}>
              <FileText size={16} />
            </div>
            <div>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${theme === "cyber" ? "text-cyan-400" : "text-stone-800 font-marker"}`}>GAAP Regulatory Ledger Comparison</h3>
              <p className={`text-[11px] mt-0.5 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sans"}`}>Compare current financial statements side-by-side with rivals</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Competitor select dropdown */}
            <div className={`flex items-center gap-2 font-bold text-xs ${theme === "cyber" ? "font-mono text-slate-400" : "font-hand"}`}>
              <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500 uppercase"}>Compare Vs:</span>
              <select
                value={selectedCpuId}
                onChange={(e) => setSelectedCpuId(e.target.value)}
                className={`border rounded px-3 py-1 text-xs font-mono shadow-inner cursor-pointer focus:outline-none transition-colors ${
                  theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-slate-200 focus:border-cyan-500" : "bg-[#faf8f5] border-stone-300 text-stone-800 focus:border-stone-800"
                }`}
              >
                {companies.filter(c => c.isAI).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Statement select buttons */}
            <div className={`flex border p-1 rounded shadow-inner font-bold text-xs transition-colors ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-[#faf8f5] border-stone-300"
            }`}>
              <button
                onClick={() => setActiveLedgerTab("income")}
                className={`px-4 py-1 uppercase transition-all rounded ${
                  activeLedgerTab === "income" 
                    ? theme === "cyber" ? "bg-cyan-500 text-[#0b0e14] font-bold" : "bg-stone-800 text-white font-bold" 
                    : theme === "cyber" ? "text-slate-500 hover:text-slate-200" : "text-stone-500 hover:text-stone-800 font-hand"
                }`}
              >
                Income
              </button>
              <button
                onClick={() => setActiveLedgerTab("balance")}
                className={`px-4 py-1 uppercase transition-all rounded ${
                  activeLedgerTab === "balance" 
                    ? theme === "cyber" ? "bg-cyan-500 text-[#0b0e14] font-bold" : "bg-stone-800 text-white font-bold" 
                    : theme === "cyber" ? "text-slate-500 hover:text-slate-200" : "text-stone-500 hover:text-stone-800 font-hand"
                }`}
              >
                Balance
              </button>
              <button
                onClick={() => setActiveLedgerTab("cashflow")}
                className={`px-4 py-1 uppercase transition-all rounded ${
                  activeLedgerTab === "cashflow" 
                    ? theme === "cyber" ? "bg-cyan-500 text-[#0b0e14] font-bold" : "bg-stone-800 text-white font-bold" 
                    : theme === "cyber" ? "text-slate-500 hover:text-slate-200" : "text-stone-500 hover:text-stone-800 font-hand"
                }`}
              >
                Cash Flow
              </button>
            </div>
          </div>
        </div>

        {/* COMPARATIVE TABLES */}
        <div className="overflow-x-auto">
          {activeLedgerTab === "income" && (
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className={`border-b text-[10px] uppercase font-bold ${theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-800 text-stone-500"}`}>
                  <th className="py-2.5">Comparative Line Item</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-stone-800"}`}>Apex Corp (You)</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{selectedCpuName} (CPU)</th>
                  <th className="py-2.5 text-right pl-4">Segment Details</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme === "cyber" ? "divide-slate-800/60" : "divide-stone-200"}`}>
                <tr>
                  <td className={`py-3 font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>Revenue (Gross Sales)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{formatValue(latestApex.revenue)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestByte.revenue)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Low & High segments total across Regions</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Cost of Goods Sold (COGS)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.cogs)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.cogs, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Variables + Labor + Inventory + Tariffs & Shipping</td>
                </tr>
                <tr className={`font-bold border-y transition-colors ${
                  theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800 text-slate-200" : "bg-[#faf8f5] border-stone-300"
                }`}>
                  <td className="py-3 pl-2">Gross Margin Profit</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{formatValue(latestApex.grossProfit)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{maskCompetitorVal(latestByte.grossProfit, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Sales profit pre-operating expenses</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>SG&A (Marketing & R&D)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>
                    {formatValue((latestApex.lowEnd?.marketingSpend ?? 0) + (latestApex.lowEnd?.qualityRDSpend ?? 0) + (latestApex.highEnd?.marketingSpend ?? 0) + (latestApex.highEnd?.qualityRDSpend ?? 0))}
                  </td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>
                    {maskCompetitorVal(
                      (latestByte.lowEnd?.marketingSpend ?? 0) + (latestByte.lowEnd?.qualityRDSpend ?? 0) + (latestByte.highEnd?.marketingSpend ?? 0) + (latestByte.highEnd?.qualityRDSpend ?? 0),
                      true
                    )}
                  </td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Sales, General & Admin</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Operating Overhead & Plant Costs</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue((latestApex.fixedPlantCosts ?? 0) + (latestApex.adminCosts ?? 0))}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal((latestByte.fixedPlantCosts ?? 0) + (latestByte.adminCosts ?? 0), true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Capacity maintenance + base admin</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Workforce Recruitment & Morale Spending</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>
                    {formatValue((latestApex.recruitingCosts ?? 0) + (latestApex.severanceCosts ?? 0))}
                  </td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>
                    {maskCompetitorVal((latestByte.recruitingCosts ?? 0) + (latestByte.severanceCosts ?? 0), true)}
                  </td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Morale boosts & recruiting overheads</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Carbon Emission Tax</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{formatValue(latestApex.carbonTaxPaid ?? 0)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{maskCompetitorVal(latestByte.carbonTaxPaid ?? 0, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Environmental levy on unit manufacturing emissions</td>
                </tr>
                <tr className={`font-bold border-y transition-colors ${
                  theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800 text-slate-200" : "bg-[#faf8f5] border-stone-300"
                }`}>
                  <td className="py-3 pl-2">EBITDA</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{formatValue(latestApex.ebitda)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{maskCompetitorVal(latestByte.ebitda, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Earnings pre-depreciation & tax</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Depreciation & Amortization</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.depreciationExpense)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.depreciationExpense, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>10% plant book-value depreciation</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Debt Interest Expense</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{formatValue(latestApex.interestExpense)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{maskCompetitorVal(latestByte.interestExpense, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Charged on active leverage lines</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>Taxes Paid</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.taxes)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.taxes, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>30% corporate standard tax rate</td>
                </tr>
                <tr className={`font-bold border-t-2 text-sm transition-colors ${
                  theme === "cyber" ? "bg-emerald-950/20 border-slate-800 text-slate-100" : "bg-[#f0fdf4] border-stone-800 text-stone-900"
                }`}>
                  <td className="py-3.5 text-sm uppercase pl-2">GAAP Net Operating Profit</td>
                  <td className={`py-3.5 text-right text-sm font-extrabold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{formatValue(latestApex.netIncome)}</td>
                  <td className={`py-3.5 text-right text-sm font-bold ${theme === "cyber" ? "text-slate-200" : "text-stone-900"}`}>{formatValue(latestByte.netIncome)}</td>
                  <td className={`py-3.5 text-right font-sans text-xs pl-4 ${theme === "cyber" ? "text-emerald-500/80" : "text-emerald-800"}`}>Ultimate Bottom-Line</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeLedgerTab === "balance" && (
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className={`border-b text-[10px] uppercase font-bold ${theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-800 text-stone-500"}`}>
                  <th className="py-2.5">Comparative Line Item</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-stone-800"}`}>Apex Corp (You)</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{selectedCpuName} (CPU)</th>
                  <th className="py-2.5 text-right pl-4">Ledger Accounting Details</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme === "cyber" ? "divide-slate-800/60" : "divide-stone-200"}`}>
                <tr className="font-bold">
                  <td className={`py-3 ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>ASSETS: Current Cash Liquidity</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{formatValue(latestApex.cash)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.cash, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Liquid reserves available</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>ASSETS: Finished Stock Inventory Value</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.inventoryValue)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.inventoryValue, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Unsold inventory held at cost</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>ASSETS: Net Property, Plant & Equipment (PP&E)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.propertyPlantEquipment)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.propertyPlantEquipment, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Value of capacity plant post-depreciation</td>
                </tr>
                <tr className={`font-bold border-t transition-colors ${
                  theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800 border-t-slate-800 text-slate-200" : "bg-[#faf8f5] border-stone-800"
                }`}>
                  <td className="py-3 pl-2">TOTAL ASSETS (A)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{formatValue(latestApex.totalAssets)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-emerald-400" : "text-emerald-800"}`}>{maskCompetitorVal(latestByte.totalAssets, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Sum of cash, inventory, and plant book values</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>LIABILITIES: Outstanding Borrowed Debt</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{formatValue(latestApex.debt)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-red-400" : "text-red-700"}`}>{maskCompetitorVal(latestByte.debt, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Active bank leverages</td>
                </tr>
                <tr className="font-bold">
                  <td className={`py-3 ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>EQUITY: Shareholders' Common Capital</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>{formatValue(latestApex.totalEquity)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.totalEquity, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Corporate net-worth balance</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>EQUITY: Common Shares Outstanding</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatShareValue(latestApex.sharesOutstanding ?? 100000)} shares</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.sharesOutstanding ?? 100000, true, formatShareValue)} shares</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Equity dilution gauge</td>
                </tr>
                <tr className={`font-bold border-t-2 text-sm transition-colors ${
                  theme === "cyber" ? "bg-emerald-950/20 border-slate-800 text-slate-100" : "bg-[#f0fdf4] border-stone-800 text-stone-900"
                }`}>
                  <td className="py-3.5 text-sm uppercase pl-2">TOTAL LIABILITIES & EQUITY (L + E)</td>
                  <td className={`py-3.5 text-right text-sm font-extrabold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{formatValue(latestApex.totalAssets)}</td>
                  <td className={`py-3.5 text-right text-sm font-bold ${theme === "cyber" ? "text-slate-200" : "text-indigo-900"}`}>{maskCompetitorVal(latestByte.totalAssets, true)}</td>
                  <td className={`py-3.5 text-right font-sans text-xs pl-4 ${theme === "cyber" ? "text-emerald-500/80" : "text-emerald-800"}`}>Perfect GAAP balance</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeLedgerTab === "cashflow" && (
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className={`border-b text-[10px] uppercase font-bold ${theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-800 text-stone-500"}`}>
                  <th className="py-2.5">Comparative Line Item</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-cyan-400" : "text-stone-800"}`}>Apex Corp (You)</th>
                  <th className={`py-2.5 text-right font-bold ${theme === "cyber" ? "text-indigo-400" : "text-indigo-900"}`}>{selectedCpuName} (CPU)</th>
                  <th className="py-2.5 text-right pl-4">Cash Flow Ledger Details</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${theme === "cyber" ? "divide-slate-800/60" : "divide-stone-200"}`}>
                <tr>
                  <td className={`py-3 pl-2 ${theme === "cyber" ? "text-slate-300" : "text-stone-600"}`}>Net Profit Income (Starting Point)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.netIncome)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestByte.netIncome)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Non-adjusted net bottom line</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>(+) Depreciation non-cash addback</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.depreciationExpense)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.depreciationExpense, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Standard non-cash operating addition</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>(-) Change in Working Capital (Inventories)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.changeInWorkingCapital)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.changeInWorkingCapital, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Working assets net absorption adjustment</td>
                </tr>
                <tr className={`font-bold border-y transition-colors ${
                  theme === "cyber" ? "bg-[#0b0e14]/50 border-slate-800 text-slate-200" : "bg-[#faf8f5] border-stone-300"
                }`}>
                  <td className="py-3 pl-2">OPERATING CASH FLOWS (OCF)</td>
                  <td className={`py-3 text-right font-bold ${latestApex.operatingCashFlow >= 0 ? "text-emerald-400" : "text-red-400"}`}>{formatValue(latestApex.operatingCashFlow)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.operatingCashFlow, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Cash generated by core sales processes</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-2 font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-600"}`}>INVESTING CASH FLOWS (CapEx)</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.investingCashFlow)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.investingCashFlow, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Plant capacity purchases</td>
                </tr>
                <tr>
                  <td className={`py-3 pl-4 ${theme === "cyber" ? "text-slate-400" : "text-stone-600"}`}>(-) Shares buybacks & adjustment</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-slate-300" : "text-stone-800"}`}>{formatValue(latestApex.financingCashFlow)}</td>
                  <td className={`py-3 text-right font-bold ${theme === "cyber" ? "text-indigo-400/80" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.financingCashFlow, true)}</td>
                  <td className={`py-3 text-right font-sans pl-4 ${theme === "cyber" ? "text-slate-600" : "text-stone-500"}`}>Principal borrowing & equity actions</td>
                </tr>
                <tr className={`font-bold border-t-2 text-sm transition-colors ${
                  theme === "cyber" ? "bg-emerald-950/20 border-slate-800 text-slate-100" : "bg-[#f0fdf4] border-stone-800 text-stone-900"
                }`}>
                  <td className="py-3.5 text-sm uppercase pl-2">NET QUARTERLY LIQUIDITY VELOCITY</td>
                  <td className={`py-3.5 text-right text-sm font-extrabold ${latestApex.netCashFlow >= 0 ? "text-emerald-400" : "text-red-400"}`}>{formatValue(latestApex.netCashFlow)}</td>
                  <td className={`py-3.5 text-right text-sm font-bold ${theme === "cyber" ? "text-slate-200" : "text-stone-600"}`}>{maskCompetitorVal(latestByte.netCashFlow, true)}</td>
                  <td className={`py-3.5 text-right font-sans text-xs pl-4 ${theme === "cyber" ? "text-emerald-500/80" : "text-emerald-800"}`}>Sum velocity of all corporate assets</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
