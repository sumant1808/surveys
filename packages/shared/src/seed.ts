// Auto-generated seed data, ported from banking-capability-map.html prototype.
// Content is hardcoded by design — see plan decision "content stays hardcoded".
// Each capability has a stable `id` slug (unique within its domain) — DB ratings key on {domainId, capabilityId}.
// Do not reuse/reorder ids once ratings exist against them in production.

export interface Domain {
  id: string;
  label: string;
}

export interface Capability {
  id: string;
  group?: string;
  name: string;
  desc: string;
  ai: string;
}

export const DOMAINS: Domain[] = [
  {
    "id": "retail",
    "label": "Retail Banking"
  },
  {
    "id": "corp",
    "label": "Corporate & Commercial"
  },
  {
    "id": "lending",
    "label": "Lending"
  },
  {
    "id": "abl",
    "label": "Asset-Based Lending / Asset Finance"
  },
  {
    "id": "trade",
    "label": "Trade Finance"
  },
  {
    "id": "wealth",
    "label": "Wealth / Investment Mgmt"
  },
  {
    "id": "capmkt",
    "label": "Capital Markets"
  },
  {
    "id": "am",
    "label": "Asset Management"
  },
  {
    "id": "payments",
    "label": "Payments"
  },
  {
    "id": "risk",
    "label": "Risk & Compliance"
  },
  {
    "id": "treasury",
    "label": "Treasury"
  },
  {
    "id": "pcpe",
    "label": "Private Credit / PE"
  }
];

