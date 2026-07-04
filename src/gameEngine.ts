/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Configuration Parameters for the Quarterly Tycoon Business Simulation Engine.
 * All weights, rates, and costs are centralized here to allow easy balancing and playtesting.
 */
export interface GameConfig {
  // Utility Weightings (must sum to 1.0)
  w1: number; // Price weight
  w2: number; // Marketing weight
  w3: number; // R&D quality weight
  w4: number; // Brand awareness weight

  // Marketing & R&D Efficiency Multipliers
  marketingEfficiency: number; // e.g., 0.005 (means $200 spent = 1 utility point)
  rdEfficiency: number;        // e.g., 0.005 (means $200 spent = 1 utility point)

  // Market & Demand Parameters
  baseDemand: number;          // Base market demand
  marketGrowthRate: number;    // Market growth per quarter (e.g., 0.02 = 2%)
  maxAcceptablePrice: number;  // General price ceiling helper (we have segment specific ones)
  economicIndex: number;       // Multiplier reflecting macroeconomic health (defaults to 1.0)
  
  // Operations & Production
  costPerCapacityUnit: number; // Price to build 1 unit of production capacity ($)
  variableCostPerUnit: number; // Cost to manufacture 1 unit ($) - standard helper
  fixedPlantCosts: number;     // Fixed overhead costs to run the factory ($)
  adminCosts: number;          // Administrative and overhead expenses ($)
  capacityDepreciationRate: number; // Depreciation rate of manufacturing plant per turn (e.g., 0.05 = 5%)
  inventoryHoldingCostRate: number; // Percentage fee charged on ending inventory value (e.g., 0.08 = 8%)
  inventoryHoldingCostPerUnit: number; // standard holding cost per unit ($)
  recruitingFee: number;               // standard recruiting fee per hired employee ($)

  // Finance & Valuation
  taxRate: number;                 // Corporate tax rate (e.g., 0.20 = 20%)
  basePERatio: number;             // Base Price-to-Earnings ratio for stock valuation
  yieldBonus: number;              // Stock price boost multiplier for dividends paid
  negativeEPSStockPenalty: number; // Stock price drop percentage if EPS is negative (e.g., 0.15 = 15%)
  initialSharesOutstanding: number;// Default shares outstanding for companies
  interestRate: number;            // Interest rate on short-term debt (e.g., 0.02 = 2% per quarter)
  
  // Initial Starting States
  initialCash: number;             // Starting cash for companies
  initialCapacity: number;         // Starting capacity for companies
  initialStockPrice: number;       // Starting stock price for companies

  // Advanced modules parameters
  costOfIndustryReport: number;    // Cost of industry competitive intelligence report (Module 10)
  baseESG: number;                 // Base ESG score (Module 11)
  penaltyWeight: number;           // ESG pollution penalty weight (Module 11)
  globalCarbonTaxRate: number;     // Carbon tax rate per emissions unit (Module 11)
  baseEmissions: number;           // Base emissions per unit produced (Module 11)
  shippingCostPerUnit: number;     // Logistic friction shipping cost per unit (Module 13)
  importTariffRate: number;        // Import tariff rate percentage (Module 13)
}

export const DEFAULT_CONFIG: GameConfig = {
  w1: 0.40,
  w2: 0.25,
  w3: 0.20,
  w4: 0.15,

  marketingEfficiency: 0.005, // $200 = 1 pt
  rdEfficiency: 0.005,        // $200 = 1 pt

  baseDemand: 16000,
  economicIndex: 1.0,
  marketGrowthRate: 0.02,     // 2% growth per round
  maxAcceptablePrice: 250,

  costPerCapacityUnit: 120,   // Building capacity costs $120/unit
  variableCostPerUnit: 35,    // Standard base variable cost helper
  fixedPlantCosts: 45000,     // Operating factory costs $45k/quarter
  adminCosts: 18000,          // Administrative overhead of $18k

  capacityDepreciationRate: 0.05, // 5% capacity lost to wear & tear each round
  inventoryHoldingCostRate: 0.08, // 8% fee on unsold product value
  inventoryHoldingCostPerUnit: 1.5, // $1.50 per unit standard
  recruitingFee: 3000,               // $3000 per hire

  taxRate: 0.20,              // 20% flat tax on earnings
  basePERatio: 14,            // Stock Price = EPS * 14 * growth factor
  yieldBonus: 0.25,           // Dividend yield stock boost
  negativeEPSStockPenalty: 0.15, // 15% stock penalty for losses
  initialSharesOutstanding: 100000,
  interestRate: 0.03,        // 3.0% quarterly interest on debt

  initialCash: 500000,        // Starts with $500k
  initialCapacity: 5000,      // Starts with 5k capacity units
  initialStockPrice: 25.0,    // Starts at $25.00

  // Advanced modules default constants
  costOfIndustryReport: 15000,
  baseESG: 50,
  penaltyWeight: 0.5,
  globalCarbonTaxRate: 1.5,
  baseEmissions: 1.0,
  shippingCostPerUnit: 3.0,
  importTariffRate: 0.10,
};

/**
 * Market event interface and types (Module 7)
 */
export interface MarketEvent {
  id: string;
  name: string;
  description: string;
  headline: string;
  demandModifier: number;
  costModifier: number;
  interestRateAdjustment: number;
  inflationAdjustment: number;
  isLaborStrike?: boolean;
}

export const MARKET_EVENTS: MarketEvent[] = [
  {
    id: "quiet",
    name: "Quiet Quarter",
    description: "Stable macroeconomic conditions. Consumer spending remains consistent.",
    headline: "FISCAL OUTLOOK STABLE: Standard Consumer Activity Predicted",
    demandModifier: 1.0,
    costModifier: 1.0,
    interestRateAdjustment: 0.0,
    inflationAdjustment: 0.0
  },
  {
    id: "supply_crisis",
    name: "Supply Chain Crisis",
    description: "Global maritime logistical gridlocks spike raw material costs by 30%.",
    headline: "SHIPPING CHOKEPOINTS CLOGGED: Component Costs Surge 30% Worldwide!",
    demandModifier: 0.95,
    costModifier: 1.30,
    interestRateAdjustment: 0.005,
    inflationAdjustment: 0.015
  },
  {
    id: "recession",
    name: "Economic Recession",
    description: "Consumer spending pulls back heavily. Industry demand drops 30%; central bank slashes interest rates.",
    headline: "RETAIL SALES PLUMMET: Global Markets Enter Downturn as Central Bank Slashes Rates",
    demandModifier: 0.70,
    costModifier: 0.90,
    interestRateAdjustment: -0.02,
    inflationAdjustment: -0.01
  },
  {
    id: "tech_leak",
    name: "Competitor Tech Leak",
    description: "A rival's internal architectural blueprints are leaked publicly. Quality standards rise universally (+5 R&D spec boost).",
    headline: "BLUEPRINTS EXPOSED: Unprecedented Source Code Leak Propels Sector Innovation standards",
    demandModifier: 1.10,
    costModifier: 1.0,
    interestRateAdjustment: 0.0,
    inflationAdjustment: 0.0
  },
  {
    id: "boom",
    name: "Industry Boom",
    description: "Category demand spikes by 25% due to technological tailwinds. Inflation creeps upward.",
    headline: "DEMAND BOOM: Sector Order Backlogs Reach Record Highs Amidst Technical Revolution",
    demandModifier: 1.25,
    costModifier: 1.05,
    interestRateAdjustment: 0.01,
    inflationAdjustment: 0.015
  },
  {
    id: "labor_strike",
    name: "Labor Strike Threat",
    description: "Union organizers call for a general strike. Employee productivity drops by 50% unless a $50k dispute settlement is paid.",
    headline: "UNION STANDOFF: Protests Outside Manufacturing Hubs; Strikers Threaten Production Grind",
    demandModifier: 0.90,
    costModifier: 1.0,
    interestRateAdjustment: 0.0,
    inflationAdjustment: 0.0,
    isLaborStrike: true
  },
  {
    id: "credit_crunch",
    name: "Credit Crunch",
    description: "Lending liquidity contracts. Interest rates spike by 2%, and demand shrinks by 10%.",
    headline: "LIQUIDITY FREEZE: Banks Tighten Corporate Lending Guidelines; Borrowing Rates Jump",
    demandModifier: 0.90,
    costModifier: 1.0,
    interestRateAdjustment: 0.02,
    inflationAdjustment: 0.0
  }
];

export class MacroEnvironment {
  public inflationRate: number = 0.005; // 0.5% base quarterly inflation
  public centralInterestRate: number = 0.03; // 3% base interest rate
  public cumulativeInflation: number = 1.0;
  public activeEvent: MarketEvent = MARKET_EVENTS[0];
  
  // Segment quality expectations drift parameters (Module 5)
  public expectedQualityLow: number = 15.0;  // Customer expectations for quality (low-end)
  public expectedQualityHigh: number = 30.0; // Customer expectations for quality (high-end)
  public driftRateLow: number = 0.02;        // 2% expectation drift per round
  public driftRateHigh: number = 0.04;       // 4% expectation drift per round

  // Advanced modules
  public exchangeRateModifier: number = 1.0;
  public rawMaterialSpotPrice: number = 15.00;

  // Weights / constants
  public demandDragWeight: number = 1.5;
  public corporateRiskPremium: number = 0.02; // 2% premium for corporate debt

  public updateRates(round: number) {
    // Fluctuations around base rates (random walk or economic cycles)
    const baseInf = 0.005 + Math.sin(round / 3) * 0.003;
    const randInf = (Math.random() - 0.5) * 0.004;
    this.inflationRate = Math.max(-0.01, Math.min(0.03, baseInf + randInf));

    const baseInt = 0.03 + Math.cos(round / 4) * 0.015;
    const randInt = (Math.random() - 0.5) * 0.01;
    this.centralInterestRate = Math.max(0.01, Math.min(0.08, baseInt + randInt));

    this.exchangeRateModifier = 0.95 + Math.random() * 0.10; // Fluctuation around 1.0

    const oldSpotPrice = this.rawMaterialSpotPrice || 15.00;
    const baseFluctuation = (Math.random() - 0.5) * 3.0; // +/- $1.50
    const eventImpact = (this.activeEvent ? (this.activeEvent.costModifier - 1.0) * 8.0 : 0.0);
    this.rawMaterialSpotPrice = Math.max(8.0, Math.min(35.0, oldSpotPrice + baseFluctuation + eventImpact));

    // Apply active event adjustments
    if (this.activeEvent) {
      this.inflationRate = Math.max(-0.02, Math.min(0.05, this.inflationRate + this.activeEvent.inflationAdjustment));
      this.centralInterestRate = Math.max(0.005, Math.min(0.12, this.centralInterestRate + this.activeEvent.interestRateAdjustment));
    }

    // Update Cumulative Inflation
    this.cumulativeInflation = this.cumulativeInflation * (1 + this.inflationRate);

    // Expected quality drift calculation (Module 5)
    this.expectedQualityLow = this.expectedQualityLow * (1 + this.driftRateLow);
    this.expectedQualityHigh = this.expectedQualityHigh * (1 + this.driftRateHigh);
  }
}

/**
 * Segment-specific decisions (Module 5)
 */
export interface ProductDecisions {
  price: number;              // Unit selling price ($)
  marketingSpend: number;     // Marketing budget ($)
  qualityRDSpend: number;     // Quality & R&D budget ($)
  productionVolume: number;   // Number of units to manufacture
}

export interface CMO_Decisions {
  lowPrice: number;
  lowMarketing: number;
  lowRD: number;
  highPrice: number;
  highMarketing: number;
  highRD: number;
  lowPriceB?: number;
  lowMarketingB?: number;
  highPriceB?: number;
  highMarketingB?: number;
}

export interface COO_Decisions {
  lowProduction: number;
  highProduction: number;
  capacityInvestment: number;
  salary: number;
  trainingSpend: number;
  targetEmployees: number;
  tqmSpend: number;
  settleStrike?: boolean;
}

export interface CFO_Decisions {
  debtAction: "Refinance_Short_Term" | "Issue_Long_Bond" | "Repay_Debt" | "No_Action";
  shareAction: "Buyback_Shares" | "Issue_Shares" | "No_Action";
  dividendsPaid: number;
}

export interface DiagnosticAlert {
  id: string;
  type: "error" | "warning" | "success" | "info";
  title: string;
  message: string;
}

export interface DiagnosticReport {
  alerts: DiagnosticAlert[];
  status: "Red" | "Yellow" | "Green";
}

