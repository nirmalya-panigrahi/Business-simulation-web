import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Award, 
  Zap, 
  Activity,
  BarChart2
} from "lucide-react";
import { 
  FinancialReport, 
  MacroEnvironment, 
  GameConfig, 
  Company 
} from "../gameEngine";

interface DashboardViewProps {
  round: number;
  macro: MacroEnvironment;
  latestApex: FinancialReport;
  latestByte: FinancialReport;
  selectedCpuId: string;
  setSelectedCpuId: (id: string) => void;
  selectedCpuName: string;
  companies: Company[];
  historyApex: FinancialReport[];
  cpuHistories: Record<string, FinancialReport[]>;
  scoreLog: any[];
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  round,
  macro,
  latestApex,
  latestByte,
  selectedCpuId,
  setSelectedCpuId,
  selectedCpuName,
  companies,
  historyApex,
  cpuHistories,
  scoreLog
}) => {
  const activeEvent = macro.activeEvent;

  // Find latest reports for all companies
  const getLatestCompReport = (id: string): any => {
    if (id === "comp_1") return latestApex;
    const history = cpuHistories[id] || [];
    if (history.length === 0) {
      const comp = companies.find(c => c.id === id);
      return {
        stockPrice: comp?.stockPrice ?? 25.0,
        eps: 0,
        cash: comp?.cash ?? 500000,
        marketShare: 0.20,
        revenue: 0,
        netIncome: 0
      };
    }
    return history[history.length - 1];
  };

  return (
    <div className="space-y-6">
      {/* 1. NEWS PAPER HEADLINE ENGING (Module 7) */}
      <div className="bg-[#1C202C] border-2 border-dashed border-[#4A5568] p-5 rounded-sm relative overflow-hidden shadow-lg hover:shadow-cyan-950/20 transition duration-300">
        <div className="absolute top-0 right-0 bg-red-600/15 text-red-400 font-mono text-[9px] font-bold px-3 py-1 uppercase tracking-widest border-b border-l border-[#4A5568]">
          URGENT BROADCAST
        </div>
        <div className="text-center border-b border-[#4A5568] pb-3 mb-4">
          <h2 className="font-serif text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-[#E2E8F0] select-none">
            THE QUARTERLY OBSERVER
          </h2>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mt-1">
            Vol. XXVI • No. {round} • Financial & Macroeconomic Intelligence
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-rose-500 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
            <Zap size={11} /> BREAKING REPORT
          </div>
          <h3 className="font-serif text-lg md:text-xl font-bold text-cyan-300 leading-tight">
            "{activeEvent.headline}"
          </h3>
          <p className="text-slate-300 text-xs leading-relaxed max-w-4xl">
            {activeEvent.description}
          </p>
          <div className="pt-3 border-t border-[#2D3748] flex flex-wrap gap-4 text-[10px] font-mono text-slate-400">
            <span>DEMAND SHIFT: <span className={activeEvent.demandModifier >= 1 ? "text-emerald-400" : "text-rose-400"}>{(activeEvent.demandModifier * 100).toFixed(0)}%</span></span>
            <span>PRODUCTION COSTS: <span className={activeEvent.costModifier > 1 ? "text-rose-400" : "text-emerald-400"}>+{( (activeEvent.costModifier - 1) * 100).toFixed(0)}%</span></span>
            <span>CENTRAL BANK ADJUSTMENT: <span className={activeEvent.interestRateAdjustment >= 0 ? "text-red-400" : "text-emerald-400"}>{(activeEvent.interestRateAdjustment * 100).toFixed(1)}%</span></span>
          </div>
        </div>
      </div>

      {/* Narrative Diagnostics Alert Center (Module 15) */}
      {latestApex?.diagnosticReport && (
        <div className="bg-[#151921] border border-[#2D3748] p-5 rounded-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#2D3748] pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E2E8F0] font-mono flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full inline-block ${
                latestApex.diagnosticReport.status === "Red" ? "bg-red-500 animate-ping" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
              }`} />
              Board Advisory & Diagnostics Center
            </h3>
            <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm ${
              latestApex.diagnosticReport.status === "Red" ? "bg-red-950 text-red-400 border border-red-800" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-950/40 text-amber-400 border border-amber-800/50" : "bg-emerald-950/40 text-emerald-400 border border-emerald-800/50"
            }`}>
              {latestApex.diagnosticReport.status} ALERT STATUS
            </span>
          </div>

          <div className="space-y-3">
            {latestApex.diagnosticReport.alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-3.5 rounded-sm border flex items-start gap-3 text-xs ${
                  alert.type === "error" 
                    ? "bg-red-950/20 border-red-900/50 text-red-300" 
                    : alert.type === "warning" 
                    ? "bg-amber-950/15 border-amber-900/40 text-amber-300" 
                    : "bg-emerald-950/15 border-emerald-900/40 text-emerald-300"
                }`}
              >
                <div className="mt-0.5">
                  {alert.type === "error" ? (
                    <span className="text-red-400 font-bold">🔴</span>
                  ) : alert.type === "warning" ? (
                    <span className="text-amber-400 font-bold">⚠️</span>
                  ) : (
                    <span className="text-emerald-400 font-bold">✅</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-slate-100 uppercase text-[11px] font-mono">{alert.title}</h4>
                  <p className="text-slate-300 text-[11px] mt-1 font-sans leading-relaxed">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ECONOMIC INDICATORS SUBPANEL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#151921] border border-[#2D3748] p-4 rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Macro Economic Index</span>
            <div className="text-xl font-mono font-bold text-indigo-400">{(macro.economicIndex).toFixed(2)}x</div>
          </div>
          <Activity size={24} className="text-indigo-500/50" />
        </div>

        <div className="bg-[#151921] border border-[#2D3748] p-4 rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Quarterly Inflation</span>
            <div className="text-xl font-mono font-bold text-amber-400">{(macro.inflationRate * 100).toFixed(1)}%</div>
          </div>
          <TrendingUp size={24} className="text-amber-500/50" />
        </div>

        <div className="bg-[#151921] border border-[#2D3748] p-4 rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Central Interest Rate</span>
            <div className="text-xl font-mono font-bold text-rose-400">{(macro.centralInterestRate * 100).toFixed(1)}%</div>
          </div>
          <TrendingDown size={24} className="text-rose-500/50" />
        </div>

        <div className="bg-[#151921] border border-[#2D3748] p-4 rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Cumulative Inflation</span>
            <div className="text-xl font-mono font-bold text-emerald-400">{(macro.cumulativeInflation).toFixed(3)}x</div>
          </div>
          <DollarSign size={24} className="text-emerald-500/50" />
        </div>
      </div>

      {/* 3. STOCK PRICES & STANDINGS */}
      <div className="bg-[#151921] border border-[#2D3748] p-5 rounded-sm">
        <h3 className="text-xs uppercase tracking-wider font-bold text-cyan-400 mb-4 flex items-center gap-2">
          <Award size={14} /> Global Standing & Stock Valuation Tracker
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-[#2D3748] text-slate-400 text-[10px] uppercase">
                <th className="py-2.5">Corporation</th>
                <th className="py-2.5 text-right">Stock Price</th>
                <th className="py-2.5 text-right">Eps</th>
                <th className="py-2.5 text-right">Cash Reserves</th>
                <th className="py-2.5 text-right">Market Share</th>
                <th className="py-2.5 text-right">Quarterly Revenue</th>
                <th className="py-2.5 text-right">Net Income</th>
                <th className="py-2.5 text-right">Strategy Vibe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2D3748]/50">
              {companies.map(comp => {
                const isPlayer = comp.id === "comp_1";
                const r = getLatestCompReport(comp.id);
                const isSelectedCpu = comp.id === selectedCpuId;

                return (
                  <tr 
                    key={comp.id}
                    onClick={() => {
                      if (!isPlayer) setSelectedCpuId(comp.id);
                    }}
                    className={`hover:bg-[#1C222F]/40 transition cursor-pointer ${isPlayer ? "bg-cyan-950/10 font-bold border-l-2 border-cyan-400" : isSelectedCpu ? "bg-indigo-950/10 font-bold border-l-2 border-indigo-400" : ""}`}
                  >
                    <td className="py-3 font-sans flex items-center gap-2">
                      {isPlayer ? (
                        <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                      ) : (
                        <span className="w-2 h-2 bg-indigo-500/60 rounded-full"></span>
                      )}
                      {comp.name} {isPlayer && <span className="text-[9px] text-cyan-400 uppercase font-mono">(You)</span>}
                    </td>
                    <td className="py-3 text-right text-cyan-400 font-bold">
                      ${(r.stockPrice ?? comp.stockPrice).toFixed(2)}
                    </td>
                    <td className={`py-3 text-right ${r.eps >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.eps ?? 0).toFixed(2)}
                    </td>
                    <td className={`py-3 text-right ${r.cash >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.cash ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-3 text-right text-[#E2E8F0]">
                      {((r.marketShare ?? 0.20) * 100).toFixed(1)}%
                    </td>
                    <td className="py-3 text-right text-slate-300">
                      ${(r.revenue ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className={`py-3 text-right ${r.netIncome >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.netIncome ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-3 text-right text-slate-400 uppercase text-[9px]">
                      {isPlayer ? "HUMAN HQ" : comp.aiStrategy}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. VISUAL CHART SYSTEM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* STOCK PRICE TREND CHART */}
        <div className="bg-[#151921] border border-[#2D3748] p-5 rounded-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <BarChart2 size={13} /> Stock Price Growth Trend
            </h4>
            <div className="flex gap-3 text-[9px] font-mono">
              <span className="text-cyan-400 flex items-center gap-1">● Apex Corp (You)</span>
              <span className="text-indigo-400 flex items-center gap-1">● {selectedCpuName} (CPU)</span>
            </div>
          </div>

          <div className="relative h-[200px] w-full bg-[#0B0E14] rounded-sm p-2">
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              {/* grid lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#2D3748" strokeDasharray="3,3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#2D3748" strokeDasharray="3,3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#2D3748" strokeDasharray="3,3" />

              {historyApex.length > 0 ? (
                (() => {
                  const maxPrice = Math.max(
                    30, 
                    ...historyApex.map(h => h.stockPrice), 
                    ...(cpuHistories[selectedCpuId] || []).map(h => h.stockPrice)
                  );
                  const count = historyApex.length;
                  const stepX = 500 / Math.max(1, count - 1);

                  const apexPoints = historyApex.map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.stockPrice / maxPrice) * 160) - 20;
                    return `${x},${y}`;
                  }).join(" ");

                  const cpuPoints = (cpuHistories[selectedCpuId] || []).map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.stockPrice / maxPrice) * 160) - 20;
                    return `${x},${y}`;
                  }).join(" ");

                  return (
                    <>
                      <text x="5" y="35" fill="#718096" className="text-[9px] font-mono">${maxPrice.toFixed(0)}</text>
                      <text x="5" y="85" fill="#718096" className="text-[9px] font-mono">${(maxPrice * 0.5).toFixed(0)}</text>
                      <text x="5" y="135" fill="#718096" className="text-[9px] font-mono">$1.00</text>

                      {/* Lines */}
                      <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={apexPoints} />
                      <polyline fill="none" stroke="#818cf8" strokeWidth="2.0" strokeDasharray="2,2" points={cpuPoints} />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.stockPrice / maxPrice) * 160) - 20;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="3.5" fill="#22d3ee" stroke="#0B0E14" strokeWidth="1" />
                            <text x={x} y="195" fill="#718096" className="text-[8px] font-bold font-mono" textAnchor="middle">Q{h.round}</text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                <text x="250" y="100" fill="#718096" textAnchor="middle" className="text-xs font-mono">No simulation history yet. Advance the first quarter to populate trends.</text>
              )}
            </svg>
          </div>
        </div>

        {/* MARKET SHARE TREND CHART */}
        <div className="bg-[#151921] border border-[#2D3748] p-5 rounded-sm">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <BarChart2 size={13} /> Aggregated Market Share Trend
            </h4>
            <div className="flex gap-3 text-[9px] font-mono">
              <span className="text-cyan-400 flex items-center gap-1">● Apex Corp</span>
              <span className="text-indigo-400 flex items-center gap-1">● {selectedCpuName}</span>
            </div>
          </div>

          <div className="relative h-[200px] w-full bg-[#0B0E14] rounded-sm p-2">
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              <line x1="0" y1="40" x2="500" y2="40" stroke="#2D3748" strokeDasharray="3,3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#2D3748" strokeDasharray="3,3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#2D3748" strokeDasharray="3,3" />

              {historyApex.length > 0 ? (
                (() => {
                  const count = historyApex.length;
                  const stepX = 500 / Math.max(1, count - 1);

                  const apexPoints = historyApex.map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.marketShare / 0.6) * 160) - 20;
                    return `${x},${y}`;
                  }).join(" ");

                  const cpuPoints = (cpuHistories[selectedCpuId] || []).map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.marketShare / 0.6) * 160) - 20;
                    return `${x},${y}`;
                  }).join(" ");

                  return (
                    <>
                      <text x="5" y="35" fill="#718096" className="text-[9px] font-mono">60%</text>
                      <text x="5" y="85" fill="#718096" className="text-[9px] font-mono">30%</text>
                      <text x="5" y="145" fill="#718096" className="text-[9px] font-mono">0%</text>

                      {/* Lines */}
                      <polyline fill="none" stroke="#22d3ee" strokeWidth="2.5" points={apexPoints} />
                      <polyline fill="none" stroke="#818cf8" strokeWidth="2.0" strokeDasharray="2,2" points={cpuPoints} />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.marketShare / 0.6) * 160) - 20;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="3.5" fill="#22d3ee" stroke="#0B0E14" strokeWidth="1" />
                            <text x={x} y="195" fill="#718096" className="text-[8px] font-bold font-mono" textAnchor="middle font-mono">Q{h.round}</text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                <text x="250" y="100" fill="#718096" textAnchor="middle" className="text-xs font-mono">No simulation history yet. Advance the first quarter to populate trends.</text>
              )}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
