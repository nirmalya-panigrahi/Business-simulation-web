/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Package, 
  Settings, 
  RefreshCw, 
  BarChart2, 
  ShieldAlert, 
  Cpu, 
  Award, 
  Zap, 
  Code, 
  FileText, 
  Play, 
  CheckCircle2, 
  Layers, 
  X,
  Plus,
  HelpCircle,
  Users,
  Wrench,
  Activity
} from "lucide-react";
import { 
  GameEngine, 
  Company, 
  CompanyDecisions, 
  DEFAULT_CONFIG, 
  GameConfig, 
  FinancialReport,
  executeTestSimulationRun 
} from "./gameEngine";

// Import modular department pages
import { DashboardView } from "./components/DashboardView";
import { RdView } from "./components/RdView";
import { OperationsView } from "./components/OperationsView";
import { HrView } from "./components/HrView";
import { FinanceView } from "./components/FinanceView";

export default function App() {
  // Config state (allows playtesters to adjust parameters live)
  const [config, setConfig] = useState<GameConfig>(DEFAULT_CONFIG);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [showJSONModal, setShowJSONModal] = useState(false);
  const [jsonOutput, setJsonOutput] = useState("");
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Page Navigation State (Capsim-style command deck)
  const [currentPage, setCurrentPage] = useState<"dashboard" | "rd" | "operations" | "hr" | "finance" | "sandbox">("dashboard");

  // Core Game State
  const [engine, setEngine] = useState<GameEngine | null>(null);
  const [round, setRound] = useState(1);
  const [historyApex, setHistoryApex] = useState<FinancialReport[]>([]);
  const [cpuHistories, setCpuHistories] = useState<Record<string, FinancialReport[]>>({
    "comp_2": [],
    "comp_3": [],
    "comp_4": [],
    "comp_5": []
  });
  const [selectedCpuId, setSelectedCpuId] = useState("comp_2");
  const [scoreLog, setScoreLog] = useState<{round: number, apexPrice: number, bytePrice: number, apexShare: number, byteShare: number}[]>([]);

  // Current Decisions State (Restructured for advanced Low-End / High-End / TQM / HR parameters)
  const [apexDecisions, setApexDecisions] = useState<CompanyDecisions>({
    lowEnd: {
      price: 110,
      marketingSpend: 10000,
      qualityRDSpend: 8000,
      productionVolume: 3000
    },
    highEnd: {
      price: 200,
      marketingSpend: 12000,
      qualityRDSpend: 11000,
      productionVolume: 1500
    },
    capacityInvestment: 300,
    dividendsPaid: 0,
    debtAdjustment: 0,
    sharesAdjustment: 0,
    salary: 4100,
    trainingSpend: 200,
    targetEmployees: 50,
    tqmSpend: 5000,
    settleStrike: false,

    // Modules 10-13 Advanced Decisions
    marketResearchSpend: 15000, // Buy competitive report by default so playtesting is rich!
    greenInitiativeSpend: 5000,
    rawMaterialProcurement: "spot",
    lowEndRegionBAllocation: 30,
    highEndRegionBAllocation: 30,
    capacityInvestmentRegionA: 300,
    capacityInvestmentRegionB: 0,
    lowEndPriceRegionA: 110,
    lowEndPriceRegionB: 115,
    lowEndMarketingRegionA: 7000,
    lowEndMarketingRegionB: 3000,
    highEndPriceRegionA: 200,
    highEndPriceRegionB: 210,
    highEndMarketingRegionA: 8000,
    highEndMarketingRegionB: 4000
  });

  // UI toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize game on load
  useEffect(() => {
    handleRestart();
    // Cache initial engine test run
    setJsonOutput(executeTestSimulationRun());
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleRestart = (customConfig?: GameConfig) => {
    const activeConfig = customConfig || config;
    const game = new GameEngine([
      { name: "Apex Corp (Player)", isAI: false },
      { name: "Prudent Ltd (Conservative CPU)", isAI: true },
      { name: "Nova Inc (Aggressive CPU)", isAI: true },
      { name: "Elite Systems (Premium CPU)", isAI: true },
      { name: "Equilibrium Inc (Balanced CPU)", isAI: true }
    ], activeConfig);

    setEngine(game);
    setRound(1);
    setHistoryApex([]);
    setCpuHistories({
      "comp_2": [],
      "comp_3": [],
      "comp_4": [],
      "comp_5": []
    });
    setSelectedCpuId("comp_2");
    setScoreLog([]);

    // Set advanced initial decision parameters
    setApexDecisions({
      lowEnd: {
        price: 110,
        marketingSpend: 10000,
        qualityRDSpend: 8000,
        productionVolume: 3000
      },
      highEnd: {
        price: 200,
        marketingSpend: 12000,
        qualityRDSpend: 11000,
        productionVolume: 1500
      },
      capacityInvestment: 300,
      dividendsPaid: 0,
      debtAdjustment: 0,
      sharesAdjustment: 0,
      salary: 4100,
      trainingSpend: 200,
      targetEmployees: 50,
      tqmSpend: 5000,
      settleStrike: false,

      // Modules 10-13 Advanced Decisions
      marketResearchSpend: 15000,
      greenInitiativeSpend: 5000,
      rawMaterialProcurement: "spot",
      lowEndRegionBAllocation: 30,
      highEndRegionBAllocation: 30,
      capacityInvestmentRegionA: 300,
      capacityInvestmentRegionB: 0,
      lowEndPriceRegionA: 110,
      lowEndPriceRegionB: 115,
      lowEndMarketingRegionA: 7000,
      lowEndMarketingRegionB: 3000,
      highEndPriceRegionA: 200,
      highEndPriceRegionB: 210,
      highEndMarketingRegionA: 8000,
      highEndMarketingRegionB: 4000
    });

    triggerToast("Game initialized. Round 1 (Q1) is ready for decisions!");
  };

  const handleUpdateConfigValue = (key: keyof GameConfig, value: number) => {
    const updated = { ...config, [key]: value };
    setConfig(updated);
  };

  const handleApplyConfig = () => {
    handleRestart(config);
    setShowConfigModal(false);
    triggerToast("Config applied & simulation restarted!");
  };

  // Generate dynamic live recommendations and utility scores on-the-fly
  const calculateLiveUtility = (price: number, marketing: number, rd: number, brand: number, expected: number, priceCeiling: number) => {
    if (!engine) return 0;
    const priceDiff = Math.max(0, priceCeiling - price);
    const mktScore = marketing * config.marketingEfficiency;
    const rdScore = rd * config.rdEfficiency;
    return Math.max(0, (config.w1 * priceDiff) + (config.w2 * mktScore) + (config.w3 * rdScore) + (config.w4 * brand));
  };

  // Process turn
  const handleProcessTurn = () => {
    if (!engine) return;

    const apexComp = engine.companies.find(c => c.id === "comp_1")!;

    // Sanitize decisions against physical constraints
    const sanitizedApexDecisions = {
      ...apexDecisions,
      lowEnd: {
        ...apexDecisions.lowEnd,
        productionVolume: Math.min(apexDecisions.lowEnd.productionVolume, apexComp.capacity)
      },
      highEnd: {
        ...apexDecisions.highEnd,
        productionVolume: Math.min(apexDecisions.highEnd.productionVolume, apexComp.capacity)
      }
    };

    // Gather decisions for all companies (Player + AI CPUs)
    const decisionsMap: Record<string, CompanyDecisions> = {
      "comp_1": sanitizedApexDecisions
    };

    engine.companies.forEach(company => {
      if (company.isAI) {
        decisionsMap[company.id] = engine.generateAIDecisions(company);
      }
    });

    // Execute engine processing loop
    const reports = engine.process_turn(decisionsMap);
    const apexReport = reports["comp_1"];

    // Update historical logs
    const newHistoryApex = [...historyApex, apexReport];
    setHistoryApex(newHistoryApex);

    const newCpuHistories = { ...cpuHistories };
    Object.keys(newCpuHistories).forEach(id => {
      newCpuHistories[id] = [...(cpuHistories[id] || []), reports[id]];
    });
    setCpuHistories(newCpuHistories);

    setScoreLog([
      ...scoreLog,
      {
        round: round,
        apexPrice: apexReport.stockPrice,
        bytePrice: reports[selectedCpuId].stockPrice,
        apexShare: apexReport.marketShare,
        byteShare: reports[selectedCpuId].marketShare
      }
    ]);

    setRound(round + 1);

    // Bootstrap initial inputs for the next quarter based on results
    const nextLowProd = Math.round(apexReport.lowEnd?.endingInventory === 0 ? apexDecisions.lowEnd.productionVolume * 1.05 : apexDecisions.lowEnd.productionVolume * 0.9);
    const nextHighProd = Math.round(apexReport.highEnd?.endingInventory === 0 ? apexDecisions.highEnd.productionVolume * 1.05 : apexDecisions.highEnd.productionVolume * 0.9);

    setApexDecisions(prev => ({
      ...prev,
      lowEnd: {
        ...prev.lowEnd,
        productionVolume: Math.min(nextLowProd, apexReport.endingCapacity)
      },
      highEnd: {
        ...prev.highEnd,
        productionVolume: Math.min(nextHighProd, apexReport.endingCapacity)
      },
      capacityInvestment: 0, // Reset investments
      dividendsPaid: 0, // Reset dividends
      debtAdjustment: 0, // Reset borrowing actions
      sharesAdjustment: 0, // Reset stock actions
      tqmSpend: 5000, // standard base spend
      settleStrike: false // reset settlement trigger
    }));

    // Stay on executive dashboard to see fresh results
    setCurrentPage("dashboard");
    triggerToast(`Quarter ${round} processed successfully! Operating ledger generated.`);
  };

  // Helper: Retrieve latest financial reports safely
  const getLatestReport = (compHistory: FinancialReport[], defaultVal: any) => {
    if (compHistory.length === 0) return defaultVal;
    return compHistory[compHistory.length - 1];
  };

  const historyByte = cpuHistories[selectedCpuId] || [];
  const selectedCpuName = engine?.companies.find(c => c.id === selectedCpuId)?.name ?? "Prudent Ltd";

  // Shared default initial state for when history is empty
  const defaultInitialReport = {
    stockPrice: config.initialStockPrice,
    eps: 0.0,
    cash: config.initialCash,
    marketShare: 0.20,
    netIncome: 0,
    endingCapacity: config.initialCapacity,
    endingInventory: 0,
    brandAwareness: 20.0,
    roce: 0.0,
    revenue: 0,
    ebitda: 0,
    depreciationExpense: 0,
    cogs: 0,
    grossProfit: 0,
    inventoryValue: 0,
    propertyPlantEquipment: config.initialCapacity * config.costPerCapacityUnit,
    totalAssets: config.initialCash + (config.initialCapacity * config.costPerCapacityUnit),
    debt: 0,
    totalEquity: config.initialCash + (config.initialCapacity * config.costPerCapacityUnit),
    operatingCashFlow: 0,
    investingCashFlow: 0,
    financingCashFlow: 0,
    netCashFlow: 0,
    changeInWorkingCapital: 0,
    firmDemand: 0,
    actualSales: 0,
    unitsProduced: 0,
    beginningInventory: 0,
    beginningCapacity: config.initialCapacity,
    capacityUtilization: 0,
    taxes: 0,
    interestExpense: 0,
    fixedPlantCosts: config.fixedPlantCosts,
    adminCosts: config.adminCosts,
    inventoryHoldingCost: 0,
    taxableIncome: 0,
    emergencyLoanTaken: 0,
    lowEnd: {
      price: 110,
      actualSales: 0,
      endingInventory: 0,
      productQuality: 15.0,
      expectedQuality: 15.0,
      qualityScore: 1.0,
      productAge: 0,
      ageModifier: 1.0,
      marketShare: 0.20,
      firmDemand: 0,
      utilityScore: 0.5,
      beginningInventory: 0,
      unitsProduced: 0,
      revenue: 0,
      cogs: 0,
      grossProfit: 0,
      marketingSpend: 10000,
      qualityRDSpend: 8000,
      inventoryHoldingCost: 0,
      unitCostOfGoods: 18.5
    },
    highEnd: {
      price: 200,
      actualSales: 0,
      endingInventory: 0,
      productQuality: 30.0,
      expectedQuality: 30.0,
      qualityScore: 1.0,
      productAge: 0,
      ageModifier: 1.0,
      marketShare: 0.20,
      firmDemand: 0,
      utilityScore: 0.5,
      beginningInventory: 0,
      unitsProduced: 0,
      revenue: 0,
      cogs: 0,
      grossProfit: 0,
      marketingSpend: 12000,
      qualityRDSpend: 11000,
      inventoryHoldingCost: 0,
      unitCostOfGoods: 55.0
    },

    // HR, TQM defaults
    employees: 50,
    employeeMorale: 1.0,
    employeeProductivity: 1.0,
    standardWorkforceLimit: 4000,
    overtimeRatio: 0.0,
    recruitingCosts: 0,
    severanceCosts: 0,
    turnoverRate: 0.05,
    employeesLost: 0,
    laborStrikeDisrupted: false,
    tqmSavings: 0.0,
    tqmSpend: 5000,
    hrCosts: 205000,

    // Modules 10-13 Advanced report default fields
    marketResearchSpend: 15000,
    industryReportUnlocked: true, // Let them see it on turn 1!
    greenInitiativeSpend: 5000,
    esgScore: 100,
    emissionsPerUnit: 1.0,
    carbonTaxPaid: 0,
    rawMaterialSpotPrice: 15.0,
    procurementType: "spot" as const,
    contractRemainingRounds: 0,
    contractPrice: 15.0,
    actualMaterialCost: 15.0,
    exchangeRateModifier: 1.0,
    shippingCostsPaid: 0,
    tariffsPaid: 0,
    exchangeRateGainLoss: 0,
    repatriatedRevenueRegionB: 0,
    revenueRegionA: 0,
    revenueRegionB: 0,
    lowEndSalesRegionA: 0,
    lowEndSalesRegionB: 0,
    highEndSalesRegionA: 0,
    highEndSalesRegionB: 0,
    lowEndDemandRegionA: 0,
    lowEndDemandRegionB: 0,
    highEndDemandRegionA: 0,
    highEndDemandRegionB: 0,
    capacityRegionA: 3000,
    capacityRegionB: 0
  };

  const latestApex = getLatestReport(historyApex, defaultInitialReport);
  const latestByte = getLatestReport(historyByte, defaultInitialReport);

  // Live Utility Estimates for Slider Visualizers
  const activeMacro = engine ? {
    ...engine.macro,
    economicIndex: engine.market.economicIndex
  } : {
    economicIndex: 1.0,
    inflationRate: 0.02,
    centralInterestRate: 0.05,
    cumulativeInflation: 1.0,
    expectedQualityLow: 15.0,
    expectedQualityHigh: 30.0,
    activeEvent: {
      id: "baseline",
      headline: "Steady State Markets",
      description: "Macroeconomic environment continues inside baseline parameters.",
      demandModifier: 1.0,
      costModifier: 1.0,
      interestRateAdjustment: 0,
      isLaborStrike: false
    }
  };

  const currentApexLowBrand = engine?.companies.find(c => c.id === "comp_1")?.brandAwareness ?? 20.0;
  const currentApexHighBrand = engine?.companies.find(c => c.id === "comp_1")?.brandAwareness ?? 20.0;

  const priceCeilingLow = 135 * activeMacro.cumulativeInflation;
  const priceCeilingHigh = 320 * activeMacro.cumulativeInflation;

  const liveUtilityApexLow = calculateLiveUtility(
    apexDecisions.lowEnd.price,
    apexDecisions.lowEnd.marketingSpend,
    apexDecisions.lowEnd.qualityRDSpend,
    currentApexLowBrand,
    activeMacro.expectedQualityLow,
    priceCeilingLow
  );

  const liveUtilityApexHigh = calculateLiveUtility(
    apexDecisions.highEnd.price,
    apexDecisions.highEnd.marketingSpend,
    apexDecisions.highEnd.qualityRDSpend,
    currentApexHighBrand,
    activeMacro.expectedQualityHigh,
    priceCeilingHigh
  );

  const currentApex = engine?.companies.find(c => c.id === "comp_1") ?? new Company("comp_1", "Apex Corp", false, config);
  const currentCompanies = engine?.companies ?? [];

  return (
    <div className="min-h-screen bg-[#07090E] text-[#E2E8F0] font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-300 pb-12">
      
      {/* Toast Overlay */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900/90 text-[#E2E8F0] font-mono py-4 px-6 rounded-2xl shadow-2xl border border-slate-800 flex items-center gap-3 animate-bounce">
          <CheckCircle2 size={18} className="text-cyan-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* TOP HEADER STATUS BAR - Rounded & Spaced */}
      <header className="border-b border-slate-800/80 bg-[#0B0E14]/85 backdrop-blur-md px-8 py-5 sticky top-0 z-40 shadow-lg shadow-black/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-[#718096] font-bold font-mono">SIMULATION EXECUTIVE SUITE</span>
              <span className="text-xl font-mono text-cyan-400 font-extrabold tracking-widest">
                QUARTERLY TYCOON <span className="text-xs text-[#718096] font-sans font-normal ml-1.5 bg-slate-800/40 px-2.5 py-1 rounded-full border border-slate-800/50">v2.5 Advanced Portfolio Engine</span>
              </span>
            </div>
            <div className="h-8 w-[1px] bg-slate-800 hidden lg:block"></div>
            <div className="flex flex-col hidden lg:flex font-mono">
              <span className="text-[9px] uppercase tracking-widest text-[#718096] font-bold">Fiscial Quarter</span>
              <span className="text-sm font-bold text-[#E2E8F0]">
                Q{round} <span className="text-[10px] text-cyan-500/80 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-900/30 font-semibold ml-1.5">Year {Math.floor((round - 1) / 4) + 1}</span>
              </span>
            </div>
          </div>

          {/* UTILITY CONTROLS */}
          <div className="flex flex-wrap items-center gap-3">
            <button 
              id="help-btn"
              onClick={() => setShowHelpModal(true)}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-slate-900/40 border border-slate-800 hover:border-cyan-500/50 hover:bg-[#1C2330] transition-all px-4 py-2.5 rounded-xl text-[#E2E8F0] font-mono shadow-md"
            >
              <HelpCircle size={14} className="text-cyan-400" />
              How It Works
            </button>
            <button 
              id="json-test-btn"
              onClick={() => {
                setJsonOutput(executeTestSimulationRun());
                setShowJSONModal(true);
              }}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-slate-900/40 border border-slate-800 hover:border-cyan-500/50 hover:bg-[#1C2330] transition-all px-4 py-2.5 rounded-xl text-[#E2E8F0] font-mono shadow-md"
            >
              <Code size={14} className="text-cyan-400" />
              Engine Test JSON
            </button>
            <button 
              id="config-btn"
              onClick={() => setShowConfigModal(true)}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-slate-900/40 border border-slate-800 hover:border-indigo-500/50 hover:bg-[#1C2330] transition-all px-4 py-2.5 rounded-xl text-[#E2E8F0] font-mono shadow-md"
            >
              <Settings size={14} className="text-[#818cf8]" />
              Simulation Weights
            </button>
            <button 
              id="reset-btn"
              onClick={() => handleRestart()}
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-slate-900/40 border border-rose-950/60 hover:bg-rose-950/20 hover:border-rose-500 text-rose-400 transition-all px-4 py-2.5 rounded-xl font-mono shadow-md"
            >
              <RefreshCw size={14} />
              Reset Sim
            </button>
          </div>
        </div>
      </header>

      {/* CORE LAYOUT WITH CORPORATE DEPT DRAWER SIDEBAR - Spaced & Curved */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDE BAR OPERATIONS PANEL */}
        <aside className="lg:col-span-3 space-y-6 font-mono">
          {/* ADVANCE PERIOD TURN BOARD */}
          <div className="bg-slate-900/30 border border-slate-800/60 p-5 rounded-2xl space-y-4 shadow-xl">
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block border-b border-slate-800/50 pb-2">FISCAL OPERATIONS</span>
            <p className="text-[11px] text-[#718096] leading-relaxed font-sans">
              Advance the quarter to process pricing, workforce dynamics, Lean reductions, and interest cycles.
            </p>
            <button
              id="advance-btn"
              onClick={handleProcessTurn}
              className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2.5 text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-cyan-900/30"
            >
              <Play size={14} fill="currentColor" />
              Commit Decisions
            </button>
          </div>

          {/* BRAND AND CASH METRIC HUD */}
          <div className="bg-slate-900/30 border border-slate-800/60 p-5 rounded-2xl space-y-4 shadow-xl">
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block border-b border-slate-800/50 pb-2">Apex Corp Live HUD</span>
            
            <div className="space-y-2.5 text-[10px] uppercase font-mono">
              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px]">Cash Pool:</span>
                <span className={`font-bold text-xs ${latestApex.cash >= 0 ? "text-emerald-400" : "text-rose-500"}`}>
                  ${Math.round(latestApex.cash).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px]">Share Value:</span>
                <span className="font-bold text-xs text-cyan-400">
                  ${latestApex.stockPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-xl border border-slate-800/40 shadow-inner">
                <span className="text-slate-400 text-[8px]">Brand Authority:</span>
                <span className="font-bold text-xs text-indigo-400">
                  {latestApex.brandAwareness.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* ENGINE DISCLOSURE STATUS INFO CARD */}
          <div className="bg-slate-900/30 border border-slate-800/60 p-5 rounded-2xl space-y-3 text-[10px] leading-relaxed shadow-xl">
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold block border-b border-slate-800/50 pb-2">Engine Status Overview</span>
            <div className="font-sans text-slate-400 space-y-2">
              <div className="flex justify-between border-b border-slate-800/20 pb-1.5 mt-1 font-mono text-[9px]">
                <span>Q1 - Phase 1:</span>
                <span className="text-emerald-400 font-bold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/20">UNLOCKED</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/20 pb-1.5 mt-1 font-mono text-[9px]">
                <span>Q2 - Phase 2:</span>
                <span className={round >= 2 ? "text-emerald-400 font-bold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/20" : "text-amber-500 font-bold bg-amber-950/15 px-1.5 py-0.5 rounded border border-amber-900/20"}>
                  {round >= 2 ? "UNLOCKED" : "LOCKED"}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-800/20 pb-1.5 mt-1 font-mono text-[9px]">
                <span>Q3 - Phase 3:</span>
                <span className={round >= 3 ? "text-emerald-400 font-bold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/20" : "text-amber-500 font-bold bg-amber-950/15 px-1.5 py-0.5 rounded border border-amber-900/20"}>
                  {round >= 3 ? "UNLOCKED" : "LOCKED"}
                </span>
              </div>
              <div className="flex justify-between pb-1.5 mt-1 font-mono text-[9px]">
                <span>Q4 - Phase 4:</span>
                <span className={round >= 4 ? "text-emerald-400 font-bold bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/20" : "text-amber-500 font-bold bg-amber-950/15 px-1.5 py-0.5 rounded border border-amber-900/20"}>
                  {round >= 4 ? "UNLOCKED" : "LOCKED"}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONSOLE PLAY AREA WITH HORIZONTAL TAB MENU */}
        <div className="lg:col-span-9 space-y-8">
          
          {/* HORIZONTAL DEPT TAB NAVIGATION - Beautiful Curved Pills with Spacing */}
          <div className="bg-slate-950/60 border border-slate-800/60 p-2 rounded-2xl grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono shadow-xl">
            <button
              onClick={() => setCurrentPage("dashboard")}
              className={`py-3 px-4 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-2 border ${
                currentPage === "dashboard" 
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-md shadow-cyan-950/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border-transparent"
              }`}
            >
              <Layers size={14} className={currentPage === "dashboard" ? "text-cyan-400" : "text-slate-500"} />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setCurrentPage("rd")}
              className={`py-3 px-4 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-2 border ${
                currentPage === "rd" 
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-md shadow-cyan-950/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border-transparent"
              }`}
            >
              <Cpu size={14} className={currentPage === "rd" ? "text-cyan-400" : "text-slate-500"} />
              <span>Segment R&D</span>
            </button>
            <button
              onClick={() => setCurrentPage("operations")}
              className={`py-3 px-4 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-2 border ${
                currentPage === "operations" 
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-md shadow-cyan-950/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border-transparent"
              }`}
            >
              <Wrench size={14} className={currentPage === "operations" ? "text-cyan-400" : "text-slate-500"} />
              <span>Operations</span>
            </button>
            <button
              onClick={() => setCurrentPage("hr")}
              className={`py-3 px-4 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-2 border ${
                currentPage === "hr" 
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-md shadow-cyan-950/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border-transparent"
              }`}
            >
              <Users size={14} className={currentPage === "hr" ? "text-cyan-400" : "text-slate-500"} />
              <span>Personnel</span>
            </button>
            <button
              onClick={() => setCurrentPage("finance")}
              className={`py-3 px-4 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-300 flex flex-col sm:flex-row items-center justify-center gap-2 border ${
                currentPage === "finance" 
                  ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30 shadow-md shadow-cyan-950/10" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/20 border-transparent"
              }`}
            >
              <DollarSign size={14} className={currentPage === "finance" ? "text-cyan-400" : "text-slate-500"} />
              <span>Finance</span>
            </button>
          </div>

          {currentPage === "dashboard" && (
            <DashboardView
              round={round}
              macro={activeMacro}
              latestApex={latestApex}
              latestByte={latestByte}
              selectedCpuId={selectedCpuId}
              setSelectedCpuId={setSelectedCpuId}
              selectedCpuName={selectedCpuName}
              companies={currentCompanies}
              historyApex={historyApex}
              cpuHistories={cpuHistories}
              scoreLog={scoreLog}
            />
          )}

          {currentPage === "rd" && (
            <RdView
              decisions={apexDecisions}
              setDecisions={setApexDecisions}
              macro={activeMacro}
              config={config}
              company={currentApex}
              companies={currentCompanies}
              liveUtilityApexLow={liveUtilityApexLow}
              liveUtilityApexHigh={liveUtilityApexHigh}
            />
          )}

          {currentPage === "operations" && (
            <OperationsView
              decisions={apexDecisions}
              setDecisions={setApexDecisions}
              macro={activeMacro}
              config={config}
              company={currentApex}
            />
          )}

          {currentPage === "hr" && (
            <HrView
              decisions={apexDecisions}
              setDecisions={setApexDecisions}
              macro={activeMacro}
              config={config}
              company={currentApex}
            />
          )}

          {currentPage === "finance" && (
            <FinanceView
              decisions={apexDecisions}
              setDecisions={setApexDecisions}
              macro={activeMacro}
              config={config}
              latestApex={latestApex}
              latestByte={latestByte}
              selectedCpuId={selectedCpuId}
              setSelectedCpuId={setSelectedCpuId}
              selectedCpuName={selectedCpuName}
              companies={currentCompanies}
            />
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#2D3748] bg-[#0B0E14] py-8 px-6 text-center text-[10px] font-mono text-[#718096]">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="uppercase tracking-wider">Quarterly Tycoon Portfolio Simulation Engine is powered by structured, Object-Oriented Financial Modeling Algorithms.</p>
          <p>© 2026 Enterprise Sim Labs. All Rights Reserved. Prepared for Google AI Studio.</p>
        </div>
      </footer>

      {/* BALANCING CONFIG DRAWER / MODAL */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0E14]/90 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#151921] border border-[#2D3748] rounded-sm w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl font-mono text-xs">
            <div className="p-5 border-b border-[#2D3748] flex justify-between items-center bg-[#0B0E14] rounded-t-sm">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-500 flex items-center gap-2">
                  <Settings size={14} className="text-cyan-400" />
                  Simulation Engine Balancing Weights
                </h3>
                <p className="text-[10px] text-[#718096]">Tweak core constraints to live re-balance game mechanics</p>
              </div>
              <button 
                onClick={() => setShowConfigModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-sm hover:bg-[#2D3748] transition"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Marketing Scoring weights */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Utility Weights (Attractiveness Index)</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">w1: Price Weight</label>
                    <input 
                      type="number" 
                      step="0.05"
                      value={config.w1}
                      onChange={(e) => handleUpdateConfigValue("w1", parseFloat(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">w2: Marketing Weight</label>
                    <input 
                      type="number" 
                      step="0.05"
                      value={config.w2}
                      onChange={(e) => handleUpdateConfigValue("w2", parseFloat(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">w3: Quality Weight</label>
                    <input 
                      type="number" 
                      step="0.05"
                      value={config.w3}
                      onChange={(e) => handleUpdateConfigValue("w3", parseFloat(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">w4: Brand Weight</label>
                    <input 
                      type="number" 
                      step="0.05"
                      value={config.w4}
                      onChange={(e) => handleUpdateConfigValue("w4", parseFloat(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Economic variables */}
              <div className="border-t border-[#2D3748] pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Base Economic Scaling</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">Base Demand</label>
                    <input 
                      type="number" 
                      value={config.baseDemand}
                      onChange={(e) => handleUpdateConfigValue("baseDemand", parseInt(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">Holding Cost / Unit</label>
                    <input 
                      type="number" 
                      step="0.5"
                      value={config.inventoryHoldingCostPerUnit}
                      onChange={(e) => handleUpdateConfigValue("inventoryHoldingCostPerUnit", parseFloat(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">Initial Plant Capacity</label>
                    <input 
                      type="number" 
                      value={config.initialCapacity}
                      onChange={(e) => handleUpdateConfigValue("initialCapacity", parseInt(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5 bg-[#0B0E14] p-3 rounded-sm border border-[#2D3748]">
                    <label className="text-[10px] text-slate-400 uppercase">Recruiting Fee</label>
                    <input 
                      type="number" 
                      value={config.recruitingFee}
                      onChange={(e) => handleUpdateConfigValue("recruitingFee", parseInt(e.target.value))}
                      className="w-full bg-[#151921] border border-[#2D3748] rounded-sm px-2 py-1 text-xs font-bold text-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>

            <div className="p-5 border-t border-[#2D3748] bg-[#0B0E14] flex justify-end gap-3 rounded-b-sm">
              <button 
                onClick={() => setShowConfigModal(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-sm text-[10px] font-bold uppercase transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleApplyConfig}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-sm text-[10px] font-bold uppercase tracking-wider transition"
              >
                Apply & Restart Sim
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HOW IT WORKS EDUCATION MODAL */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0E14]/90 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#151921] border border-[#2D3748] rounded-sm w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl font-mono text-xs">
            <div className="p-5 border-b border-[#2D3748] flex justify-between items-center bg-[#0B0E14] rounded-t-sm">
              <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-500 flex items-center gap-2">
                <HelpCircle size={14} className="text-cyan-400" />
                Quarterly Tycoon Operations Manual
              </h3>
              <button onClick={() => setShowHelpModal(false)} className="text-slate-400 hover:text-white p-1 rounded-sm">
                <X size={16} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1 text-slate-300 font-sans leading-relaxed text-[11px]">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-bold mb-1">1. Product Segmentation & Drift</h4>
                <p>
                  You manage two segments. The <strong>Low-End (CoreX)</strong> expects lower specs (~15 points) and is highly price sensitive. The <strong>High-End (PrimeX)</strong> wants extreme quality (~30 points) and tolerates high prices. Both expectations drift upward each round. Spend on R&D to match these expectations!
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-bold mb-1">2. Workforce and Strike Risks</h4>
                <p>
                  Your employees determine your production capability. Paying below inflation-adjusted benchmarks ($4,000 * inflation) or overworking them with heavy overtime reduces morale. If morale falls below 60%, a labor strike might be triggered, collapsing productivity by 50% unless settled for a $50,000 fee.
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-bold mb-1">3. Lean & Six Sigma (TQM)</h4>
                <p>
                  Capital invested in Lean Initiatives permanently reduces your variable cost of production across both segments forever (capped at 40% maximum savings). This is your key driver for high profit margins in late-game rounds.
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-bold mb-1">4. Restructuring & The Big Squeeze</h4>
                <p>
                  Perform share buybacks to increase EPS and share valuation, or issue new common stock to raise quick liquid capital. Ensure you keep cash balances above $0! Falling below zero triggers an emergency "Big Squeeze" high-interest loan and a hefty 25% stock price devaluation penalty.
                </p>
              </div>
            </div>

            <div className="p-4 border-t border-[#2D3748] bg-[#0B0E14] flex justify-end">
              <button onClick={() => setShowHelpModal(false)} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-sm text-[10px] uppercase font-bold tracking-wider">
                Dismiss Instructions
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JSON ENGINE TEST DRAWER */}
      {showJSONModal && (
        <div className="fixed inset-0 z-50 bg-[#0B0E14]/90 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#151921] border border-[#2D3748] rounded-sm w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl font-mono text-[10px]">
            <div className="p-5 border-b border-[#2D3748] flex justify-between items-center bg-[#0B0E14] rounded-t-sm">
              <h3 className="text-xs uppercase tracking-wider text-cyan-500 flex items-center gap-2">
                <Code size={14} className="text-cyan-400" />
                Backend Engine Simulation Run Outputs
              </h3>
              <button onClick={() => setShowJSONModal(false)} className="text-slate-400 hover:text-white p-1 rounded-sm">
                <X size={16} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto bg-[#0B0E14] text-emerald-400 p-4 rounded-sm flex-1 font-mono whitespace-pre select-all selection:bg-emerald-500/20">
              {jsonOutput}
            </div>

            <div className="p-4 border-t border-[#2D3748] bg-[#0B0E14] flex justify-end">
              <button onClick={() => setShowJSONModal(false)} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-sm text-[10px] uppercase font-bold tracking-wider">
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