/**
 * Player/Company decisions submitted each quarter.
 * Retains backward compatibility while introducing portfolio/segment modeling, HR, and TQM.
 */
export interface CompanyDecisions {
  // Segment specific parameters (Module 5)
  lowEnd: ProductDecisions;
  highEnd: ProductDecisions;

  // Legacy single inputs (used for backup or during migration)
  price?: number;
  marketingSpend?: number;
  qualityRDSpend?: number;
  productionVolume?: number;

  // Capital structure adjustments (Module 9)
  capacityInvestment: number; // Number of capacity units to purchase ($120 each)
  dividendsPaid: number;      // Cash returned to shareholders ($)
  debtAdjustment?: number;    // Manual issue (>0) or paydown (<0) debt ($)
  sharesAdjustment?: number;  // Issue (>0) or buyback (<0) shares in units

  // HR & Labor Inputs (Module 6)
  salary: number;            // Employee quarterly salary ($ per employee, e.g. 4000)
  trainingSpend: number;     // Training spend per employee ($)
  targetEmployees: number;   // Requested total headcount
  settleStrike?: boolean;    // Pay $50,000 one-time fee to bypass labor strike

  // TQM / Lean initiatives (Module 8)
  tqmSpend: number;          // Investment in Lean and Six Sigma ($)

  // Module 10: Fog of War
  marketResearchSpend?: number; // Budget allocated to purchase competitive industry report ($)

  // Module 11: ESG
  greenInitiativeSpend?: number; // Investment in green, environmental initiative ($)

  // Module 12: Hedging
  rawMaterialProcurement?: "spot" | "contract"; // Forward contract locked or Spot price market

  // Module 13: Multi-Region
  lowEndRegionBAllocation?: number;  // Low end allocation to Region B % (0 to 100)
  highEndRegionBAllocation?: number; // High end allocation to Region B % (0 to 100)
  capacityInvestmentRegionA?: number; // capacity units built in Region A
  capacityInvestmentRegionB?: number; // capacity units built in Region B
  
  lowEndPriceRegionA?: number;
  lowEndPriceRegionB?: number;
  lowEndMarketingRegionA?: number;
  lowEndMarketingRegionB?: number;

  highEndPriceRegionA?: number;
  highEndPriceRegionB?: number;
  highEndMarketingRegionA?: number;
  highEndMarketingRegionB?: number;

  // Module 15: Role-Based Inputs & Auto-Pilot Fallback Mechanics
  marketing_decisions?: CMO_Decisions;
  operations_decisions?: COO_Decisions;
  financial_decisions?: CFO_Decisions;

  auto_staff?: boolean;
  auto_procure?: boolean;
  auto_refinance?: boolean;

  debtAction?: "Refinance_Short_Term" | "Issue_Long_Bond" | "Repay_Debt" | "No_Action";
  shareAction?: "Buyback_Shares" | "Issue_Shares" | "No_Action";
  dividendAction?: "No_Dividend" | "Low_Dividend" | "High_Dividend";
}

/**
 * Full quarterly financial reports generated for each company.
 */
export interface FinancialReport {
  round: number;
  decisions: CompanyDecisions;

  // Segment-specific outcomes (Module 5)
  lowEnd: {
    utilityScore: number;
    marketShare: number;
    firmDemand: number;
    actualSales: number;
    beginningInventory: number;
    unitsProduced: number;
    endingInventory: number;
    price: number;
    revenue: number;
    cogs: number;
    grossProfit: number;
    marketingSpend: number;
    qualityRDSpend: number;
    inventoryHoldingCost: number;
    productQuality: number;
    expectedQuality: number;
    qualityScore: number;
    productAge: number;
    ageModifier: number;
    unitCostOfGoods: number;
  };
  highEnd: {
    utilityScore: number;
    marketShare: number;
    firmDemand: number;
    actualSales: number;
    beginningInventory: number;
    unitsProduced: number;
    endingInventory: number;
    price: number;
    revenue: number;
    cogs: number;
    grossProfit: number;
    marketingSpend: number;
    qualityRDSpend: number;
    inventoryHoldingCost: number;
    productQuality: number;
    expectedQuality: number;
    qualityScore: number;
    productAge: number;
    ageModifier: number;
    unitCostOfGoods: number;
  };

  // Corporate Aggregates
  utilityScore: number;       // Average or sum
  marketShare: number;        // Average
  firmDemand: number;         // Total demand allocated
  actualSales: number;        // Total units sold
  beginningInventory: number; // Total beginning units
  unitsProduced: number;      // Total units manufactured
  endingInventory: number;    // Total ending units in warehouse
  beginningCapacity: number;  // Factory plant before investment
  endingCapacity: number;     // Factory plant after turn resolution
  capacityUtilization: number;// Percentage of plant used

  // HR & Labor metrics (Module 6)
  employees: number;
  employeeMorale: number;
  employeeProductivity: number;
  standardWorkforceLimit: number;
  overtimeRatio: number;
  recruitingCosts: number;
  severanceCosts: number;
  turnoverRate: number;
  employeesLost: number;
  laborStrikeDisrupted: boolean;

  // TQM permanent cost savings (Module 8)
  tqmSavings: number;
  tqmSpend: number;

  // Financial Statements
  revenue: number;
  cogs: number;
  grossProfit: number;
  marketingSpend: number;
  qualityRDSpend: number;
  fixedPlantCosts: number;
  adminCosts: number;
  inventoryHoldingCost: number;
  hrCosts: number;           // Total salary + training + hiring/firing + settlements
  ebitda: number;
  depreciationExpense: number;
  ebit: number;
  interestExpense: number;
  interestIncome: number;
  taxableIncome: number;
  taxes: number;
  netIncome: number;

  // Balance Sheet
  cash: number;
  inventoryValue: number;
  propertyPlantEquipment: number; // Net PPE
  totalAssets: number;
  debt: number;
  retainedEarnings: number;
  totalEquity: number;

  // Cash Flow Statement
  changeInWorkingCapital: number;
  operatingCashFlow: number;
  investingCashFlow: number; // capacity investment
  financingCashFlow: number; // dividends, debt adjustment, share adjustment
  netCashFlow: number;

  // Valuation
  sharesOutstanding: number;
  eps: number;
  epsGrowth: number;
  stockPrice: number;
  roce: number;
  brandAwareness: number;
  emergencyLoanTaken: number; // Triggered if cash falls below 0 (Module 9)

  // Module 10: Fog of War
  marketResearchSpend: number;
  industryReportUnlocked: boolean;

  // Module 11: ESG
  greenInitiativeSpend: number;
  esgScore: number;
  emissionsPerUnit: number;
  carbonTaxPaid: number;

  // Module 12: Hedging
  rawMaterialSpotPrice: number;
  procurementType: "spot" | "contract";
  contractRemainingRounds: number;
  contractPrice: number;
  actualMaterialCost: number;

  // Module 13: Multi-Region
  exchangeRateModifier: number;
  shippingCostsPaid: number;
  tariffsPaid: number;
  exchangeRateGainLoss: number;
  repatriatedRevenueRegionB: number;
  revenueRegionA: number;
  revenueRegionB: number;
  lowEndSalesRegionA: number;
  lowEndSalesRegionB: number;
  highEndSalesRegionA: number;
  highEndSalesRegionB: number;
  lowEndDemandRegionA: number;
  lowEndDemandRegionB: number;
  highEndDemandRegionA: number;
  highEndDemandRegionB: number;
  capacityRegionA: number;
  capacityRegionB: number;
  diagnosticReport?: DiagnosticReport;
}

/**
 * Class representing an individual Company competing in the market.
 * Stores current state, historic performance, and generates quarterly reports.
 */
export class Company {
  public id: string;
  public name: string;
  public isAI: boolean;

  // Core Corporate State
  public cash: number;
  public capacity: number;
  public debt: number;
  public retainedEarnings: number;
  public brandAwareness: number; // general corporate reputation
  public stockPrice: number;
  public sharesOutstanding: number;

  // Module 5 Segment specific stats
  public productQualityLow: number;
  public productQualityHigh: number;
  public productAgeLow: number;
  public productAgeHigh: number;
  public inventoryLow: number;
  public inventoryHigh: number;
  public unitCostLow: number;
  public unitCostHigh: number;

  // Module 6 HR dynamic stats
  public employees: number;
  public employeeMorale: number;
  public employeeProductivity: number;

  // Module 8 TQM permanent metrics
  public tqmSavings: number; // 0.0 to 0.40 permanent cost savings multiplier

  // Module 11 ESG
  public esgScore: number = 50;
  public cumulativeGreenTechReductions: number = 0;

  // Module 12 Hedging
  public contractRemainingRounds: number = 0;
  public contractPrice: number = 0;
  public actualMaterialCost: number = 15.0;

  // Module 13 Multi-Region
  public capacityRegionA: number = 5000;
  public capacityRegionB: number = 0;
  public inventoryLowRegionA: number = 0;
  public inventoryLowRegionB: number = 0;
  public inventoryHighRegionA: number = 0;
  public inventoryHighRegionB: number = 0;

  // History & Metrics tracking
  public history: FinancialReport[] = [];
  public previousEPS: number = 0;
  public aiStrategy?: "conservative" | "aggressive" | "premium" | "balanced";

  constructor(id: string, name: string, isAI: boolean = false, config: GameConfig = DEFAULT_CONFIG) {
    this.id = id;
    this.name = name;
    this.isAI = isAI;

    this.cash = config.initialCash;
    this.capacity = config.initialCapacity;
    this.debt = 0;
    this.retainedEarnings = config.initialCash; // initial capital injection
    this.brandAwareness = 20.0;
    this.stockPrice = config.initialStockPrice;
    this.sharesOutstanding = config.initialSharesOutstanding;

    // Segment Specific Initialization
    this.productQualityLow = 15.0;
    this.productQualityHigh = 30.0;
    this.productAgeLow = 0;
    this.productAgeHigh = 0;
    this.inventoryLow = 0;
    this.inventoryHigh = 0;
    this.unitCostLow = 20.0; // base variable cost low-end
    this.unitCostHigh = 60.0; // base variable cost high-end

    // HR metrics initialization
    this.employees = 50; // default headcount to run 5,000 units capacity at start
    this.employeeMorale = 1.0; // 100% morale
    this.employeeProductivity = 1.0; // 100% starting productivity

    // TQM starting savings
    this.tqmSavings = 0.0;

    // Advanced module starting state
    this.capacityRegionA = config.initialCapacity;
    this.capacityRegionB = 0;
    this.inventoryLowRegionA = 0;
    this.inventoryLowRegionB = 0;
    this.inventoryHighRegionA = 0;
    this.inventoryHighRegionB = 0;
    this.contractRemainingRounds = 0;
    this.contractPrice = 0;
    this.actualMaterialCost = 15.0;
    this.cumulativeGreenTechReductions = 0;
    this.esgScore = config.baseESG;
  }

  /**
   * Calculate segment-specific utility scores (Module 5)
   */
  public calculateSegmentUtility(
    decisions: ProductDecisions,
    expectedQuality: number,
    actualQuality: number,
    productAge: number,
    priceCeiling: number,
    config: GameConfig
  ): { utility: number; qualityScore: number; ageModifier: number } {
    
    // 1. Price Factor: Customer utility drops if price exceeds ceiling
    const priceDiff = Math.max(0, priceCeiling - decisions.price);

    // 2. Marketing component
    const marketingScore = decisions.marketingSpend * config.marketingEfficiency;

    // 3. R&D component
    const rdScore = decisions.qualityRDSpend * config.rdEfficiency;

    // 4. Base Utility (Capsim base utility elements)
    const baseUtility = 
      (config.w1 * priceDiff) +
      (config.w2 * marketingScore) +
      (config.w3 * rdScore) +
      (config.w4 * this.brandAwareness);

    // 5. Expected Quality Score (Module 5)
    // Deviation from expected customer expectations reduces customer utility
    const qualityScore = Math.max(0, 1.0 - Math.abs(actualQuality - expectedQuality) / expectedQuality);

    // 6. Age Utility Penalty (Module 5)
    const ageModifier = Math.max(0, 1.0 - (productAge * 0.15));

    // Combine utility
    const finalUtility = Math.max(0, baseUtility * qualityScore * ageModifier);

    return {
      utility: finalUtility,
      qualityScore,
      ageModifier
    };
  }

