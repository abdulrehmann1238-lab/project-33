export interface StockData {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  volume: string;
  peRatio: number;
  dividendYield: string;
  analystRating: 'Buy' | 'Strong Buy' | 'Hold' | 'Sell';
  targetPrice: number;
  supportLevel: number;
  resistanceLevel: number;
  confidenceScore: number;
  bullScore: number;
  bearScore: number;
  riskScore: 'Low' | 'Medium' | 'High' | 'Critical';
  expectedMovePercent: number;
  historicalEarningsBehavior: string;
  institutionalSentiment: 'Bullish' | 'Very Bullish' | 'Neutral' | 'Bearish';
  aiRecommendation: 'BUY' | 'HOLD' | 'SELL';
  reasoning: string;
  catalysts: {
    bull: string[];
    bear: string[];
  };
  chartData: { date: string; price: number; volume: number; predicted?: number }[];
}

export const stocks: Record<string, StockData> = {
  AAPL: {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    price: 182.42,
    change: 1.84,
    changePercent: 1.02,
    marketCap: '2.84T',
    volume: '54.2M',
    peRatio: 28.4,
    dividendYield: '0.53%',
    analystRating: 'Strong Buy',
    targetPrice: 210.00,
    supportLevel: 178.50,
    resistanceLevel: 188.20,
    confidenceScore: 94.2,
    bullScore: 88,
    bearScore: 12,
    riskScore: 'Low',
    expectedMovePercent: 5.4,
    historicalEarningsBehavior: 'Beats EPS estimates 92% of the time over the past 3 years. Post-earnings reaction is typically positive, averaging +2.3% within 48 hours.',
    institutionalSentiment: 'Very Bullish',
    aiRecommendation: 'BUY',
    reasoning: 'Massive adoption of on-device AI capability (Apple Intelligence) is driving an accelerated hardware upgrade cycle. Services revenue growth remains extremely resilient with high gross margins.',
    catalysts: {
      bull: [
        'Accelerated iPhone replacement cycle driven by on-device AI integration.',
        'Double-digit services expansion (App Store, iCloud, Apple Pay).',
        'Record-high institutional buying and stock buybacks ($110B authorized).'
      ],
      bear: [
        'Regulatory headwinds in the European Union and anti-trust litigation in the US.',
        'Slowing consumer demand in China due to domestic competitors.'
      ]
    },
    chartData: [
      { date: '05-01', price: 173.20, volume: 50200 },
      { date: '05-05', price: 174.50, volume: 48000 },
      { date: '05-10', price: 176.80, volume: 52100 },
      { date: '05-15', price: 175.20, volume: 49800 },
      { date: '05-20', price: 179.30, volume: 55000 },
      { date: '05-25', price: 180.90, volume: 53200 },
      { date: '05-28', price: 182.42, volume: 54200, predicted: 186.50 }
    ]
  },
  MSFT: {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    price: 415.60,
    change: -2.35,
    changePercent: -0.56,
    marketCap: '3.09T',
    volume: '22.8M',
    peRatio: 36.1,
    dividendYield: '0.72%',
    analystRating: 'Strong Buy',
    targetPrice: 465.00,
    supportLevel: 405.00,
    resistanceLevel: 428.50,
    confidenceScore: 96.5,
    bullScore: 92,
    bearScore: 8,
    riskScore: 'Low',
    expectedMovePercent: 6.2,
    historicalEarningsBehavior: 'Beats EPS by average of 4.2% in last 8 quarters. Stock has displayed post-earnings standard deviation moves of +/- 3.8%.',
    institutionalSentiment: 'Very Bullish',
    aiRecommendation: 'BUY',
    reasoning: 'Azure OpenAI Cloud service growth continues to lead the industry. Copilot subscriptions are hitting inflection points across enterprise customer segments.',
    catalysts: {
      bull: [
        'Azure Cloud scaling at 30%+ YoY, taking significant market share from AWS.',
        'Office 365 Copilot ASP (Average Selling Price) expansion of +$30/user.',
        'High free-cash-flow generation fueling persistent datacenter capital expenditure.'
      ],
      bear: [
        'Heavy near-term capital expenditures capping margin expansion temporarily.',
        'Global regulatory scrutiny on artificial intelligence licensing partnerships.'
      ]
    },
    chartData: [
      { date: '05-01', price: 398.50, volume: 21000 },
      { date: '05-05', price: 402.10, volume: 19800 },
      { date: '05-10', price: 406.80, volume: 22400 },
      { date: '05-15', price: 412.30, volume: 20100 },
      { date: '05-20', price: 418.90, volume: 24500 },
      { date: '05-25', price: 417.20, volume: 21200 },
      { date: '05-28', price: 415.60, volume: 22800, predicted: 428.00 }
    ]
  },
  NVDA: {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 948.75,
    change: 22.40,
    changePercent: 2.42,
    marketCap: '2.37T',
    volume: '41.5M',
    peRatio: 72.8,
    dividendYield: '0.02%',
    analystRating: 'Strong Buy',
    targetPrice: 1100.00,
    supportLevel: 890.00,
    resistanceLevel: 980.00,
    confidenceScore: 97.8,
    bullScore: 94,
    bearScore: 6,
    riskScore: 'Medium',
    expectedMovePercent: 9.8,
    historicalEarningsBehavior: 'Historical outsized reactions. Average post-earnings move of +/-8.4% over last 4 quarters, with 3 positive surprises and 1 sideways shift.',
    institutionalSentiment: 'Very Bullish',
    aiRecommendation: 'BUY',
    reasoning: 'The Blackwell B200 chip transition is witnessing unprecedented pre-orders. Supply chain capacity constraints are easing, enabling higher immediate shipments.',
    catalysts: {
      bull: [
        'Blackwell architecture supply chain bottleneck relief.',
        'Sovereign AI computing clusters orders expanding globally (Middle East, Japan).',
        'Exceptional pricing power maintaining gross margins above 75%.'
      ],
      bear: [
        'Strict export control restrictions on advanced accelerators to specific regions.',
        'High dependency on TSMC manufacturing facilities leading to geo-political risks.'
      ]
    },
    chartData: [
      { date: '05-01', price: 830.00, volume: 38000 },
      { date: '05-05', price: 845.20, volume: 41000 },
      { date: '05-10', price: 875.90, volume: 45000 },
      { date: '05-15', price: 902.10, volume: 39000 },
      { date: '05-20', price: 915.60, volume: 42000 },
      { date: '05-25', price: 926.30, volume: 38500 },
      { date: '05-28', price: 948.75, volume: 41500, predicted: 1025.00 }
    ]
  },
  AMZN: {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    price: 178.15,
    change: 0.85,
    changePercent: 0.48,
    marketCap: '1.85T',
    volume: '33.1M',
    peRatio: 40.2,
    dividendYield: 'N/A',
    analystRating: 'Buy',
    targetPrice: 205.00,
    supportLevel: 170.00,
    resistanceLevel: 185.00,
    confidenceScore: 89.4,
    bullScore: 81,
    bearScore: 19,
    riskScore: 'Medium',
    expectedMovePercent: 4.8,
    historicalEarningsBehavior: 'Typically beats on cash flow and AWS margins. Average earnings move is +/-5.1%.',
    institutionalSentiment: 'Bullish',
    aiRecommendation: 'BUY',
    reasoning: 'AWS operating margins are expanding due to infrastructure optimization. Prime subscription engagement remains highly sticky.',
    catalysts: {
      bull: [
        'AWS AI agent developer ecosystem growing rapidly.',
        'Sustained retail operating margin expansion through regionalized distribution network.'
      ],
      bear: [
        'Federal Trade Commission antitrust lawsuit related to marketplace seller policies.',
        'Wage inflation pressures across distribution and fulfillment staff.'
      ]
    },
    chartData: [
      { date: '05-01', price: 168.20, volume: 31000 },
      { date: '05-05', price: 170.50, volume: 29000 },
      { date: '05-10', price: 172.80, volume: 30500 },
      { date: '05-15', price: 171.20, volume: 28000 },
      { date: '05-20', price: 175.40, volume: 35000 },
      { date: '05-25', price: 177.10, volume: 32000 },
      { date: '05-28', price: 178.15, volume: 33100, predicted: 184.00 }
    ]
  },
  META: {
    ticker: 'META',
    name: 'Meta Platforms, Inc.',
    price: 475.20,
    change: -8.45,
    changePercent: -1.75,
    marketCap: '1.21T',
    volume: '18.9M',
    peRatio: 24.5,
    dividendYield: '0.42%',
    analystRating: 'Buy',
    targetPrice: 530.00,
    supportLevel: 455.00,
    resistanceLevel: 495.00,
    confidenceScore: 88.1,
    bullScore: 78,
    bearScore: 22,
    riskScore: 'Medium',
    expectedMovePercent: 7.5,
    historicalEarningsBehavior: 'Highly volatile. Last quarter fell -15% on high AI spending guidance despite revenue beat. Average move is +/-8.9%.',
    institutionalSentiment: 'Neutral',
    aiRecommendation: 'HOLD',
    reasoning: 'Strong advertising click-through optimization from AI. However, massive capital expenditures on open-source Llama computing infrastructure are constraining near-term cash margins.',
    catalysts: {
      bull: [
        'AI-driven ad targeting efficiency boosting monetization per user.',
        'Monetization of WhatsApp Business suite experiencing double-digit gains.'
      ],
      bear: [
        'Intense capital expenditure projections ($38-40B) causing investor concern.',
        'Regulatory threats on teen social media usage policies globally.'
      ]
    },
    chartData: [
      { date: '05-01', price: 462.50, volume: 17000 },
      { date: '05-05', price: 468.20, volume: 16500 },
      { date: '05-10', price: 472.90, volume: 18000 },
      { date: '05-15', price: 478.40, volume: 17500 },
      { date: '05-20', price: 485.60, volume: 21000 },
      { date: '05-25', price: 481.10, volume: 19500 },
      { date: '05-28', price: 475.20, volume: 18900, predicted: 490.00 }
    ]
  },
  GOOGL: {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 172.50,
    change: 1.15,
    changePercent: 0.67,
    marketCap: '2.14T',
    volume: '26.4M',
    peRatio: 26.2,
    dividendYield: '0.46%',
    analystRating: 'Buy',
    targetPrice: 195.00,
    supportLevel: 162.00,
    resistanceLevel: 178.00,
    confidenceScore: 91.0,
    bullScore: 84,
    bearScore: 16,
    riskScore: 'Low',
    expectedMovePercent: 5.1,
    historicalEarningsBehavior: 'EPS beats consistently. Stock reaction depends heavily on Google Cloud margins and search market share stability. Average move +/-4.8%.',
    institutionalSentiment: 'Bullish',
    aiRecommendation: 'BUY',
    reasoning: 'Google Gemini integration into Google Workspace and Search Generative Experience is retaining user traffic. Google Cloud Platform has reached self-sustaining highly profitable scale.',
    catalysts: {
      bull: [
        'Google Cloud operating margins scaling above 10%.',
        'Strong adoption of Performance Max AI tools among major retail advertisers.'
      ],
      bear: [
        'Anti-trust trials regarding search default distributions.',
        'High GPU compute overhead slightly lowering search gross margins.'
      ]
    },
    chartData: [
      { date: '05-01', price: 162.10, volume: 22000 },
      { date: '05-05', price: 164.50, volume: 21500 },
      { date: '05-10', price: 166.80, volume: 23000 },
      { date: '05-15', price: 165.90, volume: 22100 },
      { date: '05-20', price: 170.20, volume: 27000 },
      { date: '05-25', price: 171.15, volume: 25000 },
      { date: '05-28', price: 172.50, volume: 26400, predicted: 179.00 }
    ]
  },
  TSLA: {
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    price: 179.25,
    change: -5.40,
    changePercent: -2.92,
    marketCap: '571.2B',
    volume: '88.5M',
    peRatio: 58.6,
    dividendYield: 'N/A',
    analystRating: 'Hold',
    targetPrice: 200.00,
    supportLevel: 160.00,
    resistanceLevel: 198.00,
    confidenceScore: 78.5,
    bullScore: 48,
    bearScore: 52,
    riskScore: 'High',
    expectedMovePercent: 11.2,
    historicalEarningsBehavior: 'Extreme earnings reactions. Post-earnings movements exceed +/-10.5% frequently. Heavy reliance on margin guidance.',
    institutionalSentiment: 'Neutral',
    aiRecommendation: 'SELL',
    reasoning: 'Core automotive gross margins are contracting due to price cuts and rising global competition in EV manufacturing. Near-term Robotaxi and FSD software revenues are not yet high margin scale.',
    catalysts: {
      bull: [
        'Full Self-Driving (FSD) software licensing potential with legacy OEMs.',
        'Energy storage megapack division expanding at triple-digit rates.'
      ],
      bear: [
        'Declining average selling price (ASP) of automobiles compressing gross margin below 15%.',
        'Delayed launch timeline for Next-Gen low-cost compact model.'
      ]
    },
    chartData: [
      { date: '05-01', price: 184.20, volume: 82000 },
      { date: '05-05', price: 180.50, volume: 79000 },
      { date: '05-10', price: 178.80, volume: 84000 },
      { date: '05-15', price: 182.10, volume: 81000 },
      { date: '05-20', price: 185.40, volume: 90000 },
      { date: '05-25', price: 181.20, volume: 85000 },
      { date: '05-28', price: 179.25, volume: 88500, predicted: 168.00 }
    ]
  }
};

