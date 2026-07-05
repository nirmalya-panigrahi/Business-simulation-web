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

  const getBezierPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX1 = p0.x + (p1.x - p0.x) / 3;
      const cpY1 = p0.y;
      const cpX2 = p0.x + (2 * (p1.x - p0.x)) / 3;
      const cpY2 = p1.y;
      path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
    }
    return path;
  };

  return (
    <div className="space-y-8">
      {/* 1. NEWSPAPER HEADLINE ENGINE - Premium Styled */}
      <div className="bg-gradient-to-br from-slate-900/90 via-[#10141E]/95 to-slate-900/90 border border-slate-800/80 p-8 rounded-2xl relative overflow-hidden shadow-2xl hover:shadow-cyan-950/10 transition-all duration-500 group">
        <div className="absolute top-0 right-0 bg-cyan-500/10 text-cyan-400 font-mono text-[9px] font-bold px-4 py-1.5 uppercase tracking-widest border-b border-l border-slate-800/80 rounded-bl-xl">
          CORPORATE BROADCAST
        </div>
        <div className="text-center border-b border-slate-800/80 pb-5 mb-6">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-widest text-[#E2E8F0] select-none">
            THE QUARTERLY OBSERVER
          </h2>
          <div className="flex items-center justify-center gap-3 mt-2">
            <span className="h-[1px] w-8 bg-slate-800"></span>
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
              Vol. XXVI • No. {round} • Financial & Macroeconomic Intelligence
            </p>
            <span className="h-[1px] w-8 bg-slate-800"></span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-rose-400 font-mono text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
            <Zap size={12} className="text-rose-400 animate-pulse" /> BREAKING ENVIRONMENT REPORT
          </div>
          <h3 className="font-display text-lg md:text-2xl font-bold text-cyan-300 leading-tight">
            "{activeEvent.name}: {activeEvent.headline}"
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed max-w-4xl font-sans font-medium">
            {activeEvent.description}
          </p>
          <div className="pt-5 border-t border-slate-800/80 flex flex-wrap gap-6 text-[10px] font-mono text-slate-400">
            <div className="flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-lg border border-slate-800/50">
              <span className="text-slate-500">DEMAND SHIFT:</span> 
              <span className={`font-bold ${activeEvent.demandModifier >= 1 ? "text-emerald-400" : "text-rose-400"}`}>
                {(activeEvent.demandModifier * 100).toFixed(0)}%
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-lg border border-slate-800/50">
              <span className="text-slate-500">PRODUCTION COSTS:</span> 
              <span className={`font-bold ${activeEvent.costModifier > 1 ? "text-rose-400" : "text-emerald-400"}`}>
                {activeEvent.costModifier >= 1 ? "+" : ""}{((activeEvent.costModifier - 1) * 100).toFixed(0)}%
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-lg border border-slate-800/50">
              <span className="text-slate-500">CENTRAL BANK ADJUSTMENT:</span> 
              <span className={`font-bold ${activeEvent.interestRateAdjustment >= 0 ? "text-red-400" : "text-emerald-400"}`}>
                {(activeEvent.interestRateAdjustment * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative Diagnostics Alert Center (Module 15) */}
      {latestApex?.diagnosticReport && (
        <div className="bg-slate-950/40 border border-slate-800/80 p-6 rounded-2xl space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E2E8F0] font-mono flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full inline-block ${
                latestApex.diagnosticReport.status === "Red" ? "bg-red-500 animate-ping" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
              }`} />
              Board Advisory & Diagnostics Center
            </h3>
            <span className={`text-[10px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-lg ${
              latestApex.diagnosticReport.status === "Red" ? "bg-red-950/60 text-red-400 border border-red-800" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-950/40 text-amber-400 border border-amber-800/50" : "bg-emerald-950/40 text-emerald-400 border border-emerald-800/50"
            }`}>
              {latestApex.diagnosticReport.status} ALERT STATUS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {latestApex.diagnosticReport.alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-4 rounded-xl border flex items-start gap-3 text-xs transition-all duration-300 ${
                  alert.type === "error" 
                    ? "bg-red-950/20 border-red-900/40 text-red-300" 
                    : alert.type === "warning" 
                    ? "bg-amber-950/15 border-amber-900/30 text-amber-300" 
                    : "bg-emerald-950/15 border-emerald-900/30 text-emerald-300"
                }`}
              >
                <div className="mt-0.5 text-base">
                  {alert.type === "error" ? "🔴" : alert.type === "warning" ? "⚠️" : "✅"}
                </div>
                <div>
                  <h4 className="font-bold text-slate-100 uppercase text-[11px] font-mono tracking-wide">{alert.title}</h4>
                  <p className="text-slate-300 text-[11px] mt-1 font-sans leading-relaxed">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ECONOMIC INDICATORS SUBPANEL - Spaced and Rounded */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700/60 transition-all duration-300 shadow-md">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Macro Economic Index</span>
            <div className="text-2xl font-mono font-bold text-indigo-400">{(macro.economicIndex).toFixed(2)}x</div>
          </div>
          <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/10">
            <Activity size={20} className="text-indigo-400/80" />
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700/60 transition-all duration-300 shadow-md">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Quarterly Inflation</span>
            <div className="text-2xl font-mono font-bold text-amber-400">{(macro.inflationRate * 100).toFixed(1)}%</div>
          </div>
          <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-500/10">
            <TrendingUp size={20} className="text-amber-400/80" />
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700/60 transition-all duration-300 shadow-md">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Central Interest Rate</span>
            <div className="text-2xl font-mono font-bold text-rose-400">{(macro.centralInterestRate * 100).toFixed(1)}%</div>
          </div>
          <div className="p-3 bg-rose-500/5 rounded-xl border border-rose-500/10">
            <TrendingDown size={20} className="text-rose-400/80" />
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-2xl flex items-center justify-between hover:border-slate-700/60 transition-all duration-300 shadow-md">
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">Cumulative Inflation</span>
            <div className="text-2xl font-mono font-bold text-emerald-400">{(macro.cumulativeInflation).toFixed(3)}x</div>
          </div>
          <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
            <DollarSign size={20} className="text-emerald-400/80" />
          </div>
        </div>
      </div>

      {/* 3. STOCK PRICES & STANDINGS - Rounded & Faint borders */}
      <div className="bg-[#121622]/90 border border-slate-800/60 p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800/80 pb-4 mb-6 gap-3">
          <h3 className="text-sm uppercase tracking-widest font-bold text-cyan-400 flex items-center gap-2 font-mono">
            <Award size={16} /> Global Standing & Valuation Tracker
          </h3>
          <span className="text-[10px] font-mono text-slate-500">Click CPU rows to compare details</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-[10px] uppercase tracking-wider">
                <th className="pb-3 font-semibold">Corporation</th>
                <th className="pb-3 text-right font-semibold">Stock Price</th>
                <th className="pb-3 text-right font-semibold">EPS</th>
                <th className="pb-3 text-right font-semibold">Cash Reserves</th>
                <th className="pb-3 text-right font-semibold">Market Share</th>
                <th className="pb-3 text-right font-semibold">Quarterly Revenue</th>
                <th className="pb-3 text-right font-semibold">Net Income</th>
                <th className="pb-3 text-right font-semibold">Strategy Vibe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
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
                    className={`hover:bg-slate-800/25 transition-all duration-300 cursor-pointer ${
                      isPlayer 
                        ? "bg-cyan-950/10 font-bold border-l-2 border-cyan-400" 
                        : isSelectedCpu 
                        ? "bg-indigo-950/10 font-bold border-l-2 border-indigo-400" 
                        : ""
                    }`}
                  >
                    <td className="py-4 px-2 font-sans flex items-center gap-2">
                      {isPlayer ? (
                        <span className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#22d3ee]"></span>
                      ) : (
                        <span className="w-2 h-2 bg-indigo-500/60 rounded-full"></span>
                      )}
                      <span className="text-slate-200 font-medium">{comp.name}</span>
                      {isPlayer && <span className="text-[9px] text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/50 uppercase font-mono ml-1">You</span>}
                    </td>
                    <td className="py-4 text-right text-cyan-400 font-bold">
                      ${(r.stockPrice ?? comp.stockPrice).toFixed(2)}
                    </td>
                    <td className={`py-4 text-right font-medium ${r.eps >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.eps ?? 0).toFixed(2)}
                    </td>
                    <td className={`py-4 text-right font-medium ${r.cash >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.cash ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-4 text-right text-[#E2E8F0] font-medium">
                      {((r.marketShare ?? 0.20) * 100).toFixed(1)}%
                    </td>
                    <td className="py-4 text-right text-slate-300 font-medium">
                      ${(r.revenue ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className={`py-4 text-right font-semibold ${r.netIncome >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      ${(r.netIncome ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-4 text-right text-slate-500 uppercase text-[9px] font-semibold">
                      {isPlayer ? "HUMAN HQ" : comp.aiStrategy}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. VISUAL CHART SYSTEM - Spaced Out with Smooth Bezier Curve paths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* STOCK PRICE TREND CHART */}
        <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2 font-mono">
              <BarChart2 size={14} className="text-cyan-400" /> Stock Price Growth Trend
            </h4>
            <div className="flex gap-4 text-[9px] font-mono">
              <span className="text-cyan-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> Apex Corp</span>
              <span className="text-indigo-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-400"></span> {selectedCpuName}</span>
            </div>
          </div>

          <div className="relative h-[220px] w-full bg-slate-950/40 border border-slate-800/40 rounded-xl p-4">
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              {/* grid lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />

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
                    const y = 200 - ((h.stockPrice / maxPrice) * 150) - 25;
                    return { x, y };
                  });

                  const cpuPoints = (cpuHistories[selectedCpuId] || []).map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.stockPrice / maxPrice) * 150) - 25;
                    return { x, y };
                  });

                  const apexPath = getBezierPath(apexPoints);
                  const cpuPath = getBezierPath(cpuPoints);

                  return (
                    <>
                      <text x="5" y="35" fill="#718096" className="text-[9px] font-mono">${maxPrice.toFixed(0)}</text>
                      <text x="5" y="85" fill="#718096" className="text-[9px] font-mono">${(maxPrice * 0.5).toFixed(0)}</text>
                      <text x="5" y="135" fill="#718096" className="text-[9px] font-mono">$1.00</text>

                      {/* Smooth Curved Lines */}
                      <path d={apexPath} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_6px_rgba(34,211,238,0.3)]" />
                      <path d={cpuPath} fill="none" stroke="#818cf8" strokeWidth="2.5" strokeDasharray="4,4" strokeLinecap="round" />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.stockPrice / maxPrice) * 150) - 25;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="4" fill="#22d3ee" stroke="#0B0E14" strokeWidth="1.5" className="cursor-pointer hover:r-6 transition-all" />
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
        <div className="bg-[#121622]/90 border border-slate-800/60 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2 font-mono">
              <BarChart2 size={14} className="text-cyan-400" /> Aggregated Market Share Trend
            </h4>
            <div className="flex gap-4 text-[9px] font-mono">
              <span className="text-cyan-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-cyan-400"></span> Apex Corp</span>
              <span className="text-indigo-400 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-400"></span> {selectedCpuName}</span>
            </div>
          </div>

          <div className="relative h-[220px] w-full bg-slate-950/40 border border-slate-800/40 rounded-xl p-4">
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              <line x1="0" y1="40" x2="500" y2="40" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="rgba(45,55,72,0.4)" strokeDasharray="4,4" />

              {historyApex.length > 0 ? (
                (() => {
                  const count = historyApex.length;
                  const stepX = 500 / Math.max(1, count - 1);

                  const apexPoints = historyApex.map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.marketShare / 0.6) * 150) - 25;
                    return { x, y };
                  });

                  const cpuPoints = (cpuHistories[selectedCpuId] || []).map((h, i) => {
                    const x = i * stepX;
                    const y = 200 - ((h.marketShare / 0.6) * 150) - 25;
                    return { x, y };
                  });

                  const apexPath = getBezierPath(apexPoints);
                  const cpuPath = getBezierPath(cpuPoints);

                  return (
                    <>
                      <text x="5" y="35" fill="#718096" className="text-[9px] font-mono">60%</text>
                      <text x="5" y="85" fill="#718096" className="text-[9px] font-mono">30%</text>
                      <text x="5" y="145" fill="#718096" className="text-[9px] font-mono">0%</text>

                      {/* Smooth Curved Lines */}
                      <path d={apexPath} fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_6px_rgba(34,211,238,0.3)]" />
                      <path d={cpuPath} fill="none" stroke="#818cf8" strokeWidth="2.5" strokeDasharray="4,4" strokeLinecap="round" />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.marketShare / 0.6) * 150) - 25;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="4" fill="#22d3ee" stroke="#0B0E14" strokeWidth="1.5" />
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