  public updateBrandAwareness(totalMarketingSpend: number, config: GameConfig) {
    const marketingScore = totalMarketingSpend * config.marketingEfficiency;
    this.brandAwareness = (this.brandAwareness * 0.70) + (marketingScore * 0.30);
    this.brandAwareness = Math.min(100, Math.max(0, this.brandAwareness));
  }
}

/**
 * Class representing the Market in which companies compete.
 * Manages macroeconomics, growth rates, and allocates firm demand.
 */
export class Market {
  public baseDemand: number;
  public baseDemandRegionA: number;
  public baseDemandRegionB: number;
  public growthRate: number;
  public economicIndex: number;
  public industryMarketingModifier: number = 1.0;

  constructor(config: GameConfig = DEFAULT_CONFIG) {
    this.baseDemand = config.baseDemand;
    this.baseDemandRegionA = config.baseDemand * 0.70;
    this.baseDemandRegionB = config.baseDemand * 0.40;
    this.growthRate = config.marketGrowthRate;
    this.economicIndex = config.economicIndex;
  }

  public advanceQuarter(companies: Company[], config: GameConfig, round: number) {
    // Market growth: Base demand compound interest
    this.baseDemand = this.baseDemand * (1 + this.growthRate);
    this.baseDemandRegionA = this.baseDemandRegionA * (1 + this.growthRate);
    this.baseDemandRegionB = this.baseDemandRegionB * (1 + this.growthRate * 2.5); // Higher growth rate in Region B

    // Dynamic Economic Index: Cycles with small random adjustments
    const cycle = Math.sin(round / 2) * 0.08; // -8% to +8%
    const randomShock = (Math.random() - 0.5) * 0.04; // +/-2%
    this.economicIndex = 1.0 + cycle + randomShock;

    // Industry marketing categories expansion effect
    const totalMarketing = companies.reduce((sum, c) => {
      const lastReport = c.history[c.history.length - 1];
      if (lastReport) {
        return sum + lastReport.lowEnd.marketingSpend + lastReport.highEnd.marketingSpend;
      }
      return sum + 15000; // baseline
    }, 0);

    const avgMarketing = totalMarketing / Math.max(1, companies.length);
    // Average spend of $15,000 gives standard 1.0 modifier
    this.industryMarketingModifier = Math.min(1.15, Math.max(0.85, 1.0 + (avgMarketing - 15000) / 100000));
  }

  public calculateTotalDemand(centralInterestRate: number = 0.03, eventDemandModifier: number = 1.0, demandDragWeight: number = 1.5): number {
    const rawDemand = this.baseDemand * this.economicIndex * this.industryMarketingModifier;
    const drag = Math.max(0, 1 - (centralInterestRate * demandDragWeight));
    return rawDemand * drag * eventDemandModifier;
  }

  public calculateTotalDemandRegionA(centralInterestRate: number = 0.03, eventDemandModifier: number = 1.0, demandDragWeight: number = 1.5): number {
    const rawDemand = this.baseDemandRegionA * this.economicIndex * this.industryMarketingModifier;
    const drag = Math.max(0, 1 - (centralInterestRate * demandDragWeight));
    return rawDemand * drag * eventDemandModifier;
  }

  public calculateTotalDemandRegionB(centralInterestRate: number = 0.03, eventDemandModifier: number = 1.0, demandDragWeight: number = 1.5, exchangeRateModifier: number = 1.0): number {
    const rawDemand = this.baseDemandRegionB * this.economicIndex * this.industryMarketingModifier;
    const drag = Math.max(0, 1 - (centralInterestRate * demandDragWeight));
    return rawDemand * drag * eventDemandModifier * exchangeRateModifier;
  }
}

/**
 * Main game execution coordinator. Resolves quarterly turns, 
 * calculates dependencies, and keeps track of game history.
 */
export class GameEngine {
  public companies: Company[] = [];
  public market: Market;
  public config: GameConfig;
  public macro: MacroEnvironment;
  public currentRound: number = 1;

  constructor(companyNames: { name: string, isAI: boolean }[], config: GameConfig = DEFAULT_CONFIG) {
    this.config = { ...config };
    this.market = new Market(this.config);
    this.macro = new MacroEnvironment();
    this.currentRound = 1;

    companyNames.forEach((info, idx) => {
      const companyId = `comp_${idx + 1}`;
      const comp = new Company(companyId, info.name, info.isAI, this.config);
      if (info.isAI) {
        if (idx === 1) comp.aiStrategy = "conservative";
        else if (idx === 2) comp.aiStrategy = "aggressive";
        else if (idx === 3) comp.aiStrategy = "premium";
        else comp.aiStrategy = "balanced";
      }
      this.companies.push(comp);
    });
  }

  /**
   * Safe utility helper to convert any legacy single decisions format into a multi-segment shape.
   */
  private adaptDecisions(decisions: CompanyDecisions): CompanyDecisions {
    // Map role-based subkeys if they exist
    const marketing = decisions.marketing_decisions;
    const operations = decisions.operations_decisions;
    const financials = decisions.financial_decisions;

    // Build base Low End product decisions
    const defaultLow: ProductDecisions = {
      price: decisions.price !== undefined ? decisions.price : 110,
      marketingSpend: decisions.marketingSpend !== undefined ? Math.round(decisions.marketingSpend * 0.6) : 9000,
      qualityRDSpend: decisions.qualityRDSpend !== undefined ? Math.round(decisions.qualityRDSpend * 0.6) : 6000,
      productionVolume: decisions.productionVolume !== undefined ? Math.round(decisions.productionVolume * 0.6) : 2500,
    };

    // Override with nested marketing lowPrice/lowMarketing/lowRD if present
    if (marketing) {
      if (marketing.lowPrice !== undefined) defaultLow.price = marketing.lowPrice;
      if (marketing.lowMarketing !== undefined) defaultLow.marketingSpend = marketing.lowMarketing;
      if (marketing.lowRD !== undefined) defaultLow.qualityRDSpend = marketing.lowRD;
    }
    if (operations && operations.lowProduction !== undefined) {
      defaultLow.productionVolume = operations.lowProduction;
    }

    // Build base High End product decisions
    const defaultHigh: ProductDecisions = {
      price: decisions.price !== undefined ? Math.round(decisions.price * 1.6) : 190,
      marketingSpend: decisions.marketingSpend !== undefined ? Math.round(decisions.marketingSpend * 0.4) : 6000,
      qualityRDSpend: decisions.qualityRDSpend !== undefined ? Math.round(decisions.qualityRDSpend * 0.4) : 4000,
      productionVolume: decisions.productionVolume !== undefined ? Math.round(decisions.productionVolume * 0.4) : 1500,
    };

    // Override with nested marketing highPrice/highMarketing/highRD if present
    if (marketing) {
      if (marketing.highPrice !== undefined) defaultHigh.price = marketing.highPrice;
      if (marketing.highMarketing !== undefined) defaultHigh.marketingSpend = marketing.highMarketing;
      if (marketing.highRD !== undefined) defaultHigh.qualityRDSpend = marketing.highRD;
    }
    if (operations && operations.highProduction !== undefined) {
      defaultHigh.productionVolume = operations.highProduction;
    }

    const finalLow = decisions.lowEnd ? { ...decisions.lowEnd } : defaultLow;
    const finalHigh = decisions.highEnd ? { ...decisions.highEnd } : defaultHigh;

    // Apply nested marketing overrides onto custom objects if they exist
    if (decisions.lowEnd && marketing) {
      if (marketing.lowPrice !== undefined) finalLow.price = marketing.lowPrice;
      if (marketing.lowMarketing !== undefined) finalLow.marketingSpend = marketing.lowMarketing;
      if (marketing.lowRD !== undefined) finalLow.qualityRDSpend = marketing.lowRD;
    }
    if (decisions.lowEnd && operations && operations.lowProduction !== undefined) {
      finalLow.productionVolume = operations.lowProduction;
    }

    if (decisions.highEnd && marketing) {
      if (marketing.highPrice !== undefined) finalHigh.price = marketing.highPrice;
      if (marketing.highMarketing !== undefined) finalHigh.marketingSpend = marketing.highMarketing;
      if (marketing.highRD !== undefined) finalHigh.qualityRDSpend = marketing.highRD;
    }
    if (decisions.highEnd && operations && operations.highProduction !== undefined) {
      finalHigh.productionVolume = operations.highProduction;
    }

    const capacityInvestment = decisions.capacityInvestment !== undefined ? decisions.capacityInvestment : (operations?.capacityInvestment ?? 0);
    const salary = decisions.salary !== undefined ? decisions.salary : (operations?.salary ?? 4000);
    const trainingSpend = decisions.trainingSpend !== undefined ? decisions.trainingSpend : (operations?.trainingSpend ?? 200);
    const targetEmployees = decisions.targetEmployees !== undefined ? decisions.targetEmployees : (operations?.targetEmployees ?? 50);
    const tqmSpend = decisions.tqmSpend !== undefined ? decisions.tqmSpend : (operations?.tqmSpend ?? 0);
    const settleStrike = decisions.settleStrike !== undefined ? decisions.settleStrike : (operations?.settleStrike ?? false);

    const dividendsPaid = decisions.dividendsPaid !== undefined ? decisions.dividendsPaid : (financials?.dividendsPaid ?? 0);

    return {
      lowEnd: finalLow,
      highEnd: finalHigh,
      capacityInvestment,
      dividendsPaid,
      debtAdjustment: decisions.debtAdjustment || 0,
      sharesAdjustment: decisions.sharesAdjustment || 0,
      salary,
      trainingSpend,
      targetEmployees,
      tqmSpend,
      settleStrike,

      // Auto-Pilot & Scenario support
      auto_staff: decisions.auto_staff,
      auto_procure: decisions.auto_procure,
      auto_refinance: decisions.auto_refinance,
      debtAction: decisions.debtAction || financials?.debtAction || "No_Action",
      shareAction: decisions.shareAction || financials?.shareAction || "No_Action",
      dividendAction: decisions.dividendAction || "No_Dividend",

      // Advanced modules defaults
      marketResearchSpend: decisions.marketResearchSpend !== undefined ? decisions.marketResearchSpend : 0,
      greenInitiativeSpend: decisions.greenInitiativeSpend !== undefined ? decisions.greenInitiativeSpend : 0,
      rawMaterialProcurement: decisions.rawMaterialProcurement || "spot",
      
      lowEndRegionBAllocation: decisions.lowEndRegionBAllocation !== undefined ? decisions.lowEndRegionBAllocation : 0,
      highEndRegionBAllocation: decisions.highEndRegionBAllocation !== undefined ? decisions.highEndRegionBAllocation : 0,
      
      capacityInvestmentRegionA: decisions.capacityInvestmentRegionA !== undefined ? decisions.capacityInvestmentRegionA : (capacityInvestment),
      capacityInvestmentRegionB: decisions.capacityInvestmentRegionB !== undefined ? decisions.capacityInvestmentRegionB : 0,

      lowEndPriceRegionA: decisions.lowEndPriceRegionA !== undefined ? decisions.lowEndPriceRegionA : (marketing?.lowPriceB ?? finalLow.price),
      lowEndPriceRegionB: decisions.lowEndPriceRegionB !== undefined ? decisions.lowEndPriceRegionB : Math.round(finalLow.price * 1.05),
      lowEndMarketingRegionA: decisions.lowEndMarketingRegionA !== undefined ? decisions.lowEndMarketingRegionA : (marketing?.lowMarketingB ?? finalLow.marketingSpend),
      lowEndMarketingRegionB: decisions.lowEndMarketingRegionB !== undefined ? decisions.lowEndMarketingRegionB : 0,

      highEndPriceRegionA: decisions.highEndPriceRegionA !== undefined ? decisions.highEndPriceRegionA : (marketing?.highPriceB ?? finalHigh.price),
      highEndPriceRegionB: decisions.highEndPriceRegionB !== undefined ? decisions.highEndPriceRegionB : Math.round(finalHigh.price * 1.05),
      highEndMarketingRegionA: decisions.highEndMarketingRegionA !== undefined ? decisions.highEndMarketingRegionA : (marketing?.highMarketingB ?? finalHigh.marketingSpend),
      highEndMarketingRegionB: decisions.highEndMarketingRegionB !== undefined ? decisions.highEndMarketingRegionB : 0
    };
  }