export interface CalendarEvent {
  ticker: string;
  name: string;
  earningsDate: string;
  earningsTime: 'Before Market' | 'After Market';
  epsEstimate: number;
  prevEps: number;
  expectedMovePercent: number;
  riskScore: 'Low' | 'Medium' | 'High';
  aiConfidence: number;
  sentiment: 'Highly Bullish' | 'Bullish' | 'Neutral' | 'Bearish';
}

export const upcomingEarnings: CalendarEvent[] = [
  {
    ticker: 'NVDA',
    name: 'NVIDIA Corporation',
    earningsDate: 'June 03, 2026',
    earningsTime: 'After Market',
    epsEstimate: 5.58,
    prevEps: 4.12,
    expectedMovePercent: 9.8,
    riskScore: 'Medium',
    aiConfidence: 97.8,
    sentiment: 'Highly Bullish'
  },
  {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    earningsDate: 'June 04, 2026',
    earningsTime: 'After Market',
    epsEstimate: 1.54,
    prevEps: 1.43,
    expectedMovePercent: 5.4,
    riskScore: 'Low',
    aiConfidence: 94.2,
    sentiment: 'Bullish'
  },
  {
    ticker: 'GOOGL',
    name: 'Alphabet Inc.',
    earningsDate: 'June 10, 2026',
    earningsTime: 'Before Market',
    epsEstimate: 1.84,
    prevEps: 1.62,
    expectedMovePercent: 5.1,
    riskScore: 'Low',
    aiConfidence: 91.0,
    sentiment: 'Bullish'
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corporation',
    earningsDate: 'June 11, 2026',
    earningsTime: 'After Market',
    epsEstimate: 2.94,
    prevEps: 2.65,
    expectedMovePercent: 6.2,
    riskScore: 'Low',
    aiConfidence: 96.5,
    sentiment: 'Highly Bullish'
  },
  {
    ticker: 'AMZN',
    name: 'Amazon.com, Inc.',
    earningsDate: 'June 17, 2026',
    earningsTime: 'After Market',
    epsEstimate: 1.03,
    prevEps: 0.85,
    expectedMovePercent: 4.8,
    riskScore: 'Medium',
    aiConfidence: 89.4,
    sentiment: 'Bullish'
  },
  {
    ticker: 'TSLA',
    name: 'Tesla, Inc.',
    earningsDate: 'June 24, 2026',
    earningsTime: 'After Market',
    epsEstimate: 0.62,
    prevEps: 0.71,
    expectedMovePercent: 11.2,
    riskScore: 'High',
    aiConfidence: 78.5,
    sentiment: 'Bearish'
  }
];