export const CAPABILITIES: Record<string, Capability[]> = {
  "retail": [
    {
      "id": "customer-onboarding-and-kyc",
      "name": "Customer Onboarding & KYC",
      "desc": "Digital account opening, identity verification, KYC/CDD data capture and risk scoring for new retail customers.",
      "ai": "Agents can pre-fill applications from document capture, run KYC checks, and resolve routine exceptions end-to-end, escalating only edge cases for human review — cutting onboarding cycle time significantly."
    },
    {
      "id": "current-and-savings-account-management",
      "name": "Current & Savings Account Management",
      "desc": "Core deposit account servicing: maintenance, statements, standing instructions, interest/fee application.",
      "ai": "Assistive agents handle servicing requests (standing order changes, statement reissue) via natural-language chat, reducing contact-centre volume for low-complexity tasks."
    },
    {
      "id": "payments-and-money-movement-retail",
      "name": "Payments & Money Movement (Retail)",
      "desc": "Domestic/international transfers, standing orders, direct debits, bill pay for retail customers.",
      "ai": "Agents can proactively flag anomalous payment patterns and auto-execute low-risk payment instructions within a decision-token/policy envelope."
    },
    {
      "id": "retail-lending-origination-and-servicing",
      "name": "Retail Lending Origination & Servicing",
      "desc": "Personal loans, overdrafts, unsecured credit: application, underwriting, disbursement, servicing, collections.",
      "ai": "Multi-step underwriting agents assemble credit memos and affordability checks from bureau/transaction data, with McKinsey-cited 20-60% productivity gains reported in credit-memo generation."
    },
    {
      "id": "card-issuing-and-management",
      "name": "Card Issuing & Management",
      "desc": "Debit/credit card issuance, activation, limit management, dispute handling, replacement.",
      "ai": "Dispute-resolution agents triage cases by type/complexity, retrieve records, apply scheme rules, and auto-resolve straightforward disputes without human handling."
    },
    {
      "id": "retail-customer-service-and-contact-centre",
      "name": "Retail Customer Service & Contact Centre",
      "desc": "Inbound/outbound servicing across phone, chat, branch — query resolution, complaints, service requests.",
      "ai": "Conversational agents (e.g. BofA's Erica-scale deployments) now handle billions of interactions annually; agentic layer extends this from Q&A to actioning multi-step requests."
    },
    {
      "id": "retail-fraud-and-transaction-monitoring",
      "name": "Retail Fraud & Transaction Monitoring",
      "desc": "Real-time transaction risk scoring, fraud detection, step-up authentication, case investigation.",
      "ai": "Agents score transactions in real time across device, behavioural and network signals, triggering holds or step-up auth within milliseconds and self-refining from confirmed fraud outcomes."
    },
    {
      "id": "financial-wellness-and-advisory-retail",
      "name": "Financial Wellness & Advisory (Retail)",
      "desc": "Budgeting tools, spend insights, savings nudges, proactive financial health guidance for mass-market customers.",
      "ai": "Continuous-monitoring agents detect drift in spending/savings/credit behaviour and trigger contextual, real-time nudges — shifting engagement from reactive campaigns to proactive guidance."
    }
  ],
  "corp": [
    {
      "id": "corporate-commercial-client-onboarding-and-kyb",
      "name": "Corporate/Commercial Client Onboarding & KYB",
      "desc": "Know-Your-Business due diligence, entity/UBO verification, credit facility set-up for corporate and commercial clients.",
      "ai": "Agents assemble entity structure, UBO and adverse-media checks from multiple sources into a single case file, cutting onboarding cycle time while keeping a full audit trail for regulated decisions."
    },
    {
      "id": "commercial-lending-origination-and-underwriting",
      "name": "Commercial Lending Origination & Underwriting",
      "desc": "Term loans, RCFs, and syndicated facilities: application intake, financial spreading, underwriting, approval workflow.",
      "ai": "Underwriting agents cut the ~40% of loan-processing time spent on manual data entry/document verification, with reported 20-60% productivity gains and ~30% faster turnaround on credit memos."
    },
    {
      "id": "working-capital-cash-flow-based-lending",
      "name": "Working Capital / Cash-Flow-Based Lending",
      "desc": "Unsecured or lightly-secured facilities underwritten on EBITDA/cash-flow multiples and bank/accounting data rather than a borrowing base — overdrafts, revolvers and short-term working capital lines for corporate and SMB clients.",
      "ai": "Agents interrogate 18-24 months of bank/accounting feeds to model seasonal cash flow and price risk directly from live data rather than stale financials, with SMB funding times compressing from ~4 days to under 2 and automated-approval rates up ~50% per Accenture's 2026 benchmarks — while SR 26-2/OCC 2026-13 guidance keeps final credit authority with a human underwriter."
    },
    {
      "id": "corporate-credit-risk-and-portfolio-monitoring",
      "name": "Corporate Credit Risk & Portfolio Monitoring",
      "desc": "Ongoing covenant tracking, early-warning signals, watchlist management, portfolio-level credit risk aggregation.",
      "ai": "Agents continuously monitor covenant and financial-statement data across the book, auto-flagging breaches and drafting watchlist notes for credit officer review rather than periodic manual review cycles."
    },
    {
      "id": "cash-and-liquidity-management-corporate",
      "name": "Cash & Liquidity Management (Corporate)",
      "desc": "Pooling, sweeping, forecasting and reporting of corporate client cash positions across accounts/entities.",
      "ai": "Agentic analytics assembles multi-entity liquidity positions and forecasts in real time, an extension of the 30-50% data-team cost reduction seen in agentic analytics deployments."
    },
    {
      "id": "corporate-payments-and-payment-factory",
      "name": "Corporate Payments & Payment Factory",
      "desc": "Bulk/high-value payment initiation, sanctions/compliance screening, payment factory operations for corporate clients.",
      "ai": "Agents execute low-risk payment runs within a policy-bound decision envelope while routing sanctions/compliance hits to human review, similar to the Decision Token model used in retail payments."
    },
    {
      "id": "relationship-management-and-coverage",
      "name": "Relationship Management & Coverage",
      "desc": "RM-led client coverage: portfolio review prep, cross-sell identification, meeting prep, pipeline management.",
      "ai": "Agents pre-assemble portfolio performance, exposure and cross-sell context ahead of RM meetings, converging on the customer-insight and account-planning use cases banks are prioritising for 2026."
    },
    {
      "id": "loan-servicing-covenant-and-collateral-administration",
      "name": "Loan Servicing, Covenant & Collateral Administration",
      "desc": "Post-drawdown servicing: covenant compliance certificates, collateral valuation tracking, amendments, waivers.",
      "ai": "Document-heavy servicing agents extract covenant terms and collateral data from credit agreements to automate compliance-certificate review and flag exceptions."
    },
    {
      "id": "corporate-client-reporting-and-analytics",
      "name": "Corporate Client Reporting & Analytics",
      "desc": "Client-facing performance, exposure and portfolio reporting; internal MI on corporate book performance.",
      "ai": "Multi-agent pipelines consolidate performance data, allocation shifts and compliance checks into client-ready summaries, freeing coverage teams from manual spreadsheet reconciliation."
    }
  ],
  "lending": [
    {
      "id": "mortgage-origination-and-underwriting",
      "group": "Secured Lending",
      "name": "Mortgage Origination & Underwriting",
      "desc": "Residential mortgage application intake, document verification, affordability/DSCR assessment, underwriting decision, closing.",
      "ai": "Agentic underwriting orchestrates the full origination workflow (docs, verification, decisioning); mortgage-automation adoption has climbed from 15% (2023) to 38%+ (2024) and continues rising through 2026, with per-loan origination cost above $11k a key driver."
    },
    {
      "id": "home-equity-secured-consumer-lending",
      "group": "Secured Lending",
      "name": "Home Equity / Secured Consumer Lending",
      "desc": "HELOCs, home equity loans, and other consumer lending secured against property or assets.",
      "ai": "Same agentic origination/underwriting orchestration as mortgages applies here, extended to variable-draw and revolving secured structures."
    },
    {
      "id": "collateral-valuation-and-asset-management",
      "group": "Secured Lending",
      "name": "Collateral Valuation & Asset Management",
      "desc": "Property/asset valuation, LTV monitoring, revaluation triggers, collateral perfection and registration.",
      "ai": "Portfolio-level agents move beyond single-property scoring to real-time concentration, geographic-correlation and macro-sensitivity monitoring across the secured book."
    },
    {
      "id": "secured-loan-servicing-and-arrears-repossession-management",
      "group": "Secured Lending",
      "name": "Secured Loan Servicing & Arrears/Repossession Management",
      "desc": "Payment servicing, arrears management, forbearance, repossession/enforcement process for secured loans.",
      "ai": "Agents handle routine delinquency communication and payment-arrangement setup end to end, with human specialists reserved for hardship cases and complex negotiations, per current 2026 lending-ops guidance."
    },
    {
      "id": "unsecured-personal-loan-origination-and-underwriting",
      "group": "Unsecured Lending",
      "name": "Unsecured Personal Loan Origination & Underwriting",
      "desc": "Application intake, credit decisioning and disbursement for unsecured personal loans and instalment credit.",
      "ai": "Agentic decisioning can cut loan processing time and approve loans faster (vendor-reported up to 60-70% cycle-time/risk improvements), though credit-scoring remains an EU AI Act high-risk use case requiring explainability."
    },
    {
      "id": "revolving-credit-line-management",
      "group": "Unsecured Lending",
      "name": "Revolving Credit Line Management",
      "desc": "Personal lines of credit and overdraft facilities: limit setting, utilisation monitoring, renewal.",
      "ai": "Agents monitor utilisation and repayment behaviour continuously to trigger proactive limit reviews rather than static annual reviews."
    },
    {
      "id": "buy-now-pay-later-and-pos-instalment-lending",
      "group": "Unsecured Lending",
      "name": "Buy-Now-Pay-Later & POS Instalment Lending",
      "desc": "Point-of-sale instalment credit and BNPL origination, decisioning and merchant settlement.",
      "ai": "Specialist agent platforms (e.g. Gradient Labs) now run BNPL customer operations and back-office case work end to end under finserv-specific regulatory guardrails (FDCPA/TCPA/Reg F, FCA Consumer Duty, EU AI Act)."
    },
    {
      "id": "unsecured-collections-arrears-and-recoveries",
      "group": "Unsecured Lending",
      "name": "Unsecured Collections, Arrears & Recoveries",
      "desc": "Early/late-stage collections, hardship assessment, settlement negotiation, recoveries for unsecured debt.",
      "ai": "Agents run collections calls and back-office case work end to end, detecting vulnerability/financial-difficulty signals and handing off to humans where regulation requires it (UDAAP, Consumer Duty, Breathing Space)."
    }
  ],
  "abl": [
    {
      "id": "abl-origination-and-borrowing-base-underwriting",
      "group": "Asset-Based Lending (ABL)",
      "name": "ABL Origination & Borrowing Base Underwriting",
      "desc": "Revolving credit facilities secured against receivables/inventory; borrowing-base certificate structuring and underwriting for commercial clients.",
      "ai": "Orchestrated agents cross-reference income/receivables documentation against core banking and ERP records, flag covenant/eligibility discrepancies, and draft first-pass borrowing-base calculations for reviewer sign-off."
    },
    {
      "id": "field-exams-appraisals-and-collateral-monitoring",
      "group": "Asset-Based Lending (ABL)",
      "name": "Field Exams, Appraisals & Collateral Monitoring",
      "desc": "Periodic field exams of accounts receivable/inventory, third-party appraisals, ineligible-collateral calculation and dilution analysis.",
      "ai": "Document-intelligence agents extract and reconcile AR ageing, inventory and appraisal data with page-level evidence trails, cutting manual field-exam turnaround while preserving an auditable why-trail."
    },
    {
      "id": "abl-portfolio-covenant-and-advance-rate-monitoring",
      "group": "Asset-Based Lending (ABL)",
      "name": "ABL Portfolio, Covenant & Advance-Rate Monitoring",
      "desc": "Ongoing borrowing-base compliance, covenant tracking, advance-rate adjustment and exception management across the ABL book.",
      "ai": "Agents continuously monitor covenant and advance-rate triggers across the portfolio, auto-flagging breaches and routing only exceptions to credit officers instead of periodic manual review cycles."
    },
    {
      "id": "equipment-finance-and-leasing-origination",
      "group": "Equipment & Asset Finance",
      "name": "Equipment Finance & Leasing Origination",
      "desc": "Capital equipment loans/leases for business clients — machinery, fleets, technology and (increasingly) AI/compute hardware.",
      "ai": "Equipment lenders are extending underwriting to fast-depreciating assets (GPU clusters, AI hardware) using IoT/usage data for real-time asset intelligence, moving from fixed depreciation schedules to usage-based financing structures."
    },
    {
      "id": "asset-lease-servicing-and-end-of-term-management",
      "group": "Equipment & Asset Finance",
      "name": "Asset/Lease Servicing & End-of-Term Management",
      "desc": "Residual value tracking, buyout/return/remarketing logistics and end-of-term decisioning for leased equipment.",
      "ai": "Agents combine IoT usage data with residual-value models to automate end-of-term buyout/return recommendations rather than manual asset-by-asset review."
    },
    {
      "id": "collateral-titling-registration-and-lien-administration",
      "group": "Equipment & Asset Finance",
      "name": "Collateral Titling, Registration & Lien Administration",
      "desc": "Title perfection, lien recording/release and registration tracking across jurisdictions for vehicle, equipment and other asset collateral.",
      "ai": "Document-processing agents extract and reconcile title/lien data across state and dealer/vendor systems — one of the points vendors flag as breaking most often in asset-secured lending due to poor cross-system orchestration."
    },
    {
      "id": "auto-loan-lease-origination-and-underwriting",
      "group": "Auto Lending & Leasing (sub-section)",
      "name": "Auto Loan/Lease Origination & Underwriting",
      "desc": "Retail point-of-sale and direct-to-consumer auto loan/lease application, credit decisioning and approval, including VIN capture and vehicle valuation.",
      "ai": "Agentic lending embeds intelligence across VIN capture, underwriting, pricing and execution, shifting the KPI from approvals to vehicles financed in real time without drop-offs."
    },
    {
      "id": "dealer-floorplan-financing-and-inventory-management",
      "group": "Auto Lending & Leasing (sub-section)",
      "name": "Dealer Floorplan Financing & Inventory Management",
      "desc": "Wholesale credit lines to dealers for vehicle inventory, floorplan audits, curtailment and payoff tracking.",
      "ai": "Agents monitor dealer inventory/ageing data continuously and trigger curtailment or audit exceptions automatically instead of periodic manual floorplan checks."
    },
    {
      "id": "auto-loan-lease-servicing-collections-and-remarketing",
      "group": "Auto Lending & Leasing (sub-section)",
      "name": "Auto Loan/Lease Servicing, Collections & Remarketing",
      "desc": "Payment servicing, delinquency management, repossession execution and remarketing of repossessed/returned vehicles.",
      "ai": "Conversational and back-office agents run outbound collections and hardship/forbearance case work end to end, escalating only vulnerability signals or repossession decisions to humans."
    }
  ],
  "trade": [
    {
      "id": "letter-of-credit-issuance-and-advising",
      "name": "Letter of Credit Issuance & Advising",
      "desc": "Import/export LC issuance, amendment and advising between issuing, advising and confirming banks.",
      "ai": "Agents parse incoming LC messages (e.g. MT700), extract key fields, and compare them against invoice/shipping data, converting unstructured trade paperwork into structured actionable data flowing between ERP and bank systems — a path Microsoft, ANZ, HSBC and Lloyds have prototyped jointly."
    },
    {
      "id": "lc-document-examination-and-discrepancy-management",
      "name": "LC Document Examination & Discrepancy Management",
      "desc": "Scrutiny of trade documents (invoices, bills of lading, insurance certs) against LC terms and UCP 600, discrepancy identification and resolution.",
      "ai": "A single LC case can involve ~39 document types and 200+ data elements cross-checked under tight timelines; agents doing first-pass reading/reconciliation have cut vendor-reported LC processing time by up to 85% versus 2+ hours of manual scrutiny, with humans reviewing only flagged exceptions."
    },
    {
      "id": "documentary-collections",
      "name": "Documentary Collections",
      "desc": "Bills-for-collection processing (D/P, D/A) between remitting and collecting banks outside the LC framework.",
      "ai": "The same document-extraction and cross-referencing agents used for LC scrutiny apply here, reducing manual matching of shipping/financial documents against collection instructions."
    },
    {
      "id": "trade-guarantees-and-standby-lcs",
      "name": "Trade Guarantees & Standby LCs",
      "desc": "Bank guarantees, bid/performance/advance-payment bonds and standby LCs issued on behalf of trade clients.",
      "ai": "Agents perform legal vetting of guarantee wording against ICC rules, flagging discrepancies automatically rather than relying on manual legal review of every instrument."
    },
    {
      "id": "supply-chain-and-receivables-payables-finance",
      "name": "Supply Chain & Receivables/Payables Finance",
      "desc": "Supplier finance, invoice discounting, factoring and dynamic discounting programmes linked to buyer/supplier trade flows.",
      "ai": "Agents reconcile invoice, PO and goods-receipt data across buyer/supplier ERPs in real time to accelerate approval-to-funding cycles for receivables/payables finance programmes."
    },
    {
      "id": "trade-compliance-and-sanctions-screening",
      "name": "Trade Compliance & Sanctions Screening",
      "desc": "AML/sanctions screening of trade parties, goods and vessels; dual-use goods and embargo checks across trade transactions.",
      "ai": "Agents highlight red flags and disambiguate screened datasets against compliance filters, escalating true matches for investigator review rather than flooding teams with false positives."
    },
    {
      "id": "trade-finance-risk-and-limit-management",
      "name": "Trade Finance Risk & Limit Management",
      "desc": "Counterparty, country and bank-line risk assessment; trade limit setting and utilisation monitoring.",
      "ai": "Agent-assisted risk scoring supports real-time limit utilisation tracking across a global trade book, surfacing concentration risk that manual quarterly reviews would miss."
    }
  ],
  "wealth": [
    {
      "id": "client-onboarding-and-suitability-kyc",
      "name": "Client Onboarding & Suitability/KYC",
      "desc": "Account opening, risk-profiling questionnaires, suitability assessment and KYC/AML for wealth and investment management clients.",
      "ai": "Agentic onboarding accelerates client setup by roughly 50% (KPMG), assembling profile, risk-tolerance and KYC data into a single case file for advisor/compliance sign-off."
    },
    {
      "id": "financial-planning-and-goals-based-advice",
      "name": "Financial Planning & Goals-Based Advice",
      "desc": "Holistic financial planning across investments, tax, retirement and estate needs, tailored to client goals and life events.",
      "ai": "Agents continuously update holistic client profiles with market data, tax-law changes and life events, then generate scenario-based planning recommendations for the advisor to evaluate and personalise — not replace."
    },
    {
      "id": "portfolio-management-and-discretionary-advisory-investing",
      "name": "Portfolio Management & Discretionary/Advisory Investing",
      "desc": "Model portfolio construction, discretionary mandate management, and advisory recommendations aligned to client risk/return objectives.",
      "ai": "Agents scale oversight of portfolios across hundreds/thousands of clients, monitoring drift and triggering rebalancing proposals while flagging exceptions for human review when confidence is low — investment decisions themselves remain advisor-owned."
    },
    {
      "id": "trading-rebalancing-and-execution",
      "name": "Trading, Rebalancing & Execution",
      "desc": "Order generation, trade execution, tax-loss harvesting and rebalancing across client accounts.",
      "ai": "Threshold-based agents detect portfolio drift and prepare rebalancing trade proposals automatically, though firms like Goldman Sachs, BNY and JPMorgan are deliberately deploying agents in operations before client-facing trading decisions given regulatory/reputational risk."
    },
    {
      "id": "investment-research-and-market-intelligence",
      "name": "Investment Research & Market Intelligence",
      "desc": "Market/security research synthesis, model updates, and research distribution to advisors and clients.",
      "ai": "Enterprise AI search/RAG agents ground research answers in verified internal repositories with citations — Morgan Stanley's assistant lifted advisor document-access rates from 20% to 80%."
    },
    {
      "id": "client-reporting-and-performance-analytics",
      "name": "Client Reporting & Performance Analytics",
      "desc": "Performance reporting, statements, fee disclosures and portfolio analytics delivered to clients and advisors.",
      "ai": "Agents auto-draft meeting notes, performance summaries and follow-up actions from client interactions, a proven back-office/desktop win already live at multiple major wealth managers without incident."
    },
    {
      "id": "estate-trust-and-wealth-transfer-services",
      "name": "Estate, Trust & Wealth Transfer Services",
      "desc": "Estate planning coordination, trust administration, and generational wealth-transfer advisory.",
      "ai": "With an estimated $124 trillion in wealth transferring through 2048 (Cerulli), agents that track beneficiary, trust and estate documentation at scale help advisors manage transfer complexity without proportional headcount growth."
    }
  ],
  "capmkt": [
    {
      "id": "sales-and-trading-equities-fx-rates-credit",
      "name": "Sales & Trading (Equities, FX, Rates, Credit)",
      "desc": "Market-making, execution and flow trading across asset classes for institutional clients.",
      "ai": "AI-driven execution optimisation improves realised prices by up to 25bps on large block trades via smarter order-slicing, while algo-wheel adoption has climbed to 42% among large managers (McKinsey/Broadridge, 2026)."
    },
    {
      "id": "trade-processing-clearing-and-settlement",
      "name": "Trade Processing, Clearing & Settlement",
      "desc": "Post-trade matching, confirmation, clearing and settlement across CCPs, CSDs and custodians.",
      "ai": "Agentic workflows automate matching across custodians, clearing houses and internal ledgers, cutting settlement-break rates by ~35% (Forrester) — increasingly urgent as markets move to T+1 and toward 24/5 trading."
    },
    {
      "id": "custody-and-investment-operations",
      "name": "Custody & Investment Operations",
      "desc": "Safekeeping of institutional assets, corporate actions processing, asset servicing, reconciliation and fund accounting/NAV support.",
      "ai": "Autonomous agents now handle reconciliations, post-trade matching, anomaly detection and asset-servicing tasks at scale; Broadridge's May 2026 production rollout reports up to 30% day-one operational cost reduction across capital-markets/wealth workflows."
    },
    {
      "id": "digital-assets-and-tokenised-securities",
      "name": "Digital Assets & Tokenised Securities",
      "desc": "Issuance, trading, custody and settlement of tokenised securities and other on-chain real-world assets.",
      "ai": "2026 is the year tokenisation moved from pilot to production — NYSE now trades tokenised securities on the same order book as conventional shares (same CUSIP, T+1/DTC settlement), and the SEC has confirmed tokenisation doesn't change an asset's legal character, though full Reg-Crypto rulemaking may take up to 18 months."
    },
    {
      "id": "research-and-analytics",
      "name": "Research & Analytics",
      "desc": "Equity/credit/macro research production, model updates and distribution to trading desks and clients.",
      "ai": "AI-assisted research workflows can triple analyst output on earnings and filings review (IDC), extending securities coverage without proportional headcount growth."
    },
    {
      "id": "market-and-trading-risk-management",
      "name": "Market & Trading Risk Management",
      "desc": "VaR, stress testing and real-time market-risk monitoring across trading books.",
      "ai": "Real-time agents recalculate VaR and stress scenarios continuously as market conditions shift, rather than on a batch/end-of-day cycle."
    },
    {
      "id": "counterparty-credit-risk-ccr-and-margining",
      "name": "Counterparty Credit Risk (CCR) & Margining",
      "desc": "Exposure-at-default, CVA, netting and collateral/margin management (ISDA/CSA) for OTC derivatives and securities-financing counterparties.",
      "ai": "Agents continuously monitor counterparty exposure alongside CDS spreads, financial filings and geopolitical/sanctions signals, dynamically recalibrating exposure thresholds as volatility spikes or new counterparty data arrives rather than on a periodic review cycle."
    },
    {
      "id": "trade-surveillance-and-market-abuse-monitoring",
      "name": "Trade Surveillance & Market Abuse Monitoring",
      "desc": "Detection of market abuse, insider dealing, spoofing and layering across order flow, messaging and position data.",
      "ai": "Behavioural-monitoring agents analyse order flow, messaging patterns and position changes simultaneously, cutting false-positive alert rates by ~60% versus legacy rule-based surveillance and reducing analyst alert fatigue."
    },
    {
      "id": "regulatory-trade-and-transaction-reporting",
      "name": "Regulatory Trade & Transaction Reporting",
      "desc": "MiFID II, Dodd-Frank, EMIR and other transaction-reporting obligations across trading activity.",
      "ai": "Agents map transaction data to MiFID II/Dodd-Frank/EMIR schemas using rule engines plus LLM-based validation, reducing manual report preparation and audit remediation costs."
    }
  ],
  "am": [
    {
      "id": "investment-strategy-research-and-portfolio-construction",
      "name": "Investment Strategy, Research & Portfolio Construction",
      "desc": "Asset allocation, security selection and portfolio construction across public and private market strategies.",
      "ai": "91% of asset managers are already using or planning AI within investment strategy/research (Mercer), with agentic research assistants tripling analyst coverage capacity without headcount growth."
    },
    {
      "id": "fund-accounting-valuation-and-nav-calculation",
      "name": "Fund Accounting, Valuation & NAV Calculation",
      "desc": "Daily NAV calculation, pricing, valuation reconciliation across custodians and fund structures.",
      "ai": "Agents automate multi-source data ingestion, reconcile pricing breaks in real time and detect NAV anomalies before they hit the daily cycle — reducing cut-off pressure across fund accounting."
    },
    {
      "id": "fund-investment-operations-and-custody-oversight",
      "name": "Fund Investment Operations & Custody Oversight",
      "desc": "Oversight of custodian/depositary relationships, transaction/settlement reconciliation, corporate actions processing and asset-servicing across fund structures.",
      "ai": "Investment-ops agents coordinate fund accounting, reconciliations, corporate actions and reporting end to end — BCG estimates agentic workflows can lift capacity 55-65% and cut operational costs ~40% in this function."
    },
    {
      "id": "transfer-agency-and-investor-servicing",
      "name": "Transfer Agency & Investor Servicing",
      "desc": "Investor onboarding, subscriptions/redemptions processing, register maintenance, LP/investor communications and reporting.",
      "ai": "Agents accelerate onboarding via automated document validation, ID checks and sanctions screening, and draft LP responses/capital-call notices for manager review — institutional allocators now routinely ask managers what % of investor servicing is automated in due diligence."
    },
    {
      "id": "private-markets-fund-operations-capital-calls-and-waterfalls",
      "name": "Private Markets Fund Operations (Capital Calls & Waterfalls)",
      "desc": "Capital call processing, distribution waterfall calculation/validation, and cap table management for private equity/credit/VC funds.",
      "ai": "Agents process capital calls, interpret unstructured LPA/side-letter documents, and calculate and validate waterfall distributions autonomously, with GPs reporting material time savings on LP reporting alone."
    },
    {
      "id": "tokenised-fund-structures-and-digital-asset-servicing",
      "name": "Tokenised Fund Structures & Digital Asset Servicing",
      "desc": "Issuance and servicing of tokenised fund units/RWAs, on-chain NAV/ownership records and settlement for digital fund structures.",
      "ai": "Major managers (e.g. BlackRock's BUIDL, Franklin Templeton/Ondo) are now running tokenised funds live on-chain; agents built for this space read and act on onchain transactions directly, turning blockchain activity into structured fund-accounting records."
    },
    {
      "id": "risk-compliance-and-regulatory-filings-fund-level",
      "name": "Risk, Compliance & Regulatory Filings (Fund Level)",
      "desc": "Investment-restriction/mandate compliance monitoring, regulatory filings (ADV, Form D, blue sky) and fund-level AML/KYC oversight.",
      "ai": "Compliance agents handle blue-sky filings, Form D and ADV updates plus ongoing KYC/AML monitoring, while custodian-side agents flag investment-restriction breaches from transaction/settlement data automatically."
    },
    {
      "id": "distribution-and-client-reporting",
      "name": "Distribution & Client Reporting",
      "desc": "Product distribution to institutional/wholesale/retail channels and client/board-level performance and holdings reporting.",
      "ai": "Agentic reporting pipelines assemble performance, exposure and compliance data into client-ready packs automatically, echoing the reporting-agent pattern already live in wealth and capital markets."
    }
  ],
  "payments": [
    {
      "id": "domestic-payment-processing-and-clearing",
      "name": "Domestic Payment Processing & Clearing",
      "desc": "ACH, RTGS, cheque and standing-order clearing and settlement across domestic payment schemes.",
      "ai": "Agentic compliance embeds fraud, sanctions and risk-rule logic directly into transaction flows at network scale, moving screening from a post-hoc check to a real-time part of the clearing process itself."
    },
    {
      "id": "real-time-instant-payments",
      "name": "Real-Time / Instant Payments",
      "desc": "Instant payment rails (FedNow, RTP, Faster Payments, UPI-style schemes) requiring sub-second clearing and irrevocable settlement.",
      "ai": "Legacy batch fraud scoring (150-300ms) can't keep pace with instant rails; agent-orchestration architectures running specialised agents concurrently return composite risk decisions in 20-80ms, intervening before irreversible settlement rather than after."
    },
    {
      "id": "cross-border-payments-and-correspondent-banking",
      "name": "Cross-Border Payments & Correspondent Banking",
      "desc": "International wire transfers, correspondent banking relationships, currency conversion and Nostro/Vostro account management.",
      "ai": "Agents reconcile payment messages, sanctions data and correspondent confirmations across jurisdictions in real time, reducing the manual investigation load in cross-border payment exception handling."
    },
    {
      "id": "card-payment-processing-and-network-authorization",
      "name": "Card Payment Processing & Network Authorization",
      "desc": "Card-present/card-not-present transaction authorization, network interchange and settlement with card schemes.",
      "ai": "Card networks and PSPs already score transactions continuously in real time (87% of global FIs use AI/ML fraud detection); agentic layers extend this from scoring to autonomous approve/decline/step-up actions within strict guardrails."
    },
    {
      "id": "payment-fraud-detection-and-real-time-risk-scoring",
      "name": "Payment Fraud Detection & Real-Time Risk Scoring",
      "desc": "Transaction-level fraud scoring, anomaly detection and step-up authentication across payment channels.",
      "ai": "Agents connect transaction streams, device/login signals, behavioural history and case data continuously, recommending or initiating the next action rather than waiting for a static rule to trigger — critical as synthetic-identity fraud hits its 2026 tipping point."
    },
    {
      "id": "payment-sanctions-and-aml-screening",
      "name": "Payment Sanctions & AML Screening",
      "desc": "Real-time sanctions list screening, transaction monitoring and suspicious-activity flagging on payment flows.",
      "ai": "Real-time compliance-monitoring agents continuously evaluate transactions against sanctions/AML rules at network scale (e.g. Mastercard Decision Intelligence, Visa real-time risk scoring), replacing periodic batch reviews with continuous evaluation."
    },
    {
      "id": "payment-orchestration-routing-and-reconciliation",
      "name": "Payment Orchestration, Routing & Reconciliation",
      "desc": "Intelligent routing across payment rails/PSPs, exception handling and payment reconciliation across ledgers.",
      "ai": "Dynamic transaction routing and authorisation optimisation are now standard at large PSPs (Adyen, Stripe, Worldpay, Checkout.com); agentic reconciliation layers match payment records across systems automatically, escalating only true breaks."
    },
    {
      "id": "agentic-commerce-and-agent-to-agent-payments",
      "name": "Agentic Commerce & Agent-to-Agent Payments",
      "desc": "Emerging infrastructure enabling AI agents to initiate, authorise and settle payments on a person's or business's behalf.",
      "ai": "Tokenisation is becoming a prerequisite for agentic commerce (you can't hand an agent a raw card number); mandate-controlled agent payments, verifiable-claim authorisation standards, and agent-identity registries are emerging as the trust layer for this space in 2026, though fraud investigation itself is being rewritten from 'who clicked?' to 'who authorised the agent?'"
    },
    {
      "id": "card-scheme-and-network-compliance",
      "name": "Card Scheme & Network Compliance",
      "desc": "Compliance with card-network rules and mandates (Visa/Mastercard/Amex), PCI-DSS certification, BIN sponsorship obligations and interchange/network-fee compliance.",
      "ai": "As SWIFT-adjacent messaging and payment-card environments increasingly overlap (e.g. SWIFT CSCF Control 2.4A becoming mandatory in 2026), agents can map which systems fall into regulated scope, flag segmentation gaps between card and messaging environments, and build live evidence into a unified control register ahead of attestation cycles."
    },
    {
      "id": "payment-messaging-standards-and-swift-compliance",
      "name": "Payment Messaging Standards & SWIFT Compliance",
      "desc": "SWIFT Customer Security Programme (CSP) compliance, ISO 20022 (MX) message migration from legacy MT formats, and CBPR+ cross-border messaging obligations.",
      "ai": "With ~97% of cross-border instructions now on ISO 20022 and the November 2026 deadline rejecting unstructured postal addresses in CBPR+ payments, agentic AI parses camt.026/027/029 exception-and-investigation messages, auto-creates/updates cases, and suggests data repairs for sparse-to-rich message gaps — SWIFT's federated-learning fraud trials with 13 global banks also show roughly double the fraud-detection accuracy of siloed models once this structured data is available."
    },
    {
      "id": "card-issuance-and-program-management",
      "name": "Card Issuance & Program Management",
      "desc": "Issuer processing, BIN/program management, virtual card issuance and card personalisation for retail, corporate and fintech-partner programmes.",
      "ai": "Card-issuance infrastructure is extending to agent-native use cases — e.g. MoonPay's MoonAgents virtual Mastercard lets AI agents spend stablecoins directly from onchain wallets under a tripartite issuance agreement with a regulated principal member — pointing to program-management platforms increasingly needing agent-specific card products alongside human ones."
    },
    {
      "id": "digital-wallets-and-mobile-payments",
      "name": "Digital Wallets & Mobile Payments",
      "desc": "Wallet provisioning and tokenisation for mobile/digital wallets (Apple Pay, Google Pay, bank-branded wallets), contactless and in-app payment enablement.",
      "ai": "Wallets are evolving into an orchestration/identity layer carrying delegation logic (spend limits, merchant restrictions, risk flags) for AI agents acting on a user's behalf — Cloudflare's August 2026 Agent Wallets and Coinbase's Agentic Wallets are early examples, though request-level biometric verification for agent-initiated transactions remains an open KYC challenge."
    },
    {
      "id": "e-money-and-stored-value-instruments",
      "name": "E-Money & Stored Value Instruments",
      "desc": "E-money issuance, prepaid card programmes and stored-value account management under applicable e-money regulation.",
      "ai": "Stablecoin-backed prepaid cards (e.g. Pine Labs' 9-market rollout) are emerging as a bridge between traditional e-money/prepaid rails and stablecoin liquidity, requiring agentic reconciliation across on-chain and off-chain balances."
    },
    {
      "id": "cbdc-and-central-bank-digital-currency-readiness",
      "name": "CBDC & Central Bank Digital Currency Readiness",
      "desc": "Preparedness for central bank digital currency issuance, distribution and interoperability with existing payment rails.",
      "ai": "CBDCs are moving from pilot to production rails (e.g. Bank of Japan testing blockchain settlement for central bank reserves); programmable-CBDC proposals would let central banks embed smart-contract rules that AI payment agents operate under directly, and traditional Nostro/Vostro FX costs are increasingly being compared against emerging CBDC/stablecoin liquidity pools."
    }
  ],
  "risk": [
    {
      "id": "enterprise-credit-risk-management-and-rating-models",
      "name": "Enterprise Credit Risk Management & Rating Models",
      "desc": "Obligor-level credit risk assessment, internal rating models, portfolio-level credit risk aggregation across the whole bank (distinct from Capital Markets' counterparty credit risk).",
      "ai": "Multi-agent copilots pre-screen credit applications and flag anomalies while maintaining audit trails (Moody's Analytics), with human oversight centred on interpretation and governance rather than repetitive computation — model-development lifecycle agents now handle much of the process end-to-end under supervisory controllers, per SR 11-7/Basel III standards."
    },
    {
      "id": "ifrs9-cecl-provisioning-and-expected-credit-loss",
      "name": "IFRS9 / CECL Provisioning & Expected Credit Loss",
      "desc": "Expected credit loss modelling and provisioning under IFRS9/CECL, scenario weighting and staging of credit exposures.",
      "ai": "Agentic AI is being positioned as the next frontier for credit risk platforms (e.g. FIS Revenue Insight Next Gen), extending real-time analytics with drill-down capability into provisioning workflows that traditionally ran on periodic batch cycles."
    },
    {
      "id": "operational-risk-management-and-loss-event-reporting",
      "name": "Operational Risk Management & Loss Event Reporting",
      "desc": "Operational risk identification, loss-event capture, root-cause analysis and control-effectiveness monitoring.",
      "ai": "Agentic GRC systems can monitor controls continuously, collect evidence automatically, identify compliance/control gaps and trigger corrective-action workflows with minimal human intervention — the 'agentic compliance' pattern GRC platforms are converging on in 2026."
    },
    {
      "id": "model-risk-management-incl-ai-agentic-model-governance",
      "name": "Model Risk Management (incl. AI/Agentic Model Governance)",
      "desc": "Model validation, ongoing monitoring and governance across the bank's model inventory — increasingly including GenAI/agentic AI systems themselves.",
      "ai": "SR 26-2/OCC Bulletin 2026-13 explicitly place generative and agentic AI outside formal MRM scope while confirming existing risk principles still apply — meaning banks must extend model-risk governance to agentic systems via emerging frameworks (NIST AI RMF Agentic Profile, ISO 42001) even without agent-specific regulation yet in force."
    },
    {
      "id": "regulatory-compliance-monitoring-and-horizon-scanning",
      "name": "Regulatory Compliance Monitoring & Horizon Scanning",
      "desc": "Tracking regulatory change, mapping obligations to controls, and monitoring ongoing compliance across business lines.",
      "ai": "Agents continuously evaluate transactions and activities against compliance rules instead of periodic/batch reviews, integrating monitoring, explainability and audit trails into core architecture so compliance functions operate at the speed of modern digital systems."
    },
    {
      "id": "financial-crime-aml-kyc-enterprise-framework",
      "name": "Financial Crime — AML/KYC Enterprise Framework",
      "desc": "Enterprise-wide customer due diligence, beneficial-ownership identification, ongoing monitoring, sanctions/PEP screening and SAR filing (distinct from payment-specific real-time screening).",
      "ai": "Agentic AML has delivered a 90% reduction in onboarding time at one major institution, a 50% time reduction per AML investigation (EY), and 50-70% auto-population of SAR narratives (KPMG) — though up to 95% of legacy AML alerts remain false positives, which is precisely the bottleneck agentic investigation platforms target."
    },
    {
      "id": "conduct-risk-and-consumer-duty-monitoring",
      "name": "Conduct Risk & Consumer Duty Monitoring",
      "desc": "Monitoring of sales practices, product governance, complaints handling and consumer-outcome obligations (e.g. FCA Consumer Duty).",
      "ai": "Behavioural-monitoring agents built for lending/collections (vulnerability and financial-difficulty detection, human hand-off where regulation demands it) extend naturally to conduct-risk monitoring across other product lines and channels."
    },
    {
      "id": "enterprise-risk-appetite-stress-testing-and-capital-adequacy",
      "name": "Enterprise Risk Appetite, Stress Testing & Capital Adequacy",
      "desc": "Risk appetite framework, stress testing (CCAR/ICAAP-style), and capital adequacy assessment across the enterprise.",
      "ai": "Real-time risk agents recalculate stress scenarios continuously rather than on a periodic cycle (as already emerging in capital-markets VaR), a pattern extending toward enterprise-wide stress testing and capital planning as data infrastructure matures."
    },
    {
      "id": "regulatory-returns-and-reporting-prudential-tax-and-conduct",
      "name": "Regulatory Returns & Reporting (Prudential, Tax & Conduct)",
      "desc": "Statutory and supervisory reporting across regimes — BCBS/Basel III prudential returns (COREP/FINREP), tax information exchange (CRS/FATCA), depositor protection (FSCS single customer view), and conduct/competition remedies (FCA, CMA Open Banking/CMA9 requirements).",
      "ai": "Regulatory reporting platforms already automate COREP/FINREP/IFR/CRS/FATCA submissions by converting accounting, risk and exposure data into taxonomy-compliant outputs with built-in validation; agentic AI is now layering orchestration on top — Chartis/Regnology describe this as a shift from fragmented automation to a unified, intelligence-led capability linking front-office decisions directly to regulatory outcomes."
    }
  ],
  "treasury": [
    {
      "id": "cash-and-liquidity-forecasting",
      "name": "Cash & Liquidity Forecasting",
      "desc": "Forward-looking cash-position forecasting across entities, accounts and currencies for the bank's own balance sheet.",
      "ai": "AI accuracy on 13-week cash forecasting has crossed the threshold of being defensible to a board (Nilus); agentic systems now execute forecasting as a workflow rather than a static report, replacing the 'batch paradigm' of end-of-day snapshots with continuous, predictive updates."
    },
    {
      "id": "liquidity-risk-management-lcr-nsfr",
      "name": "Liquidity Risk Management (LCR/NSFR)",
      "desc": "Liquidity Coverage Ratio and Net Stable Funding Ratio monitoring, liquidity buffer management and regulatory liquidity reporting.",
      "ai": "Agentic liquidity towers continuously orchestrate data sourcing, normalisation, reconciliation, limit checks and scenario refreshes across legal entities and desks — moving liquidity risk answers from days to minutes with a defensible audit lineage (Opensee)."
    },
    {
      "id": "interest-rate-risk-in-the-banking-book-irrbb-and-balance-sheet-management",
      "name": "Interest Rate Risk in the Banking Book (IRRBB) & Balance Sheet Management",
      "desc": "Management of interest-rate risk in the banking book, balance-sheet structuring, gap analysis and net interest income sensitivity.",
      "ai": "The same continuous-monitoring/orchestration pattern used for liquidity risk (real-time scenario refresh, driver attribution, audit trail) is extending to IRRBB, replacing periodic ALCO-cycle analysis with always-on balance-sheet sensitivity tracking."
    },
    {
      "id": "funds-transfer-pricing-ftp",
      "name": "Funds Transfer Pricing (FTP)",
      "desc": "Internal transfer pricing of funding costs and liquidity value across business units and products.",
      "ai": "Agentic orchestration layers that already reconcile and aggregate treasury data across entities/accounts provide the real-time data foundation FTP models need to move from monthly/quarterly recalculation toward continuous internal pricing."
    },
    {
      "id": "wholesale-funding-and-debt-issuance",
      "name": "Wholesale Funding & Debt Issuance",
      "desc": "Management of wholesale funding programmes, senior/subordinated debt issuance, and funding-mix optimisation.",
      "ai": "Treasury platforms (Kyriba TAI, Ripple Treasury/GTreasury, Trovata, Nilus) now market agentic AI for autonomous liquidity decisions and real-time cash visibility, informing funding-mix and issuance-timing decisions with live rather than batch data."
    },
    {
      "id": "collateral-and-repo-management",
      "name": "Collateral & Repo Management",
      "desc": "Management of collateral pledged/received in repo and secured funding transactions, margining and collateral optimisation.",
      "ai": "Continuous liquidity-orchestration agents extend naturally to collateral optimisation — surfacing which assets to mobilise across a fragmented account/entity map in real time rather than via manual end-of-day allocation."
    },
    {
      "id": "treasury-fx-and-interest-rate-hedging",
      "name": "Treasury FX & Interest Rate Hedging",
      "desc": "Hedging of the bank's own structural FX and interest-rate exposures arising from the balance sheet.",
      "ai": "Agentic systems can move capital and execute hedging actions with millisecond precision once a goal (e.g. neutralise a currency gap) is set, though full agentic execution needs reversible controls given real money is being moved (a21.ai)."
    },
    {
      "id": "intraday-liquidity-and-nostro-vostro-management",
      "name": "Intraday Liquidity & Nostro/Vostro Management",
      "desc": "Intraday liquidity position monitoring and management of the bank's own Nostro/Vostro correspondent account network.",
      "ai": "Agentic AI monitors liquidity positions continuously and can surface emerging patterns (e.g. a subsidiary's payment terms drifting and opening a liquidity gap) before they become a funding problem, rather than being discovered at end-of-day reconciliation."
    }
  ],
  "pcpe": [
    {
      "id": "direct-lending-origination-and-underwriting",
      "name": "Direct Lending Origination & Underwriting",
      "desc": "Origination and underwriting of directly-negotiated private credit facilities to middle-market and sponsor-backed borrowers, bypassing traditional syndication.",
      "ai": "Origination agents track sponsor deal flow, relationship touchpoints and market maturity events, while decisioning agents make and document the credit call; agentic underwriting workflows are reducing per-loan processing costs 35-50% versus human-assisted AI in comparable lending contexts."
    },
    {
      "id": "subscription-line-capital-call-financing",
      "name": "Subscription Line / Capital Call Financing",
      "desc": "Revolving credit facilities secured by LP unfunded capital commitments, bridging the gap between a capital call and investor funding.",
      "ai": "92%+ of institutional funds now use subscription lines (94% of 2026 survey respondents closed one), and agentic platforms are extending to sub-line origination, verification and AI-driven investor-roster credit oversight — the 'upwards-looking' credit analysis banks already run at scale."
    },
    {
      "id": "nav-based-lending-and-fund-level-financing",
      "name": "NAV-Based Lending & Fund-Level Financing",
      "desc": "Credit facilities secured by a fund's portfolio of investments (NAV) rather than LP commitments, used for follow-on capital, portfolio-debt refinancing or GP-commitment financing.",
      "ai": "NAV lending has grown from a niche product to a ~$100bn market projected to reach ~$350bn by 2030; agentic covenant and portfolio-monitoring tools built for direct lending apply equally to NAV facilities, tracking borrowing-base/LTV mechanics against underlying portfolio-company performance in real time rather than at quarterly marks."
    },
    {
      "id": "borrower-and-portfolio-monitoring-covenant-compliance",
      "name": "Borrower & Portfolio Monitoring, Covenant Compliance",
      "desc": "Ongoing monitoring of borrower financial performance and covenant compliance across a private credit portfolio of 30-80+ borrowers with heterogeneous reporting formats.",
      "ai": "AI reads credit agreements and extracts every covenant/threshold, testing new data against them the week a monthly package arrives rather than waiting for quarterly review — addressing the 60-70% of analyst time historically spent on data compilation rather than credit judgment."
    },
    {
      "id": "gp-sponsor-coverage-and-deal-sourcing",
      "name": "GP/Sponsor Coverage & Deal Sourcing",
      "desc": "Relationship coverage of PE sponsors/GPs, tracking active deal flow, refinancing windows and new lending prospects across the sponsor universe.",
      "ai": "Origination agents monitor competitor-announced transactions and sponsor deal flow continuously, surfacing market-standard shifts (leverage points, pricing) relevant to both new origination strategy and existing portfolio risk assessment."
    },
    {
      "id": "credit-committee-memo-and-investor-reporting",
      "name": "Credit Committee Memo & Investor Reporting",
      "desc": "Preparation of credit committee memos for new deals and periodic investor/LP reporting on fund and portfolio-company performance.",
      "ai": "Agents draft investment-committee memo sections and LP report data directly from underlying deal/portfolio data — the credit committee memo is the most time-intensive document in direct lending, and this is one of six categories of AI agents already generating measurable value for private credit teams."
    },
    {
      "id": "gp-financing-and-structured-hybrid-fund-finance",
      "name": "GP Financing & Structured/Hybrid Fund Finance",
      "desc": "Financing GP co-invest and cross-fund commitments, plus emerging hybrid structures (CFOs, single-asset NAV, back-leverage) that combine subscription-line and NAV mechanics.",
      "ai": "GP financing is emerging as a standalone product line as more lenders treat it separately from subscription/NAV facilities; banks are bundling NAV facilities into asset-backed securities (Moody's), a structuring-intensive area where agentic document analysis of complex intercreditor arrangements adds the most value."
    }
  ]
};

export const MATURITY_VALUES = ["High", "Medium", "Low"] as const;
export type Maturity = typeof MATURITY_VALUES[number];

export const HORIZON_VALUES = ["Near-term", "Mid-term", "Long-term"] as const;
export type Horizon = typeof HORIZON_VALUES[number];

export function isValidCapability(domainId: string, capabilityId: string): boolean {
  const caps = CAPABILITIES[domainId];
  if (!caps) return false;
  return caps.some((c) => c.id === capabilityId);
}

export function isValidDomain(domainId: string): boolean {
  return DOMAINS.some((d) => d.id === domainId);
}