  /**
   * Processes a complete game turn (financial quarter) based on decisions from all competitors.
   * Resolves multi-segment demand, HR, operations constraints, TQM, cash flow, and stock price.
   */
  public process_turn(decisionsMap: Record<string, CompanyDecisions>): Record<string, FinancialReport> {
    const roundReports: Record<string, FinancialReport> = {};

    // --- MODULE 14: PROGRESSIVE DISCLOSURE & ENGINE LEVELING STATIC OVERRIDES ---
    const round = this.currentRound;
    if (round === 1) {
      this.macro.inflationRate = 0;
      this.macro.centralInterestRate = 0.03;
      this.macro.cumulativeInflation = 1.0;
      this.macro.rawMaterialSpotPrice = 15.0;
      this.macro.activeEvent = {
        id: "baseline",
        name: "Steady State",
        headline: "Steady State Markets",
        description: "Macroeconomic environment continues inside baseline parameters.",
        demandModifier: 1.0,
        costModifier: 1.0,
        interestRateAdjustment: 0,
        inflationAdjustment: 0,
        isLaborStrike: false
      };
    }

    // --- MACROECONOMIC & EVENT CONSTANTS ---
    const cumulativeInflation = this.macro.cumulativeInflation;
    const centralInterestRate = this.macro.centralInterestRate;
    const corporateRiskPremium = this.macro.corporateRiskPremium;
    const activeEvent = this.macro.activeEvent;
    const exchangeRateModifier = this.macro.exchangeRateModifier;
    const rawMaterialSpotPrice = this.macro.rawMaterialSpotPrice;

    // --- DRIFT ZONE OBJECTS ---
    const currentExpectedQualityLow = this.macro.expectedQualityLow;
    const currentExpectedQualityHigh = this.macro.expectedQualityHigh;

    // --- MODULE 13 & 1: CATEGORY DEMAND BY REGION ---
    const totalDemandRegionA = this.market.calculateTotalDemandRegionA(centralInterestRate, activeEvent.demandModifier, this.macro.demandDragWeight);
    const totalDemandRegionB = this.market.calculateTotalDemandRegionB(centralInterestRate, activeEvent.demandModifier, this.macro.demandDragWeight, exchangeRateModifier);

    const segmentDemandLowRegionA = totalDemandRegionA * 0.65;
    const segmentDemandHighRegionA = totalDemandRegionA * 0.35;
    const segmentDemandLowRegionB = totalDemandRegionB * 0.65;
    const segmentDemandHighRegionB = totalDemandRegionB * 0.35;

    // Price ceilings by region
    const priceCeilingLowRegionA = 135 * cumulativeInflation;
    const priceCeilingLowRegionB = 110 * cumulativeInflation;
    const priceCeilingHighRegionA = 320 * cumulativeInflation;
    const priceCeilingHighRegionB = 260 * cumulativeInflation;

    // --- PRE-COMPUTE RECRUITING & MORALE STATS BEFORE RUNNING SALES ---
    const adaptedDecisionsMap: Record<string, CompanyDecisions> = {};
    
    // Regional utility dictionaries
    const lowEndUtilitiesRegionA: Record<string, number> = {};
    const lowEndUtilitiesRegionB: Record<string, number> = {};
    const highEndUtilitiesRegionA: Record<string, number> = {};
    const highEndUtilitiesRegionB: Record<string, number> = {};

    let totalUtilityLowRegionA = 0;
    let totalUtilityLowRegionB = 0;
    let totalUtilityHighRegionA = 0;
    let totalUtilityHighRegionB = 0;

    // We'll also pre-calculate actual production and materials/hedging costs here
    const actualUnitsProducedLowMap: Record<string, number> = {};
    const actualUnitsProducedHighMap: Record<string, number> = {};
    const standardWorkforceCapacityMap: Record<string, number> = {};
    const overtimeRatioMap: Record<string, number> = {};
    const strikeDisruptionActiveMap: Record<string, boolean> = {};
    const recruitingCostsMap: Record<string, number> = {};
    const severanceCostsMap: Record<string, number> = {};
    const turnoverRateMap: Record<string, number> = {};
    const employeesLostMap: Record<string, number> = {};

    // First loop: HR, production bottlenecks, hedging, TQM, and ESG calculation
    this.companies.forEach(company => {
      let originalDecisions = decisionsMap[company.id] || this.generateAIDecisions(company);

      // --- MODULE 15: AUTO-PILOT FALLBACK OVERRIDES ---
      if (originalDecisions.auto_staff) {
        const prodLow = originalDecisions.lowEnd?.productionVolume ?? Math.round(company.capacity * 0.50);
        const prodHigh = originalDecisions.highEnd?.productionVolume ?? Math.round(company.capacity * 0.35);
        const totalAttemptedProd = prodLow + prodHigh;
        const standardCapacityPerEmployee = company.employeeProductivity * 80;
        const autoEmployees = Math.max(1, Math.ceil(totalAttemptedProd / Math.max(1, standardCapacityPerEmployee)));
        originalDecisions = {
          ...originalDecisions,
          targetEmployees: autoEmployees
        };
      }

      if (originalDecisions.auto_refinance) {
        let autoDebtAct: "Refinance_Short_Term" | "Issue_Long_Bond" | "Repay_Debt" | "No_Action" = "No_Action";
        if (company.cash < 30000) {
          autoDebtAct = "Refinance_Short_Term";
        } else if (company.cash > 120000 && company.debt > 0) {
          autoDebtAct = "Repay_Debt";
        }
        originalDecisions = {
          ...originalDecisions,
          debtAction: autoDebtAct
        };
      }

      const decisions = this.adaptDecisions(originalDecisions);

      // Map scenario CFO decisions to numeric values
      const dAct = decisions.debtAction || "No_Action";
      if (dAct === "Refinance_Short_Term") {
        decisions.debtAdjustment = 50000;
      } else if (dAct === "Issue_Long_Bond") {
        decisions.debtAdjustment = 150000;
      } else if (dAct === "Repay_Debt") {
        decisions.debtAdjustment = -80000;
      } else {
        decisions.debtAdjustment = 0;
      }

      const sAct = decisions.shareAction || "No_Action";
      if (sAct === "Buyback_Shares") {
        decisions.sharesAdjustment = -5000;
      } else if (sAct === "Issue_Shares") {
        decisions.sharesAdjustment = 5000;
      } else {
        decisions.sharesAdjustment = 0;
      }

      const divAction = decisions.dividendAction || "No_Dividend";
      if (divAction === "Low_Dividend") {
        decisions.dividendsPaid = 10000;
      } else if (divAction === "High_Dividend") {
        decisions.dividendsPaid = 40000;
      } else {
        decisions.dividendsPaid = 0;
      }

      // --- MODULE 14: PROGRESSIVE DISCLOSURE & ENGINE LEVELING OVERRIDES ---
      const roundNum = this.currentRound;
      if (roundNum === 1) {
        decisions.salary = 4000;
        decisions.trainingSpend = 0;
        decisions.targetEmployees = 50;
        decisions.tqmSpend = 0;
        decisions.greenInitiativeSpend = 0;
        decisions.rawMaterialProcurement = "spot";
        decisions.lowEndRegionBAllocation = 0;
        decisions.highEndRegionBAllocation = 0;
        decisions.capacityInvestmentRegionB = 0;
        decisions.capacityInvestmentRegionA = decisions.capacityInvestment;
        decisions.debtAdjustment = 0;
        decisions.sharesAdjustment = 0;
        decisions.dividendsPaid = 0;
        decisions.debtAction = "No_Action";
        decisions.shareAction = "No_Action";
        decisions.dividendAction = "No_Dividend";

        company.employees = 50;
        company.employeeMorale = 1.0;
        company.employeeProductivity = 1.0;
        company.tqmSavings = 0;
        company.esgScore = 50;
        company.cumulativeGreenTechReductions = 0;
      } else if (roundNum === 2) {
        decisions.salary = 4000;
        decisions.trainingSpend = 0;
        decisions.targetEmployees = 50;
        decisions.tqmSpend = 0;
        decisions.greenInitiativeSpend = 0;
        decisions.rawMaterialProcurement = "spot";
        decisions.lowEndRegionBAllocation = 0;
        decisions.highEndRegionBAllocation = 0;
        decisions.capacityInvestmentRegionB = 0;

        company.employees = 50;
        company.employeeMorale = 1.0;
        company.employeeProductivity = 1.0;
        company.tqmSavings = 0;
        company.esgScore = 50;
        company.cumulativeGreenTechReductions = 0;
      } else if (roundNum === 3) {
        decisions.greenInitiativeSpend = 0;
        decisions.rawMaterialProcurement = "spot";
        decisions.lowEndRegionBAllocation = 0;
        decisions.highEndRegionBAllocation = 0;
        decisions.capacityInvestmentRegionB = 0;

        company.esgScore = 50;
        company.cumulativeGreenTechReductions = 0;
      }

      adaptedDecisionsMap[company.id] = decisions;

      // Update TQM Savings multiplier first
      company.tqmSavings = Math.min(0.40, company.tqmSavings + (decisions.tqmSpend * 0.00002));

      // Resolve HR headcounts (Module 6)
      const currentHeadcount = company.employees;
      const targetHeadcount = Math.max(1, decisions.targetEmployees);
      let recruitingCosts = 0;
      let severanceCosts = 0;

      if (targetHeadcount > currentHeadcount) {
        recruitingCosts = (targetHeadcount - currentHeadcount) * this.config.recruitingFee;
      } else if (targetHeadcount < currentHeadcount) {
        severanceCosts = (currentHeadcount - targetHeadcount) * 2000;
      }

      // Turnover replacements from last round
      const lastReport = company.history[company.history.length - 1];
      let lastEmployeesLost = 0;
      if (lastReport) {
        lastEmployeesLost = lastReport.employeesLost || 0;
        recruitingCosts += lastEmployeesLost * this.config.recruitingFee;
      }

      recruitingCostsMap[company.id] = recruitingCosts;
      severanceCostsMap[company.id] = severanceCosts;

      // Standard workforce capacity
      const standardWorkforceCapacity = targetHeadcount * company.employeeProductivity * 80;
      standardWorkforceCapacityMap[company.id] = standardWorkforceCapacity;

      const totalAttemptedProduction = decisions.lowEnd.productionVolume + decisions.highEnd.productionVolume;

      // Overtime Ratio
      const overtimeRatio = standardWorkforceCapacity > 0
        ? Math.max(0, Math.min(0.25, (totalAttemptedProduction - standardWorkforceCapacity) / standardWorkforceCapacity))
        : 0;
      overtimeRatioMap[company.id] = overtimeRatio;

      // Morale Calculation
      const marketSalary = 4000;
      const salaryRatio = (decisions.salary - marketSalary) / marketSalary;
      const trainingSpendPerEmployee = decisions.trainingSpend;

      let calculatedMorale = 0.70 + (salaryRatio * 0.4) + (trainingSpendPerEmployee * 0.0005) - (overtimeRatio * 0.5);

      if (activeEvent.id === "tech_leak") {
        company.productQualityLow = Math.min(100, company.productQualityLow + 5);
        company.productQualityHigh = Math.min(100, company.productQualityHigh + 5);
      }

      let strikeDisruptionActive = false;
      if (activeEvent.isLaborStrike) {
        if (decisions.settleStrike) {
          strikeDisruptionActive = false;
        } else {
          strikeDisruptionActive = true;
          calculatedMorale -= 0.30;
        }
      }
      strikeDisruptionActiveMap[company.id] = strikeDisruptionActive;

      company.employeeMorale = Math.max(0.1, Math.min(1.5, calculatedMorale));

      // Employee productivity
      let productivityMultiplier = strikeDisruptionActive ? 0.50 : 1.0;
      const nextProductivity = company.employeeProductivity * (1 + (trainingSpendPerEmployee * 0.00005)) * (company.employeeMorale / 1.0) * productivityMultiplier;
      company.employeeProductivity = Math.max(0.4, Math.min(2.0, nextProductivity));

      // Capacity limits
      const maxWorkforceLimit = Math.round(targetHeadcount * company.employeeProductivity * 100);
      const plantCapacityLimit = company.capacity;
      const finalMaxManufactureLimit = Math.min(plantCapacityLimit, maxWorkforceLimit);

      let actualUnitsProducedLow = decisions.lowEnd.productionVolume;
      let actualUnitsProducedHigh = decisions.highEnd.productionVolume;
      const totalUnitsProduced = actualUnitsProducedLow + actualUnitsProducedHigh;

      if (totalUnitsProduced > finalMaxManufactureLimit) {
        const cappingRatio = finalMaxManufactureLimit / totalUnitsProduced;
        actualUnitsProducedLow = Math.round(actualUnitsProducedLow * cappingRatio);
        actualUnitsProducedHigh = Math.round(actualUnitsProducedHigh * cappingRatio);
      }

      actualUnitsProducedLowMap[company.id] = actualUnitsProducedLow;
      actualUnitsProducedHighMap[company.id] = actualUnitsProducedHigh;

      // Update segment Ages and product specs
      if (decisions.lowEnd.qualityRDSpend > 0) {
        company.productAgeLow = 0;
      } else {
        company.productAgeLow += 1;
      }

      if (decisions.highEnd.qualityRDSpend > 0) {
        company.productAgeHigh = 0;
      } else {
        company.productAgeHigh += 1;
      }

      // Update actual product qualities
      const rdScoreLow = decisions.lowEnd.qualityRDSpend * this.config.rdEfficiency;
      company.productQualityLow = (company.productQualityLow * 0.60) + (rdScoreLow * 0.40);
      company.productQualityLow = Math.min(100, Math.max(0, company.productQualityLow));

      const rdScoreHigh = decisions.highEnd.qualityRDSpend * this.config.rdEfficiency;
      company.productQualityHigh = (company.productQualityHigh * 0.60) + (rdScoreHigh * 0.40);
      company.productQualityHigh = Math.min(100, Math.max(0, company.productQualityHigh));

      // --- MODULE 12: Hedging & Spot pricing logic ---
      const hasActiveContract = company.contractRemainingRounds > 0;
      if (decisions.rawMaterialProcurement === "contract") {
        if (hasActiveContract) {
          company.contractRemainingRounds -= 1;
        } else {
          // Sign new contract
          company.contractPrice = rawMaterialSpotPrice * 1.10; // 10% premium
          company.contractRemainingRounds = 2; // this turn + 2 future turns (3 rounds total)
        }
      } else {
        // "spot" chosen
        if (hasActiveContract) {
          company.contractRemainingRounds -= 1;
        }
      }

      company.actualMaterialCost = (company.contractRemainingRounds > 0 || decisions.rawMaterialProcurement === "contract") ? company.contractPrice : rawMaterialSpotPrice;

      // --- MODULE 11: ESG Calculation ---
      const greenSpend = decisions.greenInitiativeSpend || 0;
      company.cumulativeGreenTechReductions = Math.min(0.90, company.cumulativeGreenTechReductions + (greenSpend * 0.00001));

      const emissionsPerUnit = this.config.baseEmissions * (1 - company.cumulativeGreenTechReductions);
      const totalUnits = actualUnitsProducedLow + actualUnitsProducedHigh;
      const totalPollution = totalUnits * emissionsPerUnit;

      // ESG Score = Base_ESG + (Green_Initiative_Spend * 0.05 / 1000) - (Total_Pollution_Emitted * Penalty_Weight / 1000)
      const computedESG = this.config.baseESG + ((greenSpend / 1000) * 0.05) - ((totalPollution / 1000) * this.config.penaltyWeight);
      company.esgScore = Math.max(0, Math.min(100, computedESG));

      // --- MODULE 13 & 1: Calculate regional Customer Utilities ---
      const esgMultiplier = 1 + (company.esgScore / 100);

      // Low-end Region A
      const lowResultA = company.calculateSegmentUtility(
        { ...decisions.lowEnd, price: decisions.lowEndPriceRegionA || decisions.lowEnd.price, marketingSpend: decisions.lowEndMarketingRegionA !== undefined ? decisions.lowEndMarketingRegionA : decisions.lowEnd.marketingSpend },
        currentExpectedQualityLow,
        company.productQualityLow,
        company.productAgeLow,
        priceCeilingLowRegionA,
        this.config
      );
      const finalUtilLowA = lowResultA.utility * esgMultiplier;
      lowEndUtilitiesRegionA[company.id] = finalUtilLowA;
      totalUtilityLowRegionA += finalUtilLowA;

      // Low-end Region B
      const lowResultB = company.calculateSegmentUtility(
        { ...decisions.lowEnd, price: decisions.lowEndPriceRegionB || Math.round(decisions.lowEnd.price * 0.85), marketingSpend: decisions.lowEndMarketingRegionB !== undefined ? decisions.lowEndMarketingRegionB : 0 },
        currentExpectedQualityLow,
        company.productQualityLow,
        company.productAgeLow,
        priceCeilingLowRegionB,
        this.config
      );
      const finalUtilLowB = lowResultB.utility * esgMultiplier;
      lowEndUtilitiesRegionB[company.id] = finalUtilLowB;
      totalUtilityLowRegionB += finalUtilLowB;

      // High-end Region A
      const highResultA = company.calculateSegmentUtility(
        { ...decisions.highEnd, price: decisions.highEndPriceRegionA || decisions.highEnd.price, marketingSpend: decisions.highEndMarketingRegionA !== undefined ? decisions.highEndMarketingRegionA : decisions.highEnd.marketingSpend },
        currentExpectedQualityHigh,
        company.productQualityHigh,
        company.productAgeHigh,
        priceCeilingHighRegionA,
        this.config
      );
      const finalUtilHighA = highResultA.utility * esgMultiplier;
      highEndUtilitiesRegionA[company.id] = finalUtilHighA;
      totalUtilityHighRegionA += finalUtilHighA;

      // High-end Region B
      const highResultB = company.calculateSegmentUtility(
        { ...decisions.highEnd, price: decisions.highEndPriceRegionB || Math.round(decisions.highEnd.price * 0.85), marketingSpend: decisions.highEndMarketingRegionB !== undefined ? decisions.highEndMarketingRegionB : 0 },
        currentExpectedQualityHigh,
        company.productQualityHigh,
        company.productAgeHigh,
        priceCeilingHighRegionB,
        this.config
      );
      const finalUtilHighB = highResultB.utility * esgMultiplier;
      highEndUtilitiesRegionB[company.id] = finalUtilHighB;
      totalUtilityHighRegionB += finalUtilHighB;

      // Update General Brand Awareness (aggregate of all marketing)
      const totalMarketing = (decisions.lowEndMarketingRegionA || 0) + (decisions.lowEndMarketingRegionB || 0) + (decisions.highEndMarketingRegionA || 0) + (decisions.highEndMarketingRegionB || 0);
      company.updateBrandAwareness(totalMarketing, this.config);

      // Turnover statistics for next turn
      const moraleDelta = Math.max(0, 0.70 - company.employeeMorale);
      const turnoverRate = 0.05 + (moraleDelta * 0.20);
      const employeesLost = Math.round(company.employees * turnoverRate);
      
      turnoverRateMap[company.id] = turnoverRate;
      employeesLostMap[company.id] = employeesLost;
    });

    const safeUtilityLowA = totalUtilityLowRegionA > 0 ? totalUtilityLowRegionA : 1;
    const safeUtilityLowB = totalUtilityLowRegionB > 0 ? totalUtilityLowRegionB : 1;
    const safeUtilityHighA = totalUtilityHighRegionA > 0 ? totalUtilityHighRegionA : 1;
    const safeUtilityHighB = totalUtilityHighRegionB > 0 ? totalUtilityHighRegionB : 1;

    // Second loop: process sales, financial statements, cash flows, and stock prices
    this.companies.forEach(company => {
      const decisions = adaptedDecisionsMap[company.id];

      // Retrieve cached values
      const standardWorkforceCapacity = standardWorkforceCapacityMap[company.id];
      const overtimeRatio = overtimeRatioMap[company.id];
      const strikeDisruptionActive = strikeDisruptionActiveMap[company.id];
      const recruitingCost = recruitingCostsMap[company.id];
      const severanceCost = severanceCostsMap[company.id];
      const turnoverRate = turnoverRateMap[company.id];
      const employeesLost = employeesLostMap[company.id];

      const ageLow = company.productAgeLow;
      const ageHigh = company.productAgeHigh;
      const qualityLow = company.productQualityLow;
      const qualityHigh = company.productQualityHigh;

      const utilLowA = lowEndUtilitiesRegionA[company.id];
      const utilLowB = lowEndUtilitiesRegionB[company.id];
      const utilHighA = highEndUtilitiesRegionA[company.id];
      const utilHighB = highEndUtilitiesRegionB[company.id];

      const shareLowA = totalUtilityLowRegionA > 0 ? utilLowA / safeUtilityLowA : 1 / this.companies.length;
      const shareLowB = totalUtilityLowRegionB > 0 ? utilLowB / safeUtilityLowB : 1 / this.companies.length;
      const shareHighA = totalUtilityHighRegionA > 0 ? utilHighA / safeUtilityHighA : 1 / this.companies.length;
      const shareHighB = totalUtilityHighRegionB > 0 ? utilHighB / safeUtilityHighB : 1 / this.companies.length;

      const demandLowA = shareLowA * segmentDemandLowRegionA;
      const demandLowB = shareLowB * segmentDemandLowRegionB;
      const demandHighA = shareHighA * segmentDemandHighRegionA;
      const demandHighB = shareHighB * segmentDemandHighRegionB;

      // Cache start states
      const beginningInventoryLowLowA = company.inventoryLowRegionA;
      const beginningInventoryLowLowB = company.inventoryLowRegionB;
      const beginningInventoryLow = company.inventoryLow;

      const beginningInventoryHighHighA = company.inventoryHighRegionA;
      const beginningInventoryHighHighB = company.inventoryHighRegionB;
      const beginningInventoryHigh = company.inventoryHigh;

      const beginningCapacity = company.capacity;

      // Regional capacity investment (Module 13)
      const newCapacityInvestmentA = Math.max(0, decisions.capacityInvestmentRegionA || 0);
      const newCapacityInvestmentB = Math.max(0, decisions.capacityInvestmentRegionB || 0);
      
      const inflatedCostPerCapacityUnit = this.config.costPerCapacityUnit * cumulativeInflation * activeEvent.costModifier;
      const capacityCost = (newCapacityInvestmentA + newCapacityInvestmentB) * inflatedCostPerCapacityUnit;

      const depreciationCapacityUnitsA = company.capacityRegionA * this.config.capacityDepreciationRate;
      const depreciationCapacityUnitsB = company.capacityRegionB * this.config.capacityDepreciationRate;

      const endingCapacityA = Math.max(0, company.capacityRegionA + newCapacityInvestmentA - depreciationCapacityUnitsA);
      const endingCapacityB = Math.max(0, company.capacityRegionB + newCapacityInvestmentB - depreciationCapacityUnitsB);
      const endingCapacity = endingCapacityA + endingCapacityB;

      // Update actual capacities in Company
      company.capacityRegionA = endingCapacityA;
      company.capacityRegionB = endingCapacityB;
      company.capacity = endingCapacity;

      // Retrieve actual units produced
      const unitsProducedLow = actualUnitsProducedLowMap[company.id];
      const unitsProducedHigh = actualUnitsProducedHighMap[company.id];
      const attemptedTotal = unitsProducedLow + unitsProducedHigh;

      // Geographically divide production (produced in B up to B's plant capacity, rest in A)
      const producedInB = Math.min(attemptedTotal, company.capacityRegionB);
      const producedInA = Math.max(0, attemptedTotal - producedInB);

      const producedInBLow = attemptedTotal > 0 ? Math.round(unitsProducedLow * (producedInB / attemptedTotal)) : 0;
      const producedInBHigh = Math.max(0, producedInB - producedInBLow);

      const producedInALow = Math.max(0, unitsProducedLow - producedInBLow);
      const producedInAHigh = Math.max(0, unitsProducedHigh - producedInBHigh);

      // Allocate produced units to regional sales pools based on decisions
      const lowAllocationBPercent = decisions.lowEndRegionBAllocation || 0;
      const allocatedLowB = Math.min(unitsProducedLow, Math.round(unitsProducedLow * (lowAllocationBPercent / 100)));
      const allocatedLowA = unitsProducedLow - allocatedLowB;

      const highAllocationBPercent = decisions.highEndRegionBAllocation || 0;
      const allocatedHighB = Math.min(unitsProducedHigh, Math.round(unitsProducedHigh * (highAllocationBPercent / 100)));
      const allocatedHighA = unitsProducedHigh - allocatedHighB;

      // Available Low-End in Region A & B (beginning regional inventory + newly allocated)
      const availableLowA = beginningInventoryLowLowA + allocatedLowA;
      const availableLowB = beginningInventoryLowLowB + allocatedLowB;
      const availableHighA = beginningInventoryHighHighA + allocatedHighA;
      const availableHighB = beginningInventoryHighHighB + allocatedHighB;

      // Resolve regional actual sales
      const actualSalesLowA = Math.min(demandLowA, availableLowA);
      const actualSalesLowB = Math.min(demandLowB, availableLowB);
      const actualSalesHighA = Math.min(demandHighA, availableHighA);
      const actualSalesHighB = Math.min(demandHighB, availableHighB);

      const actualSalesLow = actualSalesLowA + actualSalesLowB;
      const actualSalesHigh = actualSalesHighA + actualSalesHighB;

      // Compute regional ending inventories
      const endingLowA = Math.max(0, availableLowA - actualSalesLowA);
      const endingLowB = Math.max(0, availableLowB - actualSalesLowB);
      const endingHighA = Math.max(0, availableHighA - actualSalesHighA);
      const endingHighB = Math.max(0, availableHighB - actualSalesHighB);

      // Save regional inventory levels back
      company.inventoryLowRegionA = endingLowA;
      company.inventoryLowRegionB = endingLowB;
      company.inventoryHighRegionA = endingHighA;
      company.inventoryHighRegionB = endingHighB;

      company.inventoryLow = endingLowA + endingLowB;
      company.inventoryHigh = endingHighA + endingHighB;

      // Friction Costs (Shipping & Tariffs)
      const shippedLow = Math.max(0, actualSalesLowB - producedInBLow);
      const shippedHigh = Math.max(0, actualSalesHighB - producedInBHigh);
      const totalShipped = shippedLow + shippedHigh;

      const shippingCostsPaid = totalShipped * (this.config.shippingCostPerUnit * cumulativeInflation * activeEvent.costModifier);
      const tariffsPaid = ((shippedLow * (decisions.lowEndPriceRegionB || 0)) + (shippedHigh * (decisions.highEndPriceRegionB || 0))) * this.config.importTariffRate;

      // Currency Exchange Risk
      const revenueRegionB = (actualSalesLowB * (decisions.lowEndPriceRegionB || 0)) + (actualSalesHighB * (decisions.highEndPriceRegionB || 0));
      const repatriatedRevenueRegionB = revenueRegionB * exchangeRateModifier;
      const exchangeRateGainLoss = repatriatedRevenueRegionB - revenueRegionB;

      const revenueRegionA = (actualSalesLowA * (decisions.lowEndPriceRegionA || 0)) + (actualSalesHighA * (decisions.highEndPriceRegionA || 0));
      const totalRevenue = revenueRegionA + repatriatedRevenueRegionB;

      // --- MANUFACTURING COGS RESOLUTION (GAAP Weighted Average) ---
      // Variable material costs are determined by the hedging/procurement price, labor is standard
      const materialLow = company.actualMaterialCost;
      const materialHigh = company.actualMaterialCost * 3.0;

      const laborLow = 5.0 * cumulativeInflation * activeEvent.costModifier;
      const laborHigh = 15.0 * cumulativeInflation * activeEvent.costModifier;

      const adjustedVarCostLow = (materialLow + laborLow) * (1 - company.tqmSavings);
      const adjustedVarCostHigh = (materialHigh + laborHigh) * (1 - company.tqmSavings);

      const inflatedFixedPlantLow = (this.config.fixedPlantCosts * 0.40) * cumulativeInflation * activeEvent.costModifier;
      const inflatedFixedPlantHigh = (this.config.fixedPlantCosts * 0.60) * cumulativeInflation * activeEvent.costModifier;

      const productionCostLow = inflatedFixedPlantLow + (adjustedVarCostLow * unitsProducedLow);
      const availableLowTotal = beginningInventoryLow + unitsProducedLow;
      const startingInventoryValLow = beginningInventoryLow * company.unitCostLow;
      const totalAvailableLowCost = startingInventoryValLow + productionCostLow;
      const nextUnitCostLow = availableLowTotal > 0 ? totalAvailableLowCost / availableLowTotal : adjustedVarCostLow;
      company.unitCostLow = nextUnitCostLow;

      const productionCostHigh = inflatedFixedPlantHigh + (adjustedVarCostHigh * unitsProducedHigh);
      const availableHighTotal = beginningInventoryHigh + unitsProducedHigh;
      const startingInventoryValHigh = beginningInventoryHigh * company.unitCostHigh;
      const totalAvailableHighCost = startingInventoryValHigh + productionCostHigh;
      const nextUnitCostHigh = availableHighTotal > 0 ? totalAvailableHighCost / availableHighTotal : adjustedVarCostHigh;
      company.unitCostHigh = nextUnitCostHigh;

      const cogsLow = actualSalesLow * nextUnitCostLow;
      const cogsHigh = actualSalesHigh * nextUnitCostHigh;
      const totalCOGS = cogsLow + cogsHigh;

      const endingInvValueLow = company.inventoryLow * nextUnitCostLow;
      const endingInvValueHigh = company.inventoryHigh * nextUnitCostHigh;

      // Warehouse Inventory Holding costs (8% per quarter)
      const invHoldingLow = company.inventoryLow * adjustedVarCostLow * this.config.inventoryHoldingCostRate;
      const invHoldingHigh = company.inventoryHigh * adjustedVarCostHigh * this.config.inventoryHoldingCostRate;
      const totalInventoryHoldingCost = invHoldingLow + invHoldingHigh;

      // Manual Debt adjustments (Module 4/9)
      const manualDebtAdj = decisions.debtAdjustment || 0;
      let debtChange = 0;

      if (manualDebtAdj > 0) {
        company.debt += manualDebtAdj;
        company.cash += manualDebtAdj;
        debtChange += manualDebtAdj;
      } else if (manualDebtAdj < 0) {
        const paydown = Math.min(Math.abs(manualDebtAdj), company.debt, company.cash);
        company.debt -= paydown;
        company.cash -= paydown;
        debtChange -= paydown;
      }

      // Share Issuance & Buybacks (Module 9)
      const sharesAdj = decisions.sharesAdjustment || 0;
      let equityCashFlow = 0;
      let shareChange = 0;

      if (sharesAdj > 0) {
        const capitalRaised = sharesAdj * company.stockPrice;
        company.sharesOutstanding += sharesAdj;
        company.cash += capitalRaised;
        equityCashFlow += capitalRaised;
        shareChange += sharesAdj;
      } else if (sharesAdj < 0) {
        const buybackUnits = Math.min(Math.abs(sharesAdj), company.sharesOutstanding - 10000);
        const buybackCost = buybackUnits * company.stockPrice;
        if (company.cash >= buybackCost) {
          company.sharesOutstanding -= buybackUnits;
          company.cash -= buybackCost;
          equityCashFlow -= buybackCost;
          shareChange -= buybackUnits;
        }
      }

      // HR expenses
      const recruitingCostVal = recruitingCost;
      const severanceCostVal = severanceCost;
      let strikeSettlementFee = 0;
      if (activeEvent.isLaborStrike && decisions.settleStrike) {
        strikeSettlementFee = 50000;
      }

      const salariesCost = decisions.targetEmployees * decisions.salary;
      const trainingCost = decisions.targetEmployees * decisions.trainingSpend;
      const totalHRCosts = salariesCost + trainingCost + recruitingCostVal + severanceCostVal + strikeSettlementFee;

      const totalMarketing = (decisions.lowEndMarketingRegionA || 0) + (decisions.lowEndMarketingRegionB || 0) + (decisions.highEndMarketingRegionA || 0) + (decisions.highEndMarketingRegionB || 0);
      const totalRD = decisions.lowEnd.qualityRDSpend + decisions.highEnd.qualityRDSpend;
      const inflatedAdminCosts = this.config.adminCosts * cumulativeInflation;

      // --- MODULE 11: Carbon Tax ---
      const emissionsPerUnit = this.config.baseEmissions * (1 - company.cumulativeGreenTechReductions);
      const carbonTaxPaid = attemptedTotal * emissionsPerUnit * this.config.globalCarbonTaxRate;

      // EBITDA = Revenue - COGS - Marketing - R&D - Admin - InventoryHolding - HR - TQM spend - Friction - Carbon Tax - Green Spend - Market Research
      const greenSpend = decisions.greenInitiativeSpend || 0;
      const marketResearchSpend = decisions.marketResearchSpend || 0;

      const ebitda = totalRevenue
        - totalCOGS
        - totalMarketing
        - totalRD
        - inflatedAdminCosts
        - totalInventoryHoldingCost
        - totalHRCosts
        - decisions.tqmSpend
        - shippingCostsPaid
        - tariffsPaid
        - carbonTaxPaid
        - greenSpend
        - marketResearchSpend;

      // Depreciation Expense
      const depreciationExpense = beginningCapacity * this.config.capacityDepreciationRate * inflatedCostPerCapacityUnit;
      const ebit = ebitda - depreciationExpense;

      // Interest expense & treasury yield income
      const interestExpense = company.debt * (centralInterestRate + corporateRiskPremium);
      const interestIncome = Math.max(0, company.cash * (centralInterestRate - 0.02));

      const taxableIncome = ebit - interestExpense + interestIncome;
      const taxes = taxableIncome > 0 ? taxableIncome * this.config.taxRate : 0;
      const netIncome = taxableIncome - taxes;

      // --- WORKING CAPITAL ---
      const changeInWorkingCapital = ((company.inventoryLow - beginningInventoryLow) * adjustedVarCostLow)
        + ((company.inventoryHigh - beginningInventoryHigh) * adjustedVarCostHigh);

      const operatingCashFlow = netIncome + depreciationExpense - changeInWorkingCapital;
      const investingCashFlow = -capacityCost;

      // Determine dividends (capped by cash available before dividend)
      const cashBeforeDividends = company.cash + operatingCashFlow + investingCashFlow;
      const dividendsPaid = Math.min(decisions.dividendsPaid, Math.max(0, cashBeforeDividends));

      // Balance cash prior to short-term emergency funding
      const cashPreEmergency = cashBeforeDividends - dividendsPaid;
      let emergencyLoanTaken = 0;

      if (cashPreEmergency < 0) {
        emergencyLoanTaken = Math.abs(cashPreEmergency);
        company.debt += emergencyLoanTaken;
        company.cash = 0;
      } else {
        company.cash = cashPreEmergency;
      }

      const financingCashFlow = debtChange + equityCashFlow - dividendsPaid + emergencyLoanTaken;
      const netCashFlow = operatingCashFlow + investingCashFlow + financingCashFlow;

      // Update financial balance sheet values
      const netPPE = endingCapacity * inflatedCostPerCapacityUnit;
      const totalInventoryValue = endingInvValueLow + endingInvValueHigh;
      const totalAssets = company.cash + totalInventoryValue + netPPE;

      company.retainedEarnings = company.retainedEarnings + netIncome - dividendsPaid;
      const totalEquity = totalAssets - company.debt;

      // ROCE
      const netAssetsLiab = Math.max(100000, totalAssets - company.debt);
      const roce = (ebitda - depreciationExpense) / netAssetsLiab;

      // Stock Price & valuation ratios
      const eps = netIncome / company.sharesOutstanding;
      let epsGrowth = 0;
      if (company.previousEPS !== 0) {
        epsGrowth = (eps - company.previousEPS) / Math.abs(company.previousEPS);
      } else if (eps > 0) {
        epsGrowth = 0.20;
      }

      const cappedGrowth = Math.min(0.5, Math.max(-0.5, epsGrowth));
      const basePEAdjusted = Math.max(2, this.config.basePERatio - (centralInterestRate * 100));
      
      let stockPrice = company.stockPrice;
      if (eps >= 0) {
        const dividendPerShare = dividendsPaid / company.sharesOutstanding;
        const peComponent = (eps * basePEAdjusted) * (1 + cappedGrowth);
        const divComponent = dividendPerShare * this.config.yieldBonus * 100;
        stockPrice = peComponent + divComponent;
      } else {
        stockPrice = company.stockPrice * (1 - this.config.negativeEPSStockPenalty);
      }

      if (emergencyLoanTaken > 0) {
        stockPrice = stockPrice * 0.75;
      }

      stockPrice = Math.max(1.0, stockPrice);
      company.stockPrice = stockPrice;

      // Save previous EPS
      const prevEPS = company.previousEPS;
      company.previousEPS = eps;

      // Report constructions
      const industryReportUnlocked = (decisions.marketResearchSpend || 0) >= this.config.costOfIndustryReport;

      // Recalculate regional utilities for reports
      const finalLowResultA = company.calculateSegmentUtility(
        { ...decisions.lowEnd, price: decisions.lowEndPriceRegionA || decisions.lowEnd.price, marketingSpend: decisions.lowEndMarketingRegionA !== undefined ? decisions.lowEndMarketingRegionA : decisions.lowEnd.marketingSpend },
        currentExpectedQualityLow,
        qualityLow,
        ageLow,
        priceCeilingLowRegionA,
        this.config
      );

      const finalLowResultB = company.calculateSegmentUtility(
        { ...decisions.lowEnd, price: decisions.lowEndPriceRegionB || Math.round(decisions.lowEnd.price * 0.85), marketingSpend: decisions.lowEndMarketingRegionB !== undefined ? decisions.lowEndMarketingRegionB : 0 },
        currentExpectedQualityLow,
        qualityLow,
        ageLow,
        priceCeilingLowRegionB,
        this.config
      );

      const finalHighResultA = company.calculateSegmentUtility(
        { ...decisions.highEnd, price: decisions.highEndPriceRegionA || decisions.highEnd.price, marketingSpend: decisions.highEndMarketingRegionA !== undefined ? decisions.highEndMarketingRegionA : decisions.highEnd.marketingSpend },
        currentExpectedQualityHigh,
        qualityHigh,
        ageHigh,
        priceCeilingHighRegionA,
        this.config
      );

      const finalHighResultB = company.calculateSegmentUtility(
        { ...decisions.highEnd, price: decisions.highEndPriceRegionB || Math.round(decisions.highEnd.price * 0.85), marketingSpend: decisions.highEndMarketingRegionB !== undefined ? decisions.highEndMarketingRegionB : 0 },
        currentExpectedQualityHigh,
        qualityHigh,
        ageHigh,
        priceCeilingHighRegionB,
        this.config
      );

      const report: FinancialReport = {
        round: this.currentRound,
        decisions,

        lowEnd: {
          utilityScore: utilLowA + utilLowB,
          marketShare: (shareLowA + shareLowB) / 2,
          firmDemand: demandLowA + demandLowB,
          actualSales: actualSalesLow,
          beginningInventory: beginningInventoryLow,
          unitsProduced: unitsProducedLow,
          endingInventory: company.inventoryLow,
          price: decisions.lowEnd.price,
          revenue: (actualSalesLowA * (decisions.lowEndPriceRegionA || 0)) + (actualSalesLowB * (decisions.lowEndPriceRegionB || 0)),
          cogs: cogsLow,
          grossProfit: ((actualSalesLowA * (decisions.lowEndPriceRegionA || 0)) + (actualSalesLowB * (decisions.lowEndPriceRegionB || 0))) - cogsLow,
          marketingSpend: (decisions.lowEndMarketingRegionA || 0) + (decisions.lowEndMarketingRegionB || 0),
          qualityRDSpend: decisions.lowEnd.qualityRDSpend,
          inventoryHoldingCost: invHoldingLow,
          productQuality: qualityLow,
          expectedQuality: currentExpectedQualityLow,
          qualityScore: (finalLowResultA.qualityScore + finalLowResultB.qualityScore) / 2,
          productAge: ageLow,
          ageModifier: (finalLowResultA.ageModifier + finalLowResultB.ageModifier) / 2,
          unitCostOfGoods: nextUnitCostLow
        },

        highEnd: {
          utilityScore: utilHighA + utilHighB,
          marketShare: (shareHighA + shareHighB) / 2,
          firmDemand: demandHighA + demandHighB,
          actualSales: actualSalesHigh,
          beginningInventory: beginningInventoryHigh,
          unitsProduced: unitsProducedHigh,
          endingInventory: company.inventoryHigh,
          price: decisions.highEnd.price,
          revenue: (actualSalesHighA * (decisions.highEndPriceRegionA || 0)) + (actualSalesHighB * (decisions.highEndPriceRegionB || 0)),
          cogs: cogsHigh,
          grossProfit: ((actualSalesHighA * (decisions.highEndPriceRegionA || 0)) + (actualSalesHighB * (decisions.highEndPriceRegionB || 0))) - cogsHigh,
          marketingSpend: (decisions.highEndMarketingRegionA || 0) + (decisions.highEndMarketingRegionB || 0),
          qualityRDSpend: decisions.highEnd.qualityRDSpend,
          inventoryHoldingCost: invHoldingHigh,
          productQuality: qualityHigh,
          expectedQuality: currentExpectedQualityHigh,
          qualityScore: (finalHighResultA.qualityScore + finalHighResultB.qualityScore) / 2,
          productAge: ageHigh,
          ageModifier: (finalHighResultA.ageModifier + finalHighResultB.ageModifier) / 2,
          unitCostOfGoods: nextUnitCostHigh
        },

        utilityScore: (utilLowA + utilLowB + utilHighA + utilHighB) / 4,
        marketShare: (shareLowA + shareLowB + shareHighA + shareHighB) / 4,
        firmDemand: demandLowA + demandLowB + demandHighA + demandHighB,
        actualSales: actualSalesLow + actualSalesHigh,
        beginningInventory: beginningInventoryLow + beginningInventoryHigh,
        unitsProduced: unitsProducedLow + unitsProducedHigh,
        endingInventory: company.inventoryLow + company.inventoryHigh,
        beginningCapacity,
        endingCapacity,
        capacityUtilization: beginningCapacity > 0 ? (attemptedTotal / beginningCapacity) : 0,

        employees: decisions.targetEmployees,
        employeeMorale: company.employeeMorale,
        employeeProductivity: company.employeeProductivity,
        standardWorkforceLimit: standardWorkforceCapacity,
        overtimeRatio,
        recruitingCosts: recruitingCostVal,
        severanceCosts: severanceCostVal,
        turnoverRate,
        employeesLost,
        laborStrikeDisrupted: strikeDisruptionActive,

        tqmSavings: company.tqmSavings,
        tqmSpend: decisions.tqmSpend,

        revenue: totalRevenue,
        cogs: totalCOGS,
        grossProfit: totalRevenue - totalCOGS,
        marketingSpend: totalMarketing,
        qualityRDSpend: totalRD,
        fixedPlantCosts: inflatedFixedPlantLow + inflatedFixedPlantHigh,
        adminCosts: inflatedAdminCosts,
        inventoryHoldingCost: totalInventoryHoldingCost,
        hrCosts: totalHRCosts,
        ebitda,
        depreciationExpense,
        ebit,
        interestExpense,
        interestIncome,
        taxableIncome,
        taxes,
        netIncome,

        cash: company.cash,
        inventoryValue: totalInventoryValue,
        propertyPlantEquipment: netPPE,
        totalAssets,
        debt: company.debt,
        retainedEarnings: company.retainedEarnings,
        totalEquity,

        changeInWorkingCapital,
        operatingCashFlow,
        investingCashFlow,
        financingCashFlow,
        netCashFlow,

        sharesOutstanding: company.sharesOutstanding,
        eps,
        epsGrowth: prevEPS !== 0 ? (eps - prevEPS) / Math.abs(prevEPS) : 0,
        stockPrice,
        roce,
        brandAwareness: company.brandAwareness,
        emergencyLoanTaken,

        // Module 10: Fog of War
        marketResearchSpend,
        industryReportUnlocked,

        // Module 11: ESG
        greenInitiativeSpend: greenSpend,
        esgScore: company.esgScore,
        emissionsPerUnit,
        carbonTaxPaid,

        // Module 12: Hedging
        rawMaterialSpotPrice,
        procurementType: decisions.rawMaterialProcurement || "spot",
        contractRemainingRounds: company.contractRemainingRounds,
        contractPrice: company.contractPrice,
        actualMaterialCost: company.actualMaterialCost,

        // Module 13: Multi-Region
        exchangeRateModifier,
        shippingCostsPaid,
        tariffsPaid,
        exchangeRateGainLoss,
        repatriatedRevenueRegionB,
        revenueRegionA,
        revenueRegionB,
        lowEndSalesRegionA: actualSalesLowA,
        lowEndSalesRegionB: actualSalesLowB,
        highEndSalesRegionA: actualSalesHighA,
        highEndSalesRegionB: actualSalesHighB,
        lowEndDemandRegionA: demandLowA,
        lowEndDemandRegionB: demandLowB,
        highEndDemandRegionA: demandHighA,
        highEndDemandRegionB: demandHighB,
        capacityRegionA: endingCapacityA,
        capacityRegionB: endingCapacityB
      };

      report.diagnosticReport = this.generateDiagnosticReport(company, report);

      company.history.push(report);
      roundReports[company.id] = report;
    });

    // Advance the round and market macroeconomics
    this.market.advanceQuarter(this.companies, this.config, this.currentRound);
    
    // Select an event for the NEXT round
    const nextEventIndex = Math.floor(Math.random() * MARKET_EVENTS.length);
    this.macro.activeEvent = MARKET_EVENTS[nextEventIndex];
    this.macro.updateRates(this.currentRound);
    
    this.currentRound += 1;

    return roundReports;
  }