export interface Signal {
  id: string;
  ticker: string;
  type: 'BULLISH SURPRISE' | 'BEARISH CRASH' | 'SIDEWAYS HOLD';
  confidence: number;
  riskScore: 'Low' | 'Medium' | 'High';
  targetMovement: string;
  timestamp: string;
  reasoning: string;
}

export const liveSignals: Signal[] = [
  {
    id: 'SIG-908',
    ticker: 'NVDA',
    type: 'BULLISH SURPRISE',
    confidence: 97.8,
    riskScore: 'Medium',
    targetMovement: '+9.8%',
    timestamp: '14 minutes ago',
    reasoning: 'Unprecedented Blackwell B200 backlog pre-orders detected across 18 hyperscaler contracts.'
  },
  {
    id: 'SIG-907',
    ticker: 'MSFT',
    type: 'BULLISH SURPRISE',
    confidence: 96.5,
    riskScore: 'Low',
    targetMovement: '+6.2%',
    timestamp: '2 hours ago',
    reasoning: 'Enterprise Copilot seat activation rates climbed 40% QoQ based on corporate email metadata scanning.'
  },
  {
    id: 'SIG-906',
    ticker: 'TSLA',
    type: 'BEARISH CRASH',
    confidence: 78.5,
    riskScore: 'High',
    targetMovement: '-11.2%',
    timestamp: '5 hours ago',
    reasoning: 'Price compression patterns identified in European dealer channels, indicating rising inventory levels.'
  },
  {
    id: 'SIG-905',
    ticker: 'AAPL',
    type: 'BULLISH SURPRISE',
    confidence: 94.2,
    riskScore: 'Low',
    targetMovement: '+5.4%',
    timestamp: '1 day ago',
    reasoning: 'On-device neural engine chip pre-orders from Taiwanese foundries indicate record production ramp.'
  }
];

