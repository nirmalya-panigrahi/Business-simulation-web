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
import sketchTycoonDesk from "../assets/images/sketch_tycoon_desk_1783260655224.jpg";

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
  theme?: string;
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
  scoreLog,
  theme = "sketch"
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
    <div className={`space-y-8 transition-colors duration-300 ${theme === "cyber" ? "text-slate-100 font-mono" : "text-[#2e2a22]"}`}>
      {/* 1. NEWSPAPER HEADLINE ENGINE - Ruled Paper Layout */}
      <div className={`p-8 rounded-xl relative overflow-hidden transition-all duration-300 ${
        theme === "cyber" 
          ? "bg-[#151922] border border-slate-800 shadow-xl" 
          : "bg-[#fcfbf9] border-4 border-double border-stone-800 shadow-sm"
      }`}>
        <div className={`absolute top-0 right-0 font-bold px-4 py-1.5 uppercase tracking-widest text-[10px] ${
          theme === "cyber" 
            ? "bg-cyan-950/80 text-cyan-400 border-b border-l border-slate-800 rounded-bl-xl" 
            : "bg-blue-50 text-blue-800 border-b-2 border-l-2 border-stone-800 rounded-bl-lg font-marker"
        }`}>
          OFFICIAL OBSERVER
        </div>
        
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b pb-6 mb-6 ${
          theme === "cyber" ? "border-slate-800" : "border-stone-800 border-b-2"
        }`}>
          <div className="md:col-span-8 text-center md:text-left">
            <h2 className={`font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight ${
              theme === "cyber" ? "text-cyan-400" : "text-[#2e2a22]"
            }`}>
              {theme === "cyber" ? "THE CYBERNETIC GAZETTE" : "THE QUARTERLY OBSERVER"}
            </h2>
            <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
              <span className={`h-[1px] w-8 ${theme === "cyber" ? "bg-slate-700" : "bg-stone-400"}`}></span>
              <p className={`text-[11px] uppercase tracking-widest ${theme === "cyber" ? "text-slate-400" : "text-stone-500 font-marker"}`}>
                Vol. XXVI • No. {round} • Financial & Macroeconomic Intelligence
              </p>
              <span className={`h-[1px] w-8 ${theme === "cyber" ? "bg-slate-700" : "bg-stone-400"}`}></span>
            </div>
          </div>
          <div className="md:col-span-4">
            {/* Generated Tycoon Desk sketch */}
            <div className={`border rounded overflow-hidden shadow-sm p-1 rotate-1 hover:rotate-0 transition-transform ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-white border-2 border-stone-800"
            }`}>
              <img 
                src={sketchTycoonDesk} 
                alt="Tycoon desk sketch" 
                className={`w-full h-20 object-cover filter contrast-125 ${theme === "cyber" ? "grayscale hue-rotate-180 brightness-75" : "grayscale sepia"}`}
                referrerPolicy="no-referrer"
              />
              <div className={`text-[9px] text-center mt-1 ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-sketch"}`}>
                {theme === "cyber" ? "APEX DATACENTER FEED" : "Executive Planning Notebook"}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className={`font-bold uppercase tracking-wider flex items-center gap-2 text-xs ${
            theme === "cyber" ? "text-cyan-400" : "text-red-600 font-marker"
          }`}>
            <span className={`w-2 h-2 rounded-full ${theme === "cyber" ? "bg-cyan-400 animate-pulse" : "bg-red-600 animate-ping"}`} />
            <Zap size={12} className={theme === "cyber" ? "text-cyan-400" : "text-red-600"} /> CORRESPONDENCE BROADCAST:
          </div>
          <h3 className={`font-display text-xl md:text-2xl font-bold leading-tight ${
            theme === "cyber" ? "text-slate-100" : "text-blue-900"
          }`}>
            "{activeEvent.name}: {activeEvent.headline}"
          </h3>
          <p className={`text-sm leading-relaxed max-w-4xl font-medium ${
            theme === "cyber" ? "text-slate-300 font-mono" : "text-stone-700 font-sans"
          }`}>
            {activeEvent.description}
          </p>
          <div className={`pt-5 border-t flex flex-wrap gap-4 text-xs ${
            theme === "cyber" ? "border-slate-800 font-mono" : "border-stone-300 font-hand"
          }`}>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded border ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-slate-300" : "bg-stone-50 border-stone-400"
            }`}>
              <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500 font-bold uppercase"}>Demand Shift:</span> 
              <span className={`font-extrabold ${activeEvent.demandModifier >= 1 ? (theme === "cyber" ? "text-cyan-400" : "text-blue-700") : "text-red-400"}`}>
                {(activeEvent.demandModifier * 100).toFixed(0)}%
              </span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded border ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-slate-300" : "bg-stone-50 border-stone-400"
            }`}>
              <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500 font-bold uppercase"}>Manufacturing Cost:</span> 
              <span className={`font-extrabold ${activeEvent.costModifier > 1 ? "text-red-400" : (theme === "cyber" ? "text-cyan-400" : "text-blue-700")}`}>
                {activeEvent.costModifier >= 1 ? "+" : ""}{((activeEvent.costModifier - 1) * 100).toFixed(0)}%
              </span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded border ${
              theme === "cyber" ? "bg-[#0b0e14] border-slate-800 text-slate-300" : "bg-stone-50 border-stone-400"
            }`}>
              <span className={theme === "cyber" ? "text-slate-500" : "text-stone-500 font-bold uppercase"}>Fed Interest Drift:</span> 
              <span className={`font-extrabold ${activeEvent.interestRateAdjustment >= 0 ? "text-red-400" : (theme === "cyber" ? "text-cyan-400" : "text-blue-700")}`}>
                {(activeEvent.interestRateAdjustment * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative Diagnostics Alert Center (Module 15) */}
      {latestApex?.diagnosticReport && (
        <div className={`p-6 rounded-lg space-y-4 shadow-sm relative transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800" : "bg-[#fffbeb] border-2 border-amber-900/40"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 left-10 right-10 h-3 bg-yellow-200/50 masking-tape -translate-y-1.5" />
          )}
          <div className={`flex items-center justify-between border-b pb-4 ${theme === "cyber" ? "border-slate-800" : "border-amber-900/10"}`}>
            <h3 className={`text-sm uppercase tracking-wider flex items-center gap-2.5 ${
              theme === "cyber" ? "text-slate-200 font-mono" : "text-amber-900 font-marker"
            }`}>
              <span className={`w-2.5 h-2.5 rounded-full inline-block ${
                latestApex.diagnosticReport.status === "Red" ? "bg-red-600 animate-ping" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-600 animate-pulse" : "bg-emerald-600"
              }`} />
              Board of Trustees Advisory & Grade Center
            </h3>
            <span className={`text-[10px] uppercase tracking-widest px-2.5 py-1 rounded border ${
              theme === "cyber"
                ? latestApex.diagnosticReport.status === "Red" ? "bg-red-950/40 border-red-800 text-red-400 font-mono" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-950/40 border-amber-800 text-amber-400 font-mono" : "bg-emerald-950/40 border-emerald-800 text-emerald-400 font-mono"
                : latestApex.diagnosticReport.status === "Red" ? "bg-red-50 border-red-600 text-red-700 font-marker border-2" : latestApex.diagnosticReport.status === "Yellow" ? "bg-amber-50 border-amber-500 text-amber-700 font-marker border-2" : "bg-emerald-50 border-emerald-500 text-emerald-700 font-marker border-2"
            }`}>
              {latestApex.diagnosticReport.status} ALERT STATUS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {latestApex.diagnosticReport.alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-4 rounded border flex items-start gap-3 text-xs transition-all duration-300 ${
                  theme === "cyber"
                    ? alert.type === "error" ? "bg-red-950/20 border-red-900 text-red-300" : alert.type === "warning" ? "bg-amber-950/20 border-amber-900 text-amber-300" : "bg-emerald-950/20 border-emerald-900 text-emerald-300"
                    : alert.type === "error" ? "bg-red-50 border-red-300 text-red-950 border-2" : alert.type === "warning" ? "bg-amber-50 border-amber-300 text-amber-950 border-2" : "bg-emerald-50 border-emerald-300 text-emerald-950 border-2"
                }`}
              >
                <div className="mt-0.5 text-base">
                  {alert.type === "error" ? "🖋️" : alert.type === "warning" ? "✏️" : "🗒️"}
                </div>
                <div>
                  <h4 className={`font-bold uppercase text-[12px] tracking-wide ${theme === "cyber" ? "text-slate-100 font-mono" : "text-stone-800 font-marker"}`}>{alert.title}</h4>
                  <p className={`mt-1 leading-relaxed ${theme === "cyber" ? "text-slate-400 font-mono" : "text-stone-700 font-sans"}`}>{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ECONOMIC INDICATORS SUBPANEL - Styled as colorful sticky memos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Yellow sticky memo */}
        <div className={`p-6 rounded-lg flex items-center justify-between hover:translate-y-[-1px] transition-all duration-300 shadow-sm relative ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 text-slate-100" 
            : "bg-[#fffbeb] border-2 border-amber-900/20 rotate-[-0.5deg]"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 left-1/4 right-1/4 h-3 bg-yellow-200/50 masking-tape -translate-y-1.5" />
          )}
          <div className="space-y-1.5">
            <span className={`text-[10px] uppercase tracking-wider ${theme === "cyber" ? "text-slate-500 font-mono" : "text-amber-900 font-marker"}`}>Economic Index</span>
            <div className={`text-3xl font-bold ${theme === "cyber" ? "text-cyan-400 font-mono" : "text-amber-900 font-marker"}`}>{(macro.economicIndex).toFixed(2)}x</div>
          </div>
          <div className={`p-2 rounded border ${theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-amber-100/50 border-amber-200"}`}>
            <Activity size={20} className={theme === "cyber" ? "text-cyan-400" : "text-amber-800"} />
          </div>
        </div>

        {/* Sky Blue sticky memo */}
        <div className={`p-6 rounded-lg flex items-center justify-between hover:translate-y-[-1px] transition-all duration-300 shadow-sm relative ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 text-slate-100" 
            : "bg-[#f0f9ff] border-2 border-blue-900/20 rotate-[0.5deg]"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 left-1/4 right-1/4 h-3 bg-blue-200/40 masking-tape -translate-y-1.5" />
          )}
          <div className="space-y-1.5">
            <span className={`text-[10px] uppercase tracking-wider ${theme === "cyber" ? "text-slate-500 font-mono" : "text-blue-900 font-marker"}`}>Quarter Inflation</span>
            <div className={`text-3xl font-bold ${theme === "cyber" ? "text-cyan-400 font-mono" : "text-blue-900 font-marker"}`}>{(macro.inflationRate * 100).toFixed(1)}%</div>
          </div>
          <div className={`p-2 rounded border ${theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-blue-100/50 border-blue-200"}`}>
            <TrendingUp size={20} className={theme === "cyber" ? "text-cyan-400" : "text-blue-800"} />
          </div>
        </div>

        {/* Rose memo */}
        <div className={`p-6 rounded-lg flex items-center justify-between hover:translate-y-[-1px] transition-all duration-300 shadow-sm relative ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 text-slate-100" 
            : "bg-[#fff1f2] border-2 border-rose-900/20 rotate-[-0.7deg]"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 left-1/4 right-1/4 h-3 bg-rose-200/40 masking-tape -translate-y-1.5" />
          )}
          <div className="space-y-1.5">
            <span className={`text-[10px] uppercase tracking-wider ${theme === "cyber" ? "text-slate-500 font-mono" : "text-rose-900 font-marker"}`}>Central Fed Rate</span>
            <div className={`text-3xl font-bold ${theme === "cyber" ? "text-cyan-400 font-mono" : "text-rose-900 font-marker"}`}>{(macro.centralInterestRate * 100).toFixed(1)}%</div>
          </div>
          <div className={`p-2 rounded border ${theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-rose-100/50 border-rose-200"}`}>
            <TrendingDown size={20} className={theme === "cyber" ? "text-cyan-400" : "text-rose-800"} />
          </div>
        </div>

        {/* Emerald green ledger memo */}
        <div className={`p-6 rounded-lg flex items-center justify-between hover:translate-y-[-1px] transition-all duration-300 shadow-sm relative ${
          theme === "cyber" 
            ? "bg-[#151922] border border-slate-800 text-slate-100" 
            : "bg-[#f0fdf4] border-2 border-emerald-900/20 rotate-[0.3deg]"
        }`}>
          {theme === "sketch" && (
            <div className="absolute top-0 left-1/4 right-1/4 h-3 bg-emerald-200/40 masking-tape -translate-y-1.5" />
          )}
          <div className="space-y-1.5">
            <span className={`text-[10px] uppercase tracking-wider ${theme === "cyber" ? "text-slate-500 font-mono" : "text-emerald-900 font-marker"}`}>Cumulative Index</span>
            <div className={`text-3xl font-bold ${theme === "cyber" ? "text-cyan-400 font-mono" : "text-emerald-900 font-marker"}`}>{(macro.cumulativeInflation).toFixed(3)}x</div>
          </div>
          <div className={`p-2 rounded border ${theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-emerald-100/50 border-emerald-200"}`}>
            <DollarSign size={20} className={theme === "cyber" ? "text-cyan-400" : "text-emerald-800"} />
          </div>
        </div>
      </div>

      {/* 3. STOCK PRICES & STANDINGS - Ruled Ledger Board */}
      <div className={`p-6 md:p-8 rounded-lg shadow-sm transition-all duration-300 ${
        theme === "cyber" ? "bg-[#151922] border border-slate-800 text-slate-100" : "bg-[#fcfbf9] border-2 border-stone-800"
      }`}>
        <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between border-b pb-4 mb-6 gap-3 ${
          theme === "cyber" ? "border-slate-800" : "border-stone-800 border-b-2"
        }`}>
          <h3 className={`text-md uppercase tracking-wider font-extrabold flex items-center gap-2 ${
            theme === "cyber" ? "text-cyan-400 font-mono" : "text-[#2e2a22] font-display"
          }`}>
            <Award size={16} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Simulated Corporation Leaderboard
          </h3>
          <span className={`text-xs ${theme === "cyber" ? "text-slate-400" : "text-stone-500 font-hand"}`}>
            {theme === "cyber" ? "⚙ compare stats live" : "✏️ Click rows to compare trend charts"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className={`border-b text-[11px] uppercase ${
                theme === "cyber" ? "border-slate-800 text-slate-500" : "border-stone-800 text-stone-600 border-b-2 font-marker"
              }`}>
                <th className="pb-3 font-bold">Corporation Name</th>
                <th className="pb-3 text-right font-bold">Stock Price</th>
                <th className="pb-3 text-right font-bold">EPS</th>
                <th className="pb-3 text-right font-bold">Cash Reserves</th>
                <th className="pb-3 text-right font-bold">Market Share</th>
                <th className="pb-3 text-right font-bold">Quarterly Rev</th>
                <th className="pb-3 text-right font-bold">Net Income</th>
                <th className="pb-3 text-right font-bold">Strategic Posture</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${theme === "cyber" ? "divide-slate-800/60" : "divide-stone-200"}`}>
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
                    className={`transition-all duration-150 cursor-pointer ${
                      isPlayer 
                        ? theme === "cyber" ? "bg-cyan-950/20 hover:bg-cyan-950/30 font-bold border-l-4 border-cyan-500" : "bg-blue-50/70 hover:bg-stone-100/60 font-bold border-l-4 border-blue-600" 
                        : isSelectedCpu 
                        ? theme === "cyber" ? "bg-amber-950/20 hover:bg-amber-950/30 font-bold border-l-4 border-amber-500" : "bg-amber-50/70 hover:bg-stone-100/60 font-bold border-l-4 border-amber-600" 
                        : theme === "cyber" ? "hover:bg-[#1c212e]/40" : "hover:bg-stone-100/60"
                    }`}
                  >
                    <td className={`py-4 px-2 flex items-center gap-2 ${
                      theme === "cyber" ? "text-slate-100" : "text-stone-800 font-hand text-base"
                    }`}>
                      {isPlayer ? (
                        <span className={`w-2.5 h-2.5 rounded-full border ${theme === "cyber" ? "bg-cyan-400 border-cyan-800" : "bg-blue-600 border-stone-800"}`}></span>
                      ) : (
                        <span className={`w-2 h-2 rounded-full border ${theme === "cyber" ? "bg-slate-700 border-slate-600" : "bg-stone-400 border-stone-800"}`}></span>
                      )}
                      <span className="font-bold">{comp.name}</span>
                      {isPlayer && (
                        <span className={`text-[10px] px-2 py-0.5 rounded border ml-1 ${
                          theme === "cyber" ? "bg-cyan-950/40 text-cyan-400 border-cyan-800" : "bg-blue-50 text-blue-700 border-blue-300 font-marker uppercase"
                        }`}>HQ</span>
                      )}
                    </td>
                    <td className={`py-4 text-right font-bold font-mono ${theme === "cyber" ? "text-cyan-400" : "text-blue-800"}`}>
                      ${(r.stockPrice ?? comp.stockPrice).toFixed(2)}
                    </td>
                    <td className={`py-4 text-right font-bold font-mono ${
                      theme === "cyber" 
                        ? r.eps >= 0 ? "text-emerald-400" : "text-rose-400" 
                        : r.eps >= 0 ? "text-emerald-700" : "text-red-700"
                    }`}>
                      ${(r.eps ?? 0).toFixed(2)}
                    </td>
                    <td className={`py-4 text-right font-mono ${
                      theme === "cyber" 
                        ? r.cash >= 0 ? "text-emerald-400" : "text-rose-400" 
                        : r.cash >= 0 ? "text-emerald-700" : "text-red-700"
                    }`}>
                      ${(r.cash ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="py-4 text-right text-stone-400 font-mono">
                      {((r.marketShare ?? 0.20) * 100).toFixed(1)}%
                    </td>
                    <td className="py-4 text-right text-stone-400 font-mono">
                      ${(r.revenue ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className={`py-4 text-right font-bold font-mono ${
                      theme === "cyber" 
                        ? r.netIncome >= 0 ? "text-emerald-400" : "text-rose-400" 
                        : r.netIncome >= 0 ? "text-emerald-700" : "text-red-700"
                    }`}>
                      ${(r.netIncome ?? 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </td>
                    <td className={`py-4 text-right uppercase text-[9px] font-bold ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>
                      {isPlayer ? "★ HUMAN LEADER" : comp.aiStrategy}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. VISUAL CHART SYSTEM - Ink/Pencil Ruled Graph Sheets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* STOCK PRICE TREND CHART */}
        <div className={`p-6 rounded-lg shadow-sm flex flex-col justify-between transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800 text-slate-100" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          <div className="flex justify-between items-center mb-6">
            <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              theme === "cyber" ? "text-cyan-400 font-mono" : "text-stone-800 font-marker"
            }`}>
              <BarChart2 size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Stock Price Growth (Ink Log)
            </h4>
            <div className={`flex gap-3 text-[10px] ${theme === "cyber" ? "font-mono" : "font-hand"}`}>
              <span className={theme === "cyber" ? "text-cyan-400" : "text-blue-700"}><span className="w-2.5 h-1 inline-block rounded bg-cyan-400"></span> Apex Corp</span>
              <span className="text-stone-500"><span className="w-2.5 h-1 inline-block bg-stone-500 border-dashed border-t"></span> {selectedCpuName}</span>
            </div>
          </div>

          <div className={`relative h-[220px] w-full border-2 border-dashed rounded p-4 ${
            theme === "cyber" ? "bg-[#0c0f16] border-slate-800" : "bg-[#faf8f5] border-stone-300"
          }`}>
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              {/* charcoal grid lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />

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
                      <text x="5" y="35" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">${maxPrice.toFixed(0)}</text>
                      <text x="5" y="85" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">${(maxPrice * 0.5).toFixed(0)}</text>
                      <text x="5" y="135" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">$1.00</text>

                      {/* Blue/Cyan ink curve for player */}
                      <path d={apexPath} fill="none" stroke={theme === "cyber" ? "#06b6d4" : "#2563eb"} strokeWidth="3" strokeLinecap="round" />
                      {/* Competitor curve */}
                      <path d={cpuPath} fill="none" stroke={theme === "cyber" ? "#f59e0b" : "#6b7280"} strokeWidth="2" strokeDasharray="6,6" strokeLinecap="round" />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.stockPrice / maxPrice) * 150) - 25;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="5" fill={theme === "cyber" ? "#06b6d4" : "#2563eb"} stroke={theme === "cyber" ? "#1e293b" : "#2e2a22"} strokeWidth="1.5" />
                            <text x={x} y="195" fill={theme === "cyber" ? "#475569" : "#5c5446"} className={`text-[9px] font-bold ${theme === "cyber" ? "font-mono" : "font-marker"}`} textAnchor="middle">Q{h.round}</text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                <text x="250" y="100" fill={theme === "cyber" ? "#475569" : "#78716c"} textAnchor="middle" className={`text-xs ${theme === "cyber" ? "font-mono" : "font-hand font-bold"}`}>No ledger logs yet. Commit decisions to trace the stock path.</text>
              )}
            </svg>
          </div>
        </div>

        {/* MARKET SHARE TREND CHART */}
        <div className={`p-6 rounded-lg shadow-sm flex flex-col justify-between transition-all duration-300 ${
          theme === "cyber" ? "bg-[#151922] border border-slate-800 text-slate-100" : "bg-[#fcfbf9] border-2 border-stone-800"
        }`}>
          <div className="flex justify-between items-center mb-6">
            <h4 className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              theme === "cyber" ? "text-cyan-400 font-mono" : "text-stone-800 font-marker"
            }`}>
              <BarChart2 size={14} className={theme === "cyber" ? "text-cyan-400" : "text-stone-700"} /> Aggregated Market Share (Ink Log)
            </h4>
            <div className={`flex gap-3 text-[10px] ${theme === "cyber" ? "font-mono" : "font-hand"}`}>
              <span className={theme === "cyber" ? "text-cyan-400" : "text-blue-700"}><span className="w-2.5 h-1 inline-block rounded bg-cyan-400"></span> Apex Corp</span>
              <span className="text-stone-500"><span className="w-2.5 h-1 inline-block bg-stone-500 border-dashed border-t"></span> {selectedCpuName}</span>
            </div>
          </div>

          <div className={`relative h-[220px] w-full border-2 border-dashed rounded p-4 ${
            theme === "cyber" ? "bg-[#0c0f16] border-slate-800" : "bg-[#faf8f5] border-stone-300"
          }`}>
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              <line x1="0" y1="40" x2="500" y2="40" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke={theme === "cyber" ? "rgba(255,255,255,0.05)" : "rgba(46,42,34,0.1)"} strokeDasharray="3,3" />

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
                      <text x="5" y="35" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">60%</text>
                      <text x="5" y="85" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">30%</text>
                      <text x="5" y="145" fill={theme === "cyber" ? "#475569" : "#5c5446"} className="text-[10px] font-mono">0%</text>

                      <path d={apexPath} fill="none" stroke={theme === "cyber" ? "#06b6d4" : "#2563eb"} strokeWidth="3" strokeLinecap="round" />
                      <path d={cpuPath} fill="none" stroke={theme === "cyber" ? "#f59e0b" : "#6b7280"} strokeWidth="2" strokeDasharray="6,6" strokeLinecap="round" />

                      {/* Markers */}
                      {historyApex.map((h, i) => {
                        const x = i * stepX;
                        const y = 200 - ((h.marketShare / 0.6) * 150) - 25;
                        return (
                          <g key={i}>
                            <circle cx={x} cy={y} r="5" fill={theme === "cyber" ? "#06b6d4" : "#2563eb"} stroke={theme === "cyber" ? "#1e293b" : "#2e2a22"} strokeWidth="1.5" />
                            <text x={x} y="195" fill={theme === "cyber" ? "#475569" : "#5c5446"} className={`text-[9px] font-bold ${theme === "cyber" ? "font-mono" : "font-marker"}`} textAnchor="middle">Q{h.round}</text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()
              ) : (
                <text x="250" y="100" fill={theme === "cyber" ? "#475569" : "#78716c"} textAnchor="middle" className={`text-xs ${theme === "cyber" ? "font-mono" : "font-hand font-bold"}`}>No ledger logs yet. Commit decisions to trace the market share.</text>
              )}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