  /**
   * Generates a structural narrative diagnostic report checking performance and alerts
   */
  private generateDiagnosticReport(company: Company, report: FinancialReport): DiagnosticReport {
    const alerts: DiagnosticAlert[] = [];

    // 1. Under-Utilization Alert
    if (report.capacityUtilization < 0.60) {
      const x = Math.round((0.60 - report.capacityUtilization) * 100);
      alerts.push({
        id: "under_util",
        type: "warning",
        title: "Capacity Under-Utilization",
        message: `Factory floor is running inefficiently (${(report.capacityUtilization * 100).toFixed(0)}% capacity), bloating unit fixed costs by ${x}%.`
      });
    }

    // 2. Labor Crisis Alert
    if (report.employeeMorale < 0.50) {
      const y = Math.round((1.0 - report.employeeProductivity) * 100);
      const z = Math.round(40 * (1 - report.employeeProductivity));
      alerts.push({
        id: "labor_crisis",
        type: "error",
        title: "Labor Morale Crisis",
        message: `Low morale has caused a ${y}% drop in worker productivity, increasing variable production costs by $${z} per unit.`
      });
    }

    // 3. Emergency Loan Alert
    if (report.emergencyLoanTaken > 0) {
      alerts.push({
        id: "emergency_loan",
        type: "error",
        title: "Emergency Loan Triggered",
        message: `Liquidity crisis! An emergency loan of $${Math.round(report.emergencyLoanTaken).toLocaleString()} was triggered at a punitive 10% premium interest rate penalty, dropping your stock price by 25%.`
      });
    }

    // 4. Price Elasticity Warning
    if (report.marketShare < 0.05) {
      alerts.push({
        id: "price_elasticity",
        type: "warning",
        title: "Price Elasticity Warning",
        message: "Your product price is uncompetitive. Consider lowering prices or boosting marketing to regain market share."
      });
    }

    // 5. Success
    if (alerts.length === 0) {
      alerts.push({
        id: "healthy",
        type: "success",
        title: "Balanced Operations",
        message: "Corporate operations are balanced and highly optimized."
      });
    }

    // Overall Status
    let status: "Red" | "Yellow" | "Green" = "Green";
    if (alerts.some(a => a.type === "error")) {
      status = "Red";
    } else if (alerts.some(a => a.type === "warning")) {
      status = "Yellow";
    }

    return { alerts, status };
  }