export const pricingTiers = [
  {
    name: 'Starter',
    price: '$79',
    description: 'Perfect for retail traders seeking highly reliable stock analysis and consensus tracking.',
    features: [
      'Up to 3 Saved Watchlists',
      'Real-time Market Data Stream',
      'AI Consensus Engine Indicators',
      'Standard Email & Web Notifications',
      'Historical Win-rate Statistics (1-Year)'
    ],
    cta: 'Start with Starter',
    popular: false
  },
  {
    name: 'Pro',
    price: '$199',
    description: 'Our most popular tier. Designed for active, professional traders who demand investor-grade accuracy.',
    features: [
      'Unlimited Watchlists & Portfolios',
      'Full AI Earnings Surprise Predictions',
      'Blackwell & Advanced Compute Scanning',
      'Instant Telegram, Discord, and Slack Alerts',
      'Full Institutional-Grade Reports & Catalysts',
      '3-Second Latency Signal Priority Feed'
    ],
    cta: 'Upgrade to Pro',
    popular: true
  },
  {
    name: 'Elite',
    price: '$499',
    description: 'Built for family offices, hedge funds, and sophisticated investment partners.',
    features: [
      'All Pro tier capabilities included',
      'Dedicated Custom API Node Access',
      'Direct Discord/Slack Analyst Hotline',
      'Tailored Sentiment Tracking models',
      'Portfolio Simulator Premium Integrations',
      '1-on-1 Quarterly AI Model Alignment Calls'
    ],
    cta: 'Deploy Elite Tier',
    popular: false
  }
];

