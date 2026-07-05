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
  companies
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
    <div className="space-y-8 font-mono text-xs">
      {/* FOG OF WAR INDUSTRIAL SECURITY HEADER */}
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all duration-300 shadow-xl ${reportUnlocked ? "bg-emerald-950/20 border-emerald-500/40" : "bg-slate-900/30 border-slate-800/50"}`}>
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-slate-950/40 border border-slate-800/40 shadow-inner flex items-center justify-center">
            {reportUnlocked ? (
              <Unlock className="text-emerald-400 flex-shrink-0 animate-bounce" size={22} />
            ) : (
              <Lock className="text-amber-500 flex-shrink-0 animate-pulse" size={22} />
            )}
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase text-white tracking-wider flex items-center gap-2">
              Competitive Intelligence Status: <span className={reportUnlocked ? "text-emerald-400" : "text-amber-500"}>{reportUnlocked ? "UNLOCKED" : "FOG OF WAR ACTIVE"}</span>
            </h4>
            <p className="text-[10px] text-slate-300 font-sans mt-1 leading-relaxed">
              {reportUnlocked 
                ? "Full industry report acquired! Rival private spend, capacities, and customer utilities are fully visible in the comparison tables."
                : "Competitor marketing, R&D, operations capacity and ESG metrics are classified as private. Allocate >= $15,000 to lift the Fog of War."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-950/40 px-4 py-2 rounded-xl border border-slate-800/40 shadow-inner shrink-0">
          <span className="text-[9px] text-[#718096] uppercase font-bold">Unlock threshold:</span>
          <span className="text-cyan-400 font-extrabold font-mono text-[11px]">$15,000 / Q</span>
        </div>
      </div>

      {/* 1. ADVANCED MODULES & STRATEGIC BOARD DECK */}
      <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
          <Layers size={14} className="text-cyan-400" /> Strategic Decisions & Supply Chain Hedging
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Module 10: Market Research Slider */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400 flex items-center gap-1"><Database size={11} className="text-cyan-400" /> Market Research:</span>
                <span className={`font-bold ${decisions.marketResearchSpend && decisions.marketResearchSpend >= 15000 ? "text-emerald-400" : "text-amber-500"}`}>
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
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              Funding competitive intelligence buys the Quarter Report. This unlocks your rivals' private COGS, marketing spend, and customer utility indices!
            </div>
          </div>

          {/* Module 11: ESG & Sustainability Slider */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400 flex items-center gap-1"><Leaf size={11} className="text-emerald-400" /> ESG & Sustainability:</span>
                <span className="text-emerald-400 font-bold">${(decisions.greenInitiativeSpend ?? 0).toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="30000" 
                step="1000"
                value={decisions.greenInitiativeSpend ?? 0}
                onChange={(e) => updateFinanceValue("greenInitiativeSpend", parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              Funding clean energy and green manufacturing increases your corporate ESG rating, permanently reduces factory emissions per unit, and completely exempts you from carbon taxes.
            </div>
          </div>

          {/* Module 12: Supply Chain Hedging Options */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div>
              <div className="flex justify-between text-[10px] uppercase mb-2">
                <span className="text-slate-400 flex items-center gap-1"><Package size={11} className="text-amber-400" /> Procurement Type:</span>
                <span className="text-amber-400 font-bold uppercase">{decisions.rawMaterialProcurement ?? "spot"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateFinanceValue("rawMaterialProcurement", "spot")}
                  className={`py-2 text-[9px] font-bold uppercase transition-all duration-200 rounded-lg border ${decisions.rawMaterialProcurement === "spot" || !decisions.rawMaterialProcurement ? "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md" : "bg-transparent text-slate-400 border-slate-850 hover:bg-slate-800/20"}`}
                >
                  Spot Market
                </button>
                <button
                  type="button"
                  onClick={() => updateFinanceValue("rawMaterialProcurement", "contract")}
                  className={`py-2 text-[9px] font-bold uppercase transition-all duration-200 rounded-lg border ${decisions.rawMaterialProcurement === "contract" ? "bg-indigo-500/20 text-indigo-300 border-indigo-500/50 shadow-md" : "bg-transparent text-slate-400 border-slate-850 hover:bg-slate-800/20"}`}
                >
                  Forward Contract
                </button>
              </div>
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              <strong>Spot Price:</strong> ${latestApex.rawMaterialSpotPrice.toFixed(2)}/unit. <br />
              <strong>Forward Contract:</strong> Locks procurement at $15.00/unit for 3 quarters, protecting against volatile price spikes!
              {latestApex.contractRemainingRounds > 0 && (
                <div className="text-indigo-400 font-bold font-mono mt-1">Contract Active: {latestApex.contractRemainingRounds} quarters remaining.</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. CAPITAL RESTRUCTURE CONTROL CARD */}
      <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2">
          <Briefcase size={14} className="text-cyan-400" /> Corporate Finance & Capital Operations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Shares adjustment (buyback vs issue) */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Equity Share Adjustments:</span>
                <span className={`font-bold ${decisions.sharesAdjustment && decisions.sharesAdjustment > 0 ? "text-emerald-400" : decisions.sharesAdjustment && decisions.sharesAdjustment < 0 ? "text-rose-400" : "text-slate-400"}`}>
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
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              Issue shares to raise capital immediately. Repurchase outstanding shares (Buyback) to raise your EPS and stock price permanently.
            </div>
          </div>

          {/* Debt adjustment (borrow vs repay) */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Debt Operations:</span>
                <span className={`font-bold ${decisions.debtAdjustment && decisions.debtAdjustment > 0 ? "text-emerald-400" : decisions.debtAdjustment && decisions.debtAdjustment < 0 ? "text-rose-400" : "text-slate-400"}`}>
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
                className="w-full accent-indigo-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              Borrow cash to invest in capacity or Lean systems. Pay back principal to reduce quarterly Interest expenses. Interest rate: {(macro.centralInterestRate * 100).toFixed(1)}%.
            </div>
          </div>

          {/* Dividend Payouts */}
          <div className="space-y-3 bg-slate-950/40 p-4 rounded-xl border border-slate-800/40 shadow-inner flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] uppercase">
                <span className="text-slate-400">Quarterly Dividend:</span>
                <span className="text-emerald-400 font-bold">{formatValue(decisions.dividendsPaid)}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="50000" 
                step="1000"
                value={decisions.dividendsPaid}
                onChange={(e) => updateFinanceValue("dividendsPaid", parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg appearance-none"
              />
            </div>
            <div className="text-[8.5px] text-[#718096] leading-relaxed font-sans pt-2 border-t border-slate-800/20 mt-1">
              Distribute cash surplus directly to equity holders. This instantly builds investor sentiment, boosting your firm’s valuation/stock price!
            </div>
          </div>
        </div>

        {/* EMERGENCY LOAN SQUEEZE WARNINGS */}
        {latestApex.emergencyLoanTaken > 0 && (
          <div className="bg-rose-950/20 border border-rose-900/40 p-5 rounded-2xl text-rose-400 font-sans leading-relaxed flex items-start gap-4 animate-pulse shadow-xl">
            <Zap size={20} className="flex-shrink-0 text-rose-400 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs font-mono uppercase text-rose-400 tracking-wide">THE "BIG SQUEEZE" CRITICAL OVERDRAFT ACTIVE!</h4>
              <p className="text-[11.5px] text-slate-300 mt-1 leading-relaxed">
                Your cash reserves fell below zero in previous quarters. The engine executed an emergency capital line of credit of <span className="text-rose-400 font-bold font-mono">${Math.round(latestApex.emergencyLoanTaken).toLocaleString()}</span>. This has triggered a <span className="text-rose-400 font-bold font-mono">10% premium interest rate penalty</span> and a <span className="text-rose-400 font-bold font-mono">25% stock price devaluation</span> penalty!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3. THE COMPREHENSIVE GAAP SIDE-BY-SIDE COMPARATIVE LEDGER */}
      <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800/40 pb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shadow-inner flex items-center justify-center">
              <FileText size={16} />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-250">GAAP Regulatory Ledger Comparison</h3>
              <p className="text-[9px] text-[#718096] font-sans mt-0.5">Compare current financial statements side-by-side with rivals</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Competitor select dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-slate-400 uppercase font-bold">Compare Vs:</span>
              <select
                value={selectedCpuId}
                onChange={(e) => setSelectedCpuId(e.target.value)}
                className="bg-slate-950/60 border border-slate-800/50 rounded-xl px-3 py-1.5 text-[10px] font-bold text-indigo-400 focus:outline-none focus:border-indigo-400 font-mono shadow-inner"
              >
                {companies.filter(c => c.isAI).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Statement select buttons */}
            <div className="flex bg-slate-950/60 border border-slate-800/50 p-1 rounded-xl shadow-inner">
              <button
                onClick={() => setActiveLedgerTab("income")}
                className={`px-4 py-1.5 text-[9px] font-bold uppercase transition-all duration-200 rounded-lg ${activeLedgerTab === "income" ? "bg-cyan-500/20 text-cyan-300 font-extrabold shadow-md" : "text-slate-400 hover:text-slate-250"}`}
              >
                Income
              </button>
              <button
                onClick={() => setActiveLedgerTab("balance")}
                className={`px-4 py-1.5 text-[9px] font-bold uppercase transition-all duration-200 rounded-lg ${activeLedgerTab === "balance" ? "bg-cyan-500/20 text-cyan-300 font-extrabold shadow-md" : "text-slate-400 hover:text-slate-250"}`}
              >
                Balance
              </button>
              <button
                onClick={() => setActiveLedgerTab("cashflow")}
                className={`px-4 py-1.5 text-[9px] font-bold uppercase transition-all duration-200 rounded-lg ${activeLedgerTab === "cashflow" ? "bg-cyan-500/20 text-cyan-300 font-extrabold shadow-md" : "text-slate-400 hover:text-slate-250"}`}
              >
                Cash Flow
              </button>
            </div>
          </div>
        </div>

        {/* COMPARATIVE TABLES */}
        <div className="overflow-x-auto">
          {activeLedgerTab === "income" && (
            <table className="w-full text-left font-mono text-[10px]">
              <thead>
                <tr className="border-b border-slate-800/40 text-[#718096] uppercase text-[8.5px]">
                  <th className="py-2">Comparative Line Item</th>
                  <th className="py-2 text-right text-cyan-400 font-bold">Apex Corp (You)</th>
                  <th className="py-2 text-right text-indigo-400 font-bold">{selectedCpuName} (CPU)</th>
                  <th className="py-2 text-right">Segment Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/20">
                <tr>
                  <td className="py-3 font-bold text-slate-300">Revenue (Gross Sales)</td>
                  <td className="py-3 text-right font-bold text-cyan-400">{formatValue(latestApex.revenue)}</td>
                  <td className="py-3 text-right font-bold text-slate-300">{formatValue(latestByte.revenue)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Low & High segments total across Regions</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Cost of Goods Sold (COGS)</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.cogs)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.cogs, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Variables + Labor + Inventory + Tariffs & Shipping</td>
                </tr>
                <tr className="bg-slate-950/30 font-bold">
                  <td className="py-3 text-slate-300">Gross Margin Profit</td>
                  <td className="py-3 text-right text-emerald-400">{formatValue(latestApex.grossProfit)}</td>
                  <td className="py-3 text-right text-emerald-400 font-bold">{maskCompetitorVal(latestByte.grossProfit, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Sales profit pre-operating expenses</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">SG&A (Marketing & R&D)</td>
                  <td className="py-3 text-right text-slate-300">
                    {formatValue((latestApex.lowEnd?.marketingSpend ?? 0) + (latestApex.lowEnd?.qualityRDSpend ?? 0) + (latestApex.highEnd?.marketingSpend ?? 0) + (latestApex.highEnd?.qualityRDSpend ?? 0))}
                  </td>
                  <td className="py-3 text-right text-slate-400 font-bold">
                    {maskCompetitorVal(
                      (latestByte.lowEnd?.marketingSpend ?? 0) + (latestByte.lowEnd?.qualityRDSpend ?? 0) + (latestByte.highEnd?.marketingSpend ?? 0) + (latestByte.highEnd?.qualityRDSpend ?? 0),
                      true
                    )}
                  </td>
                  <td className="py-3 text-right text-slate-500 font-sans">Sales, General & Admin</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Operating Overhead & Plant Costs</td>
                  <td className="py-3 text-right text-slate-300">{formatValue((latestApex.fixedPlantCosts ?? 0) + (latestApex.adminCosts ?? 0))}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal((latestByte.fixedPlantCosts ?? 0) + (latestByte.adminCosts ?? 0), true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Capacity maintenance + base admin</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Workforce Recruitment & Morale Spending</td>
                  <td className="py-3 text-right text-slate-300">
                    {formatValue((latestApex.recruitingCosts ?? 0) + (latestApex.severanceCosts ?? 0))}
                  </td>
                  <td className="py-3 text-right text-slate-400 font-bold">
                    {maskCompetitorVal((latestByte.recruitingCosts ?? 0) + (latestByte.severanceCosts ?? 0), true)}
                  </td>
                  <td className="py-3 text-right text-slate-500 font-sans">Morale boosts & recruiting overheads</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Carbon Emission Tax</td>
                  <td className="py-3 text-right text-rose-400">{formatValue(latestApex.carbonTaxPaid ?? 0)}</td>
                  <td className="py-3 text-right text-rose-400 font-bold">{maskCompetitorVal(latestByte.carbonTaxPaid ?? 0, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Environmental levy on unit manufacturing emissions</td>
                </tr>
                <tr className="bg-slate-950/30 font-bold">
                  <td className="py-3 text-slate-300">EBITDA</td>
                  <td className="py-3 text-right text-indigo-400">{formatValue(latestApex.ebitda)}</td>
                  <td className="py-3 text-right text-indigo-400 font-bold">{maskCompetitorVal(latestByte.ebitda, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Earnings pre-depreciation & tax</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Depreciation & Amortization</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.depreciationExpense)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.depreciationExpense, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">10% plant book-value depreciation</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Debt Interest Expense</td>
                  <td className="py-3 text-right text-rose-400">{formatValue(latestApex.interestExpense)}</td>
                  <td className="py-3 text-right text-rose-400 font-bold">{maskCompetitorVal(latestByte.interestExpense, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Charged on active leverage lines</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">Taxes Paid</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.taxes)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.taxes, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">30% corporate standard tax rate</td>
                </tr>
                <tr className="bg-cyan-950/20 font-bold border-t border-slate-800/40">
                  <td className="py-3.5 text-cyan-400 text-[11px] uppercase tracking-wider">GAAP Net Operating Profit</td>
                  <td className="py-3.5 text-right text-cyan-400 text-xs font-extrabold">{formatValue(latestApex.netIncome)}</td>
                  <td className="py-3.5 text-right text-[#E2E8F0] text-xs font-bold">{formatValue(latestByte.netIncome)}</td>
                  <td className="py-3.5 text-right text-emerald-400 font-sans text-[9px]">Ultimate Bottom-Line</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeLedgerTab === "balance" && (
            <table className="w-full text-left font-mono text-[10px]">
              <thead>
                <tr className="border-b border-slate-800/40 text-[#718096] uppercase text-[8.5px]">
                  <th className="py-2">Comparative Line Item</th>
                  <th className="py-2 text-right text-cyan-400 font-bold">Apex Corp (You)</th>
                  <th className="py-2 text-right text-indigo-400 font-bold">{selectedCpuName} (CPU)</th>
                  <th className="py-2 text-right">Ledger Accounting Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/20">
                <tr className="font-bold">
                  <td className="py-3 text-slate-300">ASSETS: Current Cash Liquidity</td>
                  <td className="py-3 text-right text-cyan-400">{formatValue(latestApex.cash)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.cash, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Liquid reserves available</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">ASSETS: Finished Stock Inventory Value</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.inventoryValue)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.inventoryValue, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Unsold inventory held at cost</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">ASSETS: Net Property, Plant & Equipment (PP&E)</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.propertyPlantEquipment)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.propertyPlantEquipment, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Value of capacity plant post-depreciation</td>
                </tr>
                <tr className="bg-slate-950/30 font-bold border-t border-slate-800/40">
                  <td className="py-3 text-slate-300 text-[11px]">TOTAL ASSETS (A)</td>
                  <td className="py-3 text-right text-emerald-400">{formatValue(latestApex.totalAssets)}</td>
                  <td className="py-3 text-right text-emerald-400 font-bold">{maskCompetitorVal(latestByte.totalAssets, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Sum of cash, inventory, and plant book values</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 font-bold">LIABILITIES: Outstanding Borrowed Debt</td>
                  <td className="py-3 text-right text-rose-400 font-bold">{formatValue(latestApex.debt)}</td>
                  <td className="py-3 text-right text-rose-400 font-bold">{maskCompetitorVal(latestByte.debt, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Active bank leverages</td>
                </tr>
                <tr className="font-bold">
                  <td className="py-3 text-slate-300">EQUITY: Shareholders' Common Capital</td>
                  <td className="py-3 text-right text-cyan-400">{formatValue(latestApex.totalEquity)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.totalEquity, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Corporate net-worth balance</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">EQUITY: Common Shares Outstanding</td>
                  <td className="py-3 text-right text-slate-300">{formatShareValue(latestApex.sharesOutstanding ?? 100000)} shares</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.sharesOutstanding ?? 100000, true, formatShareValue)} shares</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Equity dilution gauge</td>
                </tr>
                <tr className="bg-indigo-950/20 font-bold border-t border-slate-800/40">
                  <td className="py-3.5 text-indigo-400 text-[11px] uppercase tracking-wider">TOTAL LIABILITIES & EQUITY (L + E)</td>
                  <td className="py-3.5 text-right text-indigo-400 text-xs font-extrabold">{formatValue(latestApex.totalAssets)}</td>
                  <td className="py-3.5 text-right text-indigo-400 text-xs font-bold">{maskCompetitorVal(latestByte.totalAssets, true)}</td>
                  <td className="py-3.5 text-right text-emerald-400 font-sans text-[9px]">Perfect GAAP balance</td>
                </tr>
              </tbody>
            </table>
          )}

          {activeLedgerTab === "cashflow" && (
            <table className="w-full text-left font-mono text-[10px]">
              <thead>
                <tr className="border-b border-slate-800/40 text-[#718096] uppercase text-[8.5px]">
                  <th className="py-2">Comparative Line Item</th>
                  <th className="py-2 text-right text-cyan-400 font-bold">Apex Corp (You)</th>
                  <th className="py-2 text-right text-indigo-400 font-bold">{selectedCpuName} (CPU)</th>
                  <th className="py-2 text-right">Cash Flow Ledger Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/20">
                <tr>
                  <td className="py-3 text-slate-400 pl-2">Net Profit Income (Starting Point)</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.netIncome)}</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestByte.netIncome)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Non-adjusted net bottom line</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">(+) Depreciation non-cash addback</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.depreciationExpense)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.depreciationExpense, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Standard non-cash operating addition</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">(-) Change in Working Capital (Inventories)</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.changeInWorkingCapital)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.changeInWorkingCapital, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Working assets net absorption adjustment</td>
                </tr>
                <tr className="bg-slate-950/30 font-bold">
                  <td className="py-3 text-slate-300">OPERATING CASH FLOWS (OCF)</td>
                  <td className={`py-3 text-right ${latestApex.operatingCashFlow >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{formatValue(latestApex.operatingCashFlow)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.operatingCashFlow, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Cash generated by core sales processes</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-2 font-bold">INVESTING CASH FLOWS (CapEx)</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.investingCashFlow)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.investingCashFlow, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Plant capacity purchases</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-400 pl-4">(-) Shares buybacks & adjustment</td>
                  <td className="py-3 text-right text-slate-300">{formatValue(latestApex.financingCashFlow)}</td>
                  <td className="py-3 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.financingCashFlow, true)}</td>
                  <td className="py-3 text-right text-slate-500 font-sans">Principal borrowing & equity actions</td>
                </tr>
                <tr className="bg-cyan-950/20 font-bold border-t border-slate-800/40">
                  <td className="py-3.5 text-cyan-400 text-[11px] uppercase tracking-wider">NET QUARTERLY LIQUIDITY VELOCITY (OCF + ICF + FCF)</td>
                  <td className={`py-3.5 text-right text-xs font-extrabold ${latestApex.netCashFlow >= 0 ? "text-cyan-400" : "text-rose-400"}`}>{formatValue(latestApex.netCashFlow)}</td>
                  <td className="py-3.5 text-right text-slate-400 font-bold">{maskCompetitorVal(latestByte.netCashFlow, true)}</td>
                  <td className="py-3.5 text-right text-emerald-400 font-sans text-[9px]">Sum velocity of all corporate assets</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