  /**
   * Generates a clever heuristic-based decision object for AI companies across multiple segments.
   */
  public generateAIDecisions(company: Company): CompanyDecisions {
    const latestReport = company.history[company.history.length - 1];
    
    let prevLowPrice = 110;
    let prevHighPrice = 190;
    let prevEndingInvLow = 0;
    let prevEndingInvHigh = 0;
    let prevCapacity = company.capacity;

    if (latestReport) {
      prevLowPrice = latestReport.lowEnd.price;
      prevHighPrice = latestReport.highEnd.price;
      prevEndingInvLow = latestReport.lowEnd.endingInventory;
      prevEndingInvHigh = latestReport.highEnd.endingInventory;
      prevCapacity = latestReport.endingCapacity;
    }

    const cumulativeInflation = this.macro.cumulativeInflation;
    const strategy = company.aiStrategy || "balanced";

    // Setup base decisions structure
    let lowEnd: ProductDecisions = {
      price: Math.round(110 * cumulativeInflation),
      marketingSpend: Math.round(9000 * cumulativeInflation),
      qualityRDSpend: Math.round(6000 * cumulativeInflation),
      productionVolume: Math.round(company.capacity * 0.50)
    };

    let highEnd: ProductDecisions = {
      price: Math.round(200 * cumulativeInflation),
      marketingSpend: Math.round(10000 * cumulativeInflation),
      qualityRDSpend: Math.round(12000 * cumulativeInflation),
      productionVolume: Math.round(company.capacity * 0.35)
    };

    let capacityInvestment = 0;
    let dividendsPaid = 0;
    let debtAdjustment = 0;
    let sharesAdjustment = 0;
    let salary = 4000;
    let trainingSpend = 200;
    let targetEmployees = Math.max(20, Math.ceil(company.capacity / 100)); // standard crew
    let tqmSpend = 0;
    let settleStrike = false;

    // Settle strike automatically for AI
    if (this.macro.activeEvent.isLaborStrike) {
      settleStrike = company.cash > 60000;
    }

    if (strategy === "conservative") {
      // 1. Prudent Ltd (Conservative)
      // Focuses on Low-End segment heavily, low pricing, high safety cushion
      lowEnd.price = Math.round(95 * cumulativeInflation);
      lowEnd.marketingSpend = Math.round(8000 * cumulativeInflation);
      lowEnd.qualityRDSpend = Math.round(5000 * cumulativeInflation);
      lowEnd.productionVolume = Math.round(company.capacity * 0.65);

      highEnd.price = Math.round(195 * cumulativeInflation);
      highEnd.marketingSpend = Math.round(4000 * cumulativeInflation);
      highEnd.qualityRDSpend = Math.round(3000 * cumulativeInflation);
      highEnd.productionVolume = Math.round(company.capacity * 0.15);

      if (company.debt > 0 && company.cash > 60000) {
        debtAdjustment = -Math.min(company.debt, company.cash - 40000);
      }
      
      salary = 3900; // slightly frugal
      trainingSpend = 100;
      tqmSpend = Math.round(4000 * cumulativeInflation);

      // Buy back shares if overflowing with cash
      if (company.cash > 250000) {
        sharesAdjustment = -2000;
        dividendsPaid = Math.round(company.cash * 0.08);
      }

    } else if (strategy === "aggressive") {
      // 2. Nova Inc (Aggressive)
      // Rapid plant expansion, heavy marketing in both segments, accepts debt
      lowEnd.price = Math.round(115 * cumulativeInflation);
      lowEnd.marketingSpend = Math.round(18000 * cumulativeInflation);
      lowEnd.qualityRDSpend = Math.round(11000 * cumulativeInflation);
      lowEnd.productionVolume = Math.round(company.capacity * 0.50);

      highEnd.price = Math.round(210 * cumulativeInflation);
      highEnd.marketingSpend = Math.round(15000 * cumulativeInflation);
      highEnd.qualityRDSpend = Math.round(14000 * cumulativeInflation);
      highEnd.productionVolume = Math.round(company.capacity * 0.40);

      if (company.cash < 100000) {
        debtAdjustment = 100000; // Leverage!
      }

      capacityInvestment = 500; // aggressive capacity growth
      salary = 4300; // high salaries for maximum efficiency
      trainingSpend = 400;
      tqmSpend = Math.round(15000 * cumulativeInflation);
      targetEmployees = Math.ceil(company.capacity * 1.1 / 100);

    } else if (strategy === "premium") {
      // 3. Elite Systems (Premium)
      // Focus on High-End segment with luxury pricing, massive R&D, low low-end emphasis
      lowEnd.price = Math.round(125 * cumulativeInflation);
      lowEnd.marketingSpend = Math.round(4000 * cumulativeInflation);
      lowEnd.qualityRDSpend = Math.round(3000 * cumulativeInflation);
      lowEnd.productionVolume = Math.round(company.capacity * 0.15);

      highEnd.price = Math.round(270 * cumulativeInflation);
      highEnd.marketingSpend = Math.round(24000 * cumulativeInflation);
      highEnd.qualityRDSpend = Math.round(28000 * cumulativeInflation);
      highEnd.productionVolume = Math.round(company.capacity * 0.70);

      salary = 4200;
      trainingSpend = 500; // heavy focus on skill upgrading
      tqmSpend = Math.round(10000 * cumulativeInflation);
      targetEmployees = Math.ceil(company.capacity * 0.95 / 100);

    } else {
      // 4. Equilibrium Inc (Balanced) / Standard AI
      lowEnd.price = Math.round(prevLowPrice);
      if (prevEndingInvLow > company.capacity * 0.15) {
        lowEnd.price = Math.round(Math.max(85, prevLowPrice - 6));
      } else if (prevEndingInvLow === 0) {
        lowEnd.price = Math.round(Math.min(130, prevLowPrice + 4));
      }

      highEnd.price = Math.round(prevHighPrice);
      if (prevEndingInvHigh > company.capacity * 0.15) {
        highEnd.price = Math.round(Math.max(160, prevHighPrice - 10));
      } else if (prevEndingInvHigh === 0) {
        highEnd.price = Math.round(Math.min(290, prevHighPrice + 8));
      }

      const scale = Math.min(2.0, Math.max(0.6, company.cash / 450000));
      lowEnd.marketingSpend = Math.round(9000 * scale);
      lowEnd.qualityRDSpend = Math.round(6000 * scale);
      highEnd.marketingSpend = Math.round(8000 * scale);
      highEnd.qualityRDSpend = Math.round(10000 * scale);

      salary = 4050;
      trainingSpend = 250;
      tqmSpend = Math.round(8000 * scale);

      if (company.cash > 150000 && (prevEndingInvLow === 0 || prevEndingInvHigh === 0)) {
        capacityInvestment = 300;
      }
    }

    // Capacity limitation check
    const totalAttemptedProd = lowEnd.productionVolume + highEnd.productionVolume;
    if (totalAttemptedProd > company.capacity) {
      const cRatio = company.capacity / totalAttemptedProd;
      lowEnd.productionVolume = Math.round(lowEnd.productionVolume * cRatio);
      highEnd.productionVolume = Math.round(highEnd.productionVolume * cRatio);
    }

    // Advanced Modules decisions
    const capA = Math.round(capacityInvestment * 0.70);
    const capB = capacityInvestment - capA;

    let greenSpend = 3000;
    if (strategy === "conservative") greenSpend = 2000;
    else if (strategy === "aggressive") greenSpend = 5000;
    else if (strategy === "premium") greenSpend = 8000;

    const marketResearchSpend = company.cash > 200000 ? 15000 : 0;
    const rawMaterialProcurement = (this.macro.rawMaterialSpotPrice || 15.0) > 16.5 ? "contract" : "spot";

    const lowEndRegionBAllocation = 35;
    const highEndRegionBAllocation = 35;

    const lowEndPriceRegionA = lowEnd.price;
    const lowEndPriceRegionB = Math.round(lowEnd.price * 1.05);
    const lowEndMarketingRegionA = Math.round(lowEnd.marketingSpend * 0.65);
    const lowEndMarketingRegionB = Math.round(lowEnd.marketingSpend * 0.35);

    const highEndPriceRegionA = highEnd.price;
    const highEndPriceRegionB = Math.round(highEnd.price * 1.05);
    const highEndMarketingRegionA = Math.round(highEnd.marketingSpend * 0.65);
    const highEndMarketingRegionB = Math.round(highEnd.marketingSpend * 0.35);

    return {
      lowEnd,
      highEnd,
      capacityInvestment,
      dividendsPaid,
      debtAdjustment,
      sharesAdjustment,
      salary,
      trainingSpend,
      targetEmployees,
      tqmSpend,
      settleStrike,
      
      // Advanced Modules values
      capacityInvestmentRegionA: capA,
      capacityInvestmentRegionB: capB,
      greenInitiativeSpend: greenSpend,
      marketResearchSpend,
      rawMaterialProcurement,
      lowEndRegionBAllocation,
      highEndRegionBAllocation,

      lowEndPriceRegionA,
      lowEndPriceRegionB,
      lowEndMarketingRegionA,
      lowEndMarketingRegionB,

      highEndPriceRegionA,
      highEndPriceRegionB,
      highEndMarketingRegionA,
      highEndMarketingRegionB
    };
  }
}