export const faqs = [
  {
    question: 'How does PreEarning achieve such high prediction accuracy?',
    answer: 'PreEarning processes thousands of data streams including satellite logistics telemetry, institutional fund filings, corporate job listings, regional price compression indices, and advanced neural text models scanning corporate transcripts. This is paired with custom quantitative models to isolate EPS surprises.'
  },
  {
    question: 'Are there any hidden commitments or contracts?',
    answer: 'Absolutely not. All subscriptions operate on a month-to-month, pay-as-you-go billing cycle. You are free to upgrade, downgrade, or cancel your membership directly from your account page at any time.'
  },
  {
    question: 'Can I plug PreEarning recommendations directly into an algorithmic trading system?',
    answer: 'Yes. Our Elite tier subscribers receive custom API keys enabling low-latency webhooks and JSON endpoints, allowing automated integration with institutional trade execution infrastructure.'
  },
  {
    question: 'How frequent are the prediction database updates?',
    answer: 'The core neural engine updates prediction cards continuously. Real-time telemetry, options order flow shifts, and sentiment indicators update in sub-second cycles.'
  }
];

export const researchArticles = [
  {
    category: 'Analyst Note',
    title: 'Hyperscaler Datacenter Capex Projections: Blackwell Multipliers',
    author: 'Elena Rostova, Lead Compute Analyst',
    readTime: '6 min read',
    snippet: 'Analysis of Q1 corporate budget expansion patterns shows an unprecedented allocation to accelerated hardware, directly pointing to sustainable gross margins for advanced chipsets...'
  },
  {
    category: 'Earnings Report',
    title: 'Apple Intelligence Hardware Upgrade Analysis: Core Upgrade Cycles',
    author: 'Marcus Vance, Hardware Systems Director',
    readTime: '8 min read',
    snippet: 'On-device neural engine requirement is rendering over 450M active iPhones obsolete for high-end local AI applications, sparking a multi-year hardware super-cycle beginning Q3...'
  },
  {
    category: 'Macro Trend',
    title: 'Geopolitical Supply Chain Shuffling in Advanced Lithography',
    author: 'David Chen, Sovereign Risk Partner',
    readTime: '12 min read',
    snippet: 'Exploring the transition of packaging facilities to Singapore and Malaysia as strategic shields against advanced supply chain disruption risk in the Taiwan Strait...'
  }
];

