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
  // Theme state to toggle between sketch / cyber
  const [theme, setTheme] = useState<"sketch" | "cyber">((() => {
    const saved = localStorage.getItem("tycoon-theme");
    return (saved === "cyber" || saved === "sketch") ? saved : "sketch";
  }) as () => "sketch" | "cyber");

  useEffect(() => {
    localStorage.setItem("tycoon-theme", theme);
  }, [theme]);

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
    <div className={`min-h-screen pb-12 relative overflow-hidden transition-colors duration-300 ${
      theme === "cyber" 
        ? "bg-[#0b0e14] text-slate-100 font-mono antialiased selection:bg-cyan-500/30 selection:text-white" 
        : "paper-bg text-[#2e2a22] font-sans antialiased selection:bg-amber-200 selection:text-[#2e2a22]"
    }`}>
      
      {/* Absolute Decorative Background Elements (only for sketch theme) */}
      {theme === "sketch" && (
        <>
          <div className="absolute top-24 left-10 w-32 h-32 rounded-full border-2 border-amber-900/5 pointer-events-none" style={{ borderRadius: "48% 52% 43% 57% / 50% 48% 52% 50%" }} />
          <div className="absolute top-1/2 right-12 w-48 h-48 rounded-full border-4 border-amber-900/5 pointer-events-none" style={{ borderRadius: "41% 59% 47% 53% / 44% 56% 44% 56%" }} />
        </>
      )}
      
      {/* Toast Overlay Styled appropriately */}
      {toastMessage && (
        theme === "cyber" ? (
          <div className="fixed top-6 right-6 z-50 bg-[#0f172a] text-cyan-400 border border-cyan-500 py-3 px-5 rounded shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center gap-3 animate-pulse font-mono text-xs">
            <CheckCircle2 size={16} className="text-cyan-400" />
            <span className="font-bold tracking-wider">{toastMessage}</span>
          </div>
        ) : (
          <div className="fixed top-6 right-6 z-50 bg-[#fffbeb] text-[#854d0e] border-2 border-[#ca8a04] py-4 px-6 rounded-lg shadow-lg flex items-center gap-3 animate-bounce font-hand text-base">
            <CheckCircle2 size={20} className="text-[#ca8a04]" />
            <span className="font-bold tracking-wide">{toastMessage}</span>
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#fde047] rotate-45 border-r border-b border-[#ca8a04]/40" />
          </div>
        )
      )}

      {/* TOP HEADER STATUS BAR */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        theme === "cyber" 
          ? "border-b border-slate-800 bg-[#121622]/95 backdrop-blur px-8 py-5 shadow-lg" 
          : "border-b-4 border-double border-[#2e2a22] bg-[#fcfbf9] px-8 py-5 shadow-sm"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className={`text-[10px] uppercase tracking-widest ${theme === "cyber" ? "text-cyan-500/70 font-mono" : "font-marker text-stone-500"}`}>
                ★ ENTERPRISE SIM LABS DIRECTIVE ★
              </span>
              <span className={`font-display font-extrabold tracking-tight relative ${
                theme === "cyber" ? "text-cyan-400 text-2xl" : "text-[#2e2a22] text-3xl"
              }`}>
                THE QUARTERLY TYCOON
                <span className={`absolute -top-3 -right-6 text-[10px] px-1 py-0.5 rounded rotate-12 font-bold uppercase tracking-widest ${
                  theme === "cyber" ? "bg-cyan-950/80 text-cyan-400 border border-cyan-500/40" : "font-sketch text-red-600 border border-red-600"
                }`}>v2.5</span>
              </span>
            </div>
            <div className={`h-10 w-[2px] hidden lg:block ${theme === "cyber" ? "bg-slate-800" : "bg-[#2e2a22]"}`}></div>
            <div className={`flex flex-col hidden lg:flex ${theme === "cyber" ? "font-mono" : "font-hand"}`}>
              <span className={`text-[11px] uppercase tracking-widest ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-bold"}`}>Ledger Period</span>
              <span className={`text-xl font-bold flex items-center gap-1.5 ${theme === "cyber" ? "text-slate-200" : "text-[#2e2a22]"}`}>
                Fiscal Quarter #{round} 
                <span className={`text-[11px] px-2 py-0.5 rounded border-2 border-dashed font-bold ${
                  theme === "cyber" ? "text-cyan-400 bg-cyan-950/40 border-cyan-800" : "text-blue-700 bg-blue-50 border-blue-300"
                }`}>Year {Math.floor((round - 1) / 4) + 1}</span>
              </span>
            </div>
          </div>

          {/* UTILITY CONTROLS */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={() => setTheme(theme === "sketch" ? "cyber" : "sketch")}
              className={
                theme === "cyber"
                  ? "flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-500 bg-[#151922] border border-amber-800 hover:bg-amber-950/40 hover:border-amber-400 rounded transition"
                  : "sketch-btn-primary flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2e2a22]"
              }
            >
              {theme === "cyber" ? (
                <>
                  <FileText size={14} className="text-amber-500" />
                  Drafting Theme
                </>
              ) : (
                <>
                  <Cpu size={14} className="text-blue-600 animate-pulse" />
                  Cyber UI
                </>
              )}
            </button>

            <button 
              id="help-btn"
              onClick={() => setShowHelpModal(true)}
              className={
                theme === "cyber"
                  ? "flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-400 bg-[#151922] border border-cyan-800 hover:bg-cyan-950/40 hover:border-cyan-400 rounded transition"
                  : "sketch-btn flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2e2a22] hover:bg-stone-50"
              }
            >
              <HelpCircle size={14} className={theme === "cyber" ? "text-cyan-400" : "text-blue-600"} />
              Manual
            </button>
            <button 
              id="json-test-btn"
              onClick={() => {
                setJsonOutput(executeTestSimulationRun());
                setShowJSONModal(true);
              }}
              className={
                theme === "cyber"
                  ? "flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-400 bg-[#151922] border border-cyan-800 hover:bg-cyan-950/40 hover:border-cyan-400 rounded transition"
                  : "sketch-btn flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2e2a22] hover:bg-stone-50"
              }
            >
              <Code size={14} className={theme === "cyber" ? "text-cyan-400" : "text-[#2e2a22]"} />
              JSON Report
            </button>
            <button 
              id="config-btn"
              onClick={() => setShowConfigModal(true)}
              className={
                theme === "cyber"
                  ? "flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-400 bg-[#151922] border border-orange-800 hover:bg-orange-950/40 hover:border-orange-400 rounded transition"
                  : "sketch-btn flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2e2a22] hover:bg-stone-50"
              }
            >
              <Settings size={14} className="text-orange-600" />
              Weights
            </button>
            <button 
              id="reset-btn"
              onClick={() => handleRestart()}
              className={
                theme === "cyber"
                  ? "flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-rose-400 bg-[#151922] border border-rose-800 hover:bg-rose-950/40 hover:border-rose-400 rounded transition"
                  : "sketch-btn-danger flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider hover:opacity-90"
              }
            >
              <RefreshCw size={14} />
              Reset Sim
            </button>
          </div>
        </div>
      </header>

      {/* CORE LAYOUT WITH STICKY NOTES AND BINDER PANEL */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        
        {/* SIDE BAR OPERATIONS PANEL */}
        <aside className="lg:col-span-3 space-y-8">
          
          {/* STICKY NOTE 1: COMMIT DECISIONS */}
          <div className={`p-6 rounded-lg space-y-4 shadow-md relative overflow-hidden transition-all duration-300 ${
            theme === "cyber"
              ? "bg-[#151921] border border-slate-800 text-slate-100"
              : "bg-[#fffbeb] border-2 border-amber-900/30 text-amber-950 rotate-[-0.7deg]"
          }`}>
            {/* Top Tape strip (sketch only) */}
            {theme === "sketch" && (
              <div className="absolute top-0 left-1/3 right-1/3 h-4 masking-tape -translate-y-2 opacity-80" />
            )}
            <div className={`flex justify-between items-center pb-1 border-b ${
              theme === "cyber" ? "border-slate-800" : "border-amber-900/10"
            }`}>
              <span className={`text-[11px] uppercase tracking-widest ${
                theme === "cyber" ? "text-cyan-400 font-mono" : "font-marker text-[#854d0e]"
              }`}>★ FISCAL ACTION</span>
              <span className={theme === "cyber" ? "text-rose-400 text-xs font-bold" : "text-xs font-sketch text-red-600 font-bold"}>URGENT</span>
            </div>
            <p className={`text-xs leading-relaxed ${
              theme === "cyber" ? "text-slate-400 font-mono" : "text-amber-950 font-hand text-base"
            }`}>
              Seal your corporate logs and post your quarterly ledger to the Sim Labs ledger board. Let's process the market dynamics.
            </p>
            <button
              id="advance-btn"
              onClick={handleProcessTurn}
              className={
                theme === "cyber"
                  ? "w-full bg-[#0891b2] hover:bg-[#06b6d4] text-black font-mono font-bold py-3 px-4 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.25)] text-xs uppercase tracking-wider transition-all active:translate-y-[1px]"
                  : "w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white font-marker py-3 px-4 rounded border-2 border-stone-800 shadow-[3px_3px_0px_0px_rgba(46,42,34,1)] text-sm uppercase tracking-wide transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(46,42,34,1)]"
              }
            >
              Commit Ledger
            </button>
          </div>

          {/* STICKY NOTE 2: METRICS HUD */}
          <div className={`p-6 rounded-lg space-y-4 shadow-md relative overflow-hidden transition-all duration-300 ${
            theme === "cyber"
              ? "bg-[#151921] border border-slate-800 text-slate-100"
              : "bg-[#f0f9ff] border-2 border-sky-900/20 text-sky-950 rotate-[0.5deg]"
          }`}>
            {/* Corner paperclip detail / decoration */}
            {theme === "sketch" && (
              <>
                <div className="absolute top-2 right-4 w-4 h-8 border-2 border-stone-400 rounded-full opacity-60 rotate-45 pointer-events-none" />
                <span className="text-[11px] font-marker tracking-widest text-sky-800 uppercase block border-b border-sky-950/10 pb-1">APEX CORP MEMO HUD</span>
              </>
            )}
            {theme === "cyber" && (
              <span className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase block border-b border-slate-800 pb-1">APEX CORP METRICS HUD</span>
            )}
            
            <div className={`space-y-3 ${theme === "cyber" ? "font-mono" : "font-hand text-base"}`}>
              <div className={`flex justify-between items-center p-2.5 rounded border ${
                theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-white/70 border-sky-200"
              }`}>
                <span className={`text-[10px] uppercase ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Cash Pool:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-emerald-400" : latestApex.cash >= 0 ? "text-emerald-700" : "text-rose-700"} ${theme === "cyber" ? "" : "text-lg"}`}>
                  ${Math.round(latestApex.cash).toLocaleString()}
                </span>
              </div>
              <div className={`flex justify-between items-center p-2.5 rounded border ${
                theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-white/70 border-sky-200"
              }`}>
                <span className={`text-[10px] uppercase ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Share Price:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-cyan-400" : "text-blue-700"} ${theme === "cyber" ? "" : "text-lg"}`}>
                  ${latestApex.stockPrice.toFixed(2)}
                </span>
              </div>
              <div className={`flex justify-between items-center p-2.5 rounded border ${
                theme === "cyber" ? "bg-[#0b0e14] border-slate-800" : "bg-white/70 border-sky-200"
              }`}>
                <span className={`text-[10px] uppercase ${theme === "cyber" ? "text-slate-500" : "text-stone-500 font-marker"}`}>Brand Index:</span>
                <span className={`font-bold ${theme === "cyber" ? "text-purple-400" : "text-purple-700"} ${theme === "cyber" ? "" : "text-lg"}`}>
                  {latestApex.brandAwareness.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* STICKY NOTE 3: SIM LABS NOTEPAD */}
          <div className={`p-5 rounded-lg space-y-3 shadow-md relative transition-all duration-300 ${
            theme === "cyber"
              ? "bg-[#151921] border border-slate-800 text-slate-100"
              : "bg-[#fcfbf9] border-2 border-stone-800 text-[#2e2a22]"
          }`}>
            {theme === "sketch" && (
              <div className="absolute top-0 left-1/4 right-1/4 h-4 masking-tape -translate-y-2 opacity-80" />
            )}
            <span className={`text-[11px] uppercase block pb-1 border-b ${
              theme === "cyber" ? "font-mono tracking-widest text-cyan-400 border-slate-800" : "font-marker tracking-widest text-stone-700 border-stone-200"
            }`}>QUARTER STATUS CONTROL</span>
            <div className={`space-y-2.5 ${theme === "cyber" ? "font-mono text-xs" : "font-hand text-base"}`}>
              <div className={`flex justify-between items-center border-b pb-1 ${theme === "cyber" ? "border-slate-800/55" : "border-stone-100"}`}>
                <span>Phase 1 (Q1):</span>
                <span className={theme === "cyber" ? "text-cyan-400 font-bold" : "text-blue-700 font-bold"}>COMPLETED</span>
              </div>
              <div className={`flex justify-between items-center border-b pb-1 ${theme === "cyber" ? "border-slate-800/55" : "border-stone-100"}`}>
                <span>Phase 2 (Q2):</span>
                <span className={round >= 2 ? (theme === "cyber" ? "text-cyan-400 font-bold" : "text-blue-700 font-bold") : (theme === "cyber" ? "text-slate-600" : "text-stone-400")}>
                  {round >= 2 ? "OPENED" : "LOCKED"}
                </span>
              </div>
              <div className={`flex justify-between items-center border-b pb-1 ${theme === "cyber" ? "border-slate-800/55" : "border-stone-100"}`}>
                <span>Phase 3 (Q3):</span>
                <span className={round >= 3 ? (theme === "cyber" ? "text-cyan-400 font-bold" : "text-blue-700 font-bold") : (theme === "cyber" ? "text-slate-600" : "text-stone-400")}>
                  {round >= 3 ? "OPENED" : "LOCKED"}
                </span>
              </div>
              <div className={`flex justify-between items-center pb-1`}>
                <span>Phase 4 (Q4):</span>
                <span className={round >= 4 ? (theme === "cyber" ? "text-cyan-400 font-bold" : "text-blue-700 font-bold") : (theme === "cyber" ? "text-slate-600" : "text-stone-400")}>
                  {round >= 4 ? "OPENED" : "LOCKED"}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONSOLE PLAY AREA */}
        <div className="lg:col-span-9 space-y-8 relative">
          
          {/* HORIZONTAL FILE TABS */}
          <div className={`flex flex-wrap gap-1 relative z-10 -mb-0.5 ${
            theme === "cyber" ? "font-mono text-xs" : "font-hand text-base"
          }`}>
            <button
              onClick={() => setCurrentPage("dashboard")}
              className={`px-5 py-2.5 rounded-t-lg font-bold text-sm tracking-wider transition-all duration-150 flex items-center gap-1.5 border-2 border-b-0 ${
                theme === "cyber" 
                  ? "bg-[#121622] text-cyan-400 border-slate-800 translate-y-[2px]" 
                  : "bg-white text-[#2e2a22] border-[#2e2a22] translate-y-[2px]"
              }`}
            >
              <Layers size={14} className={currentPage === "dashboard" ? (theme === "cyber" ? "text-cyan-400" : "text-blue-600") : "text-stone-500"} />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setCurrentPage("rd")}
              className={`px-5 py-2.5 rounded-t-lg font-bold text-sm tracking-wider transition-all duration-150 flex items-center gap-1.5 border-2 border-b-0 ${
                theme === "cyber" 
                  ? "bg-[#121622] text-cyan-400 border-slate-800 translate-y-[2px]" 
                  : "bg-white text-[#2e2a22] border-[#2e2a22] translate-y-[2px]"
              }`}
            >
              <Cpu size={14} className={currentPage === "rd" ? (theme === "cyber" ? "text-cyan-400" : "text-blue-600") : "text-stone-500"} />
              <span>R&D Dept</span>
            </button>
            <button
              onClick={() => setCurrentPage("operations")}
              className={`px-5 py-2.5 rounded-t-lg font-bold text-sm tracking-wider transition-all duration-150 flex items-center gap-1.5 border-2 border-b-0 ${
                theme === "cyber" 
                  ? "bg-[#121622] text-cyan-400 border-slate-800 translate-y-[2px]" 
                  : "bg-white text-[#2e2a22] border-[#2e2a22] translate-y-[2px]"
              }`}
            >
              <Wrench size={14} className={currentPage === "operations" ? (theme === "cyber" ? "text-cyan-400" : "text-blue-600") : "text-stone-500"} />
              <span>Operations</span>
            </button>
            <button
              onClick={() => setCurrentPage("hr")}
              className={`px-5 py-2.5 rounded-t-lg font-bold text-sm tracking-wider transition-all duration-150 flex items-center gap-1.5 border-2 border-b-0 ${
                theme === "cyber" 
                  ? "bg-[#121622] text-cyan-400 border-slate-800 translate-y-[2px]" 
                  : "bg-white text-[#2e2a22] border-[#2e2a22] translate-y-[2px]"
              }`}
            >
              <Users size={14} className={currentPage === "hr" ? (theme === "cyber" ? "text-cyan-400" : "text-blue-600") : "text-stone-500"} />
              <span>Personnel</span>
            </button>
            <button
              onClick={() => setCurrentPage("finance")}
              className={`px-5 py-2.5 rounded-t-lg font-bold text-sm tracking-wider transition-all duration-150 flex items-center gap-1.5 border-2 border-b-0 ${
                theme === "cyber" 
                  ? "bg-[#121622] text-cyan-400 border-slate-800 translate-y-[2px]" 
                  : "bg-white text-[#2e2a22] border-[#2e2a22] translate-y-[2px]"
              }`}
            >
              <DollarSign size={14} className={currentPage === "finance" ? (theme === "cyber" ? "text-cyan-400" : "text-blue-600") : "text-stone-500"} />
              <span>Finance</span>
            </button>
          </div>

          {/* MAIN PAGE CONTAINER */}
          <div className={`p-8 rounded-b-lg rounded-tr-lg relative overflow-hidden min-h-[500px] transition-all duration-300 ${
            theme === "cyber"
              ? "bg-[#121622]/90 border border-slate-800 shadow-2xl backdrop-blur"
              : "bg-white border-2 border-stone-800 shadow-[4px_4px_0px_0px_rgba(46,42,34,1)]"
          }`}>
            
            {/* Binder Spirals Decoration */}
            {theme === "sketch" && (
              <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-8 pointer-events-none z-10">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-6 h-2 bg-gradient-to-r from-stone-300 via-stone-100 to-stone-400 border border-stone-600 rounded-full -ml-3 shadow-sm rotate-[-5deg]" />
                ))}
              </div>
            )}

            <div className={theme === "sketch" ? "pl-6" : "pl-0"}>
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
                  theme={theme}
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
                  theme={theme}
                />
              )}

              {currentPage === "operations" && (
                <OperationsView
                  decisions={apexDecisions}
                  setDecisions={setApexDecisions}
                  macro={activeMacro}
                  config={config}
                  company={currentApex}
                  theme={theme}
                />
              )}

              {currentPage === "hr" && (
                <HrView
                  decisions={apexDecisions}
                  setDecisions={setApexDecisions}
                  macro={activeMacro}
                  config={config}
                  company={currentApex}
                  theme={theme}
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
                  theme={theme}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className={`border-t mt-16 py-8 px-6 text-center text-xs transition-all duration-300 ${
        theme === "cyber" 
          ? "border-slate-800 bg-[#0c0f16] text-slate-500 font-mono" 
          : "border-[#2e2a22]/30 text-stone-500 font-hand"
      }`}>
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="uppercase tracking-widest font-bold">★ QUARTERLY TYCOON RESEARCH LEDGER GROUP ★</p>
          <p>{theme === "cyber" ? "© 2026 Enterprise Sim Labs. Synchronized securely via silicon cyber terminal." : "© 2026 Enterprise Sim Labs. Fully drafted and logged on authentic cream parchment paper."}</p>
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