/**
 * Executes a simulated test run of the game engine from Round 1 through Round 4.
 * Returns a clean, nested JSON containing round states, diagnostic reports, and core financials.
 */
export function executeTestSimulationRun(): string {
  // Initialize the engine with 2 competing companies
  const engine = new GameEngine([
    { name: "Apex Corp (Player)", isAI: false },
    { name: "Nova Inc (Aggressive AI)", isAI: true }
  ]);

  const simulationLog: any[] = [];

  // Decisions for the player (Apex Corp) across 4 rounds
  const playerDecisionsHistory: Record<number, CompanyDecisions> = {
    1: {
      lowEnd: { price: 110, marketingSpend: 10000, qualityRDSpend: 8000, productionVolume: 3000 },
      highEnd: { price: 200, marketingSpend: 12000, qualityRDSpend: 10000, productionVolume: 1500 },
      capacityInvestment: 300,
      dividendsPaid: 0,
      salary: 4000,
      trainingSpend: 200,
      targetEmployees: 50,
      tqmSpend: 5000,
      auto_staff: true,
      auto_refinance: true
    },
    2: {
      lowEnd: { price: 112, marketingSpend: 11000, qualityRDSpend: 9000, productionVolume: 3200 },
      highEnd: { price: 205, marketingSpend: 13000, qualityRDSpend: 11000, productionVolume: 1600 },
      capacityInvestment: 200,
      dividendsPaid: 5000,
      debtAction: "Refinance_Short_Term",
      salary: 4100,
      trainingSpend: 250,
      targetEmployees: 55,
      tqmSpend: 6000
    },
    3: {
      lowEnd: { price: 115, marketingSpend: 12000, qualityRDSpend: 10000, productionVolume: 3400 },
      highEnd: { price: 210, marketingSpend: 14000, qualityRDSpend: 12000, productionVolume: 1700 },
      capacityInvestment: 0,
      dividendsPaid: 10000,
      shareAction: "Buyback_Shares",
      salary: 4200,
      trainingSpend: 300,
      targetEmployees: 60,
      tqmSpend: 7000
    },
    4: {
      lowEnd: { price: 118, marketingSpend: 13000, qualityRDSpend: 11000, productionVolume: 3600 },
      highEnd: { price: 215, marketingSpend: 15000, qualityRDSpend: 13000, productionVolume: 1800 },
      capacityInvestment: 100,
      dividendsPaid: 15000,
      salary: 4300,
      trainingSpend: 350,
      targetEmployees: 65,
      tqmSpend: 8000,
      greenInitiativeSpend: 5000,
      rawMaterialProcurement: "contract",
      lowEndRegionBAllocation: 20,
      highEndRegionBAllocation: 20
    }
  };

  // Run through Rounds 1 to 4
  for (let r = 1; r <= 4; r++) {
    const decisions: Record<string, CompanyDecisions> = {
      "comp_1": playerDecisionsHistory[r]
    };

    // Let the engine process AI decisions for Nova Inc (comp_2) automatically
    const report = engine.process_turn(decisions);

    const apexReport = report["comp_1"];
    const novaReport = report["comp_2"];

    simulationLog.push({
      round: r,
      phase: r === 1 ? "Phase 1 (The Basics)" : r === 2 ? "Phase 2 (Macro & Capital)" : r === 3 ? "Phase 3 (Internal Optimization)" : "Phase 4 (Global Enterprise)",
      macro_conditions: {
        cumulative_inflation: (engine.macro.cumulativeInflation * 100).toFixed(1) + "%",
        central_interest_rate: (engine.macro.centralInterestRate * 100).toFixed(2) + "%",
        raw_material_spot_price: "$" + engine.macro.rawMaterialSpotPrice.toFixed(2),
        active_event: engine.macro.activeEvent.headline
      },
      companies: {
        "Apex Corp (Player)": {
          ebitda: apexReport.ebitda,
          cash_balance: apexReport.cash,
          stock_price: apexReport.stockPrice,
          market_share: (apexReport.marketShare * 100).toFixed(1) + "%",
          capacity_utilization: (apexReport.capacityUtilization * 100).toFixed(1) + "%",
          diagnostic_report: apexReport.diagnosticReport
        },
        "Nova Inc (Aggressive AI)": {
          ebitda: novaReport.ebitda,
          cash_balance: novaReport.cash,
          stock_price: novaReport.stockPrice,
          market_share: (novaReport.marketShare * 100).toFixed(1) + "%",
          capacity_utilization: (novaReport.capacityUtilization * 100).toFixed(1) + "%",
          diagnostic_report: novaReport.diagnosticReport
        }
      }
    });
  }

  return JSON.stringify({
    simulation_title: "4-Round Multi-Phase Corporate Game Engine Simulation Logs",
    timestamp: new Date().toISOString(),
    logs: simulationLog
  }, null, 2);
}