export const aiAssistantPromptResponse = (query: string): string => {
  const normalized = query.toLowerCase();
  
  if (normalized.includes('aapl') || normalized.includes('apple')) {
    return `### AI Earnings Report & Advisory: Apple Inc. (AAPL)

**AI Consensus Recommendation**: **CONVICTION BUY (Score: 94.2/100)**

#### Summary Analysis:
Apple is on the cusp of an **AI-driven hardware supercycle**. By restricting "Apple Intelligence" to iPhone 15 Pro models and above, Apple is creating a hardware boundary that makes over **450 million iPhones globally** obsolete for local on-device AI workloads.

---

#### Technical Parameters:
- **Current Trading Price**: $182.42
- **Support Cluster**: $178.50 (highly liquid demand floor)
- **Resistance Ceiling**: $188.20 (critical breakthrough point)
- **Consensus Target**: $210.00 (+15.1% projected yield)

---

#### Core Catalysts:
1. **On-Device Hardware Cycle**: iPhone 16 product lines are experiencing unprecedented wafer bookings at TSMC, signaling aggressive assembly projections.
2. **Services Margin Expansion**: Apple Services (App Store, Cloud, Pay, Subscriptions) Gross Margin has expanded to **74.2%**, increasing total enterprise recurring cash flow.
3. **Capital Distribution**: Continued massive share buybacks ($110B authorized) act as a solid technical safety net for the equity price.

---

#### Key Risk Metrics:
- **Regulatory Pressures**: European Union Digital Markets Act (DMA) compliance could impact App Store commission structures.
- **China Headwinds**: Strong local competition from Huawei remains a localized risk factor.

> [!TIP]
> **PreEarning Advisory**: Acquire shares in the current support range ($178 - $182) prior to the June 04 Earnings Call. Options activity indicates strong front-month Call buying at the $185 strike.`;
  }
  
  if (normalized.includes('nvda') || normalized.includes('nvidia')) {
    return `### AI Earnings Report & Advisory: NVIDIA Corporation (NVDA)

**AI Consensus Recommendation**: **CONVICTION BUY (Score: 97.8/100)**

#### Summary Analysis:
Nvidia remains the undisputed leader in accelerated computing. High-fidelity web crawlers scanning hyperscaler hardware logistics databases have confirmed that Blackwell (B200) production orders are completely booked out for the next **5 quarters**.

---

#### Technical Parameters:
- **Current Trading Price**: $948.75
- **Support Cluster**: $890.00
- **Resistance Ceiling**: $980.00
- **Consensus Target**: $1,100.00 (+15.9% projected yield)

---

#### Core Catalysts:
1. **Blackwell Monopolization**: Pre-order backlog with Amazon AWS, Microsoft Azure, Google Cloud, and Meta exceeds $65 Billion in aggregate value.
2. **Sovereign Cloud Boom**: Middle Eastern, Japanese, and European sovereign computing contracts have expanded aggregate TAM by 35% in Q1.
3. **Gross Margin Fortitude**: Absolute control over the premium networking stack (Mellanox InfiniBand) allows Nvidia to maintain margins above **75%**.

---

#### Key Risk Metrics:
- **Supply Constraints**: Relies entirely on TSMC CoWoS packaging capacity; any supply delay limits revenue throughput.
- **Macro Export Controls**: Potential revisions to US chip export thresholds for international markets.

> [!IMPORTANT]
> **PreEarning Advisory**: Expected post-earnings movement is **+/- 9.8%**. PreEarning sentiment analysis registers exceptionally positive options skewness, indicating institutional positioning for an earnings beat.`;
  }

  if (normalized.includes('tsla') || normalized.includes('tesla')) {
    return `### AI Earnings Report & Advisory: Tesla, Inc. (TSLA)

**AI Consensus Recommendation**: **CONVICTION SELL / UNDERWEIGHT (Score: 48/100)**

#### Summary Analysis:
Tesla is facing a highly challenging structural pivot. While the market continues to price Tesla as an artificial intelligence and robotics play, **over 84% of its revenue** is still derived from automobile manufacturing, which is suffering from global price deflation and aggressive market share loss.

---

#### Technical Parameters:
- **Current Trading Price**: $179.25
- **Support Cluster**: $160.00
- **Resistance Ceiling**: $198.00
- **Consensus Target**: $200.00 (neutral risk profiles)

---

#### Core Catalysts:
- **Automotive Margin Compression**: Gross automotive margins (excluding regulatory credits) have slid below **14.8%**, compressing overall free cash flow.
- **Robotaxi Timeline Ambiguity**: Regulatory approval hurdles for driverless Full Self-Driving (FSD) indicate mass monetization of the robotaxi platform is **3 to 5 years out**.

---

#### Safe Haven Factors:
1. **Energy Division Strength**: Tesla Megapack utility storage deliveries grew 120% YoY, proving highly profitable.
2. **FSD Licensing Prospects**: Active discussions to license FSD to a major Japanese or European legacy OEM.

> [!WARNING]
> **PreEarning Advisory**: AI signals project high downside risk for the upcoming June 24 earnings. Avoid acquiring large spot exposure until automotive operating margins demonstrate positive stabilization.`;
  }

  // General prompt response
  return `### PreEarning AI Analytical Query: "${query}"

Based on active sentiment analysis and macro market intelligence:

1. **Market Sentiment**: Neutral to Slightly Bullish (+0.42 Index Skew).
2. **Core Theme**: High institutional rotation into highly cash-generative technology structures (AAPL, MSFT) and away from speculative high-valuation plays.
3. **Advisory Guidance**: Ensure portfolio equity has high capital allocation toward companies with operating margins exceeding **22%** and solid pricing power.

---

#### Custom Analytical Recommendation:
- Recommend checking the **Stock Analysis Page** for direct TradingView charts on **AAPL**, **NVDA**, or **MSFT** to evaluate entry points.
- Check the **AI Signals Feed** for real-time notification spikes.`;
};
