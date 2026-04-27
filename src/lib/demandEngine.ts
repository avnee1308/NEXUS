import { Order, Product, DemandInfo } from '../types';

// Diverse Reason Pools
const REASON_POOLS = {
  seasonal: {
    High: [
      "Experience seasonal peak demand for this category.",
      "Staple item for the current climatic conditions.",
      "High utility observed during recent seasonal shifts.",
      "Frequently purchased as a seasonal essential."
    ],
    Low: [
      "Not typically an active category for this season.",
      "Seasonal demand cycle is currently at its lowest point.",
      "Consumer interest historically dips during this period.",
      "Transitioning out of peak seasonal relevance."
    ],
    Medium: [
      "Maintains steady resonance across seasonal transitions.",
      "Stable utility regardless of minor weather variations.",
      "Consistent baseline interest during off-peak windows.",
      "Reliable performer during mid-season lulls."
    ]
  },
  behavioral: [
    "Often identified as an impulse purchase trigger.",
    "Commonly bundled with high-frequency essential products.",
    "Strong resonance observed among early-adopters.",
    "Trending specifically within the urban demographic.",
    "High repeat-purchase intent detected in customer feedback.",
    "Gaining traction through social media discovery loops.",
    "Perceived as a high-value gifting option currently.",
    "Increasingly favored for home-office lifestyle upgrades."
  ],
  market: [
    "Currently gaining visibility in major online marketplaces.",
    "Outperforming category competitors in recent search volume.",
    "Benefiting from broad shifts in consumer tech preferences.",
    "Facing saturated market conditions but maintaining core base.",
    "Market sentiment turning positive for this product niche.",
    "Influenced by broader industry trends in minimalist design.",
    "Price-point alignment is currently optimal for the market.",
    "Rising interest in sustainable and eco-conscious options."
  ],
  inventory: {
    High: [
      "Critical: Stock levels are lagging behind velocity.",
      "High turnover rate is stressing current inventory.",
      "Replenishment frequency failing to meet demand curve.",
      "Current stock buffers are nearing the safety threshold."
    ],
    Low: [
      "Inventory bloat detected relative to current traction.",
      "Excessive storage costs vs. slow liquidation speed.",
      "Stock age is increasing without corresponding sales.",
      "High availability but limited market penetration."
    ],
    Medium: [
      "Stock-to-sales ratio is currently optimized.",
      "Inventory flow aligns perfectly with demand patterns.",
      "Healthy restocking rhythm maintained this month.",
      "Inventory positioning is stable for the current volume."
    ]
  },
  festive: [
    "High demand observed during the festive shopping cycle.",
    "Popular choice for upcoming holiday gifting periods.",
    "Demand spikes correlated with regional festival calendars.",
    "Aligns with seasonal gifting traditions and rituals.",
    "Increased visibility during peak celebratory windows.",
    "Frequently featured in upcoming promotional events."
  ]
};

const getRandomArrayItems = (arr: string[], count: number): string[] => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const getSeasonalBoost = (category: string): number => {
  const currentMonth = new Date().getMonth(); // 0-11
  const isFestivalSeason = [9, 10, 11].includes(currentMonth);
  const isSummer = [3, 4, 5, 6].includes(currentMonth);
  const isMonsoon = [6, 7, 8].includes(currentMonth);

  if (isFestivalSeason) {
    if (['Electronics', 'Audio', 'Home Automation', 'Gifts'].includes(category)) return 1.5;
    return 1.2;
  }
  if (isSummer) {
    if (['Home Automation', 'Beverages', 'Appliances'].includes(category)) return 1.3;
    return 1.1;
  }
  if (isMonsoon) {
    if (['Accessories', 'Wellness'].includes(category)) return 1.2;
  }
  return 1.0;
};

export const forecastDemand = (
  product: Product,
  orders: Order[],
  currentStock: number
): DemandInfo => {
  const productOrders = orders.filter(o => o.productId === product.id);
  const now = new Date();
  const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const prev7Days = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  const recentCount = productOrders.filter(o => new Date(o.createdAt) >= last7Days).length;
  const olderCount = productOrders.filter(o => {
    const d = new Date(o.createdAt);
    return d >= prev7Days && d < last7Days;
  }).length;

  let trend: DemandInfo['trend'] = 'stable';
  if (recentCount > olderCount * 1.2) trend = 'increasing';
  if (recentCount < olderCount * 0.8) trend = 'decreasing';

  const seasonalBoost = getSeasonalBoost(product.category);
  let score = recentCount * 2 + olderCount;
  score *= seasonalBoost;

  let level: DemandInfo['level'] = 'Medium';
  if (score > 10) level = 'High';
  if (score < 3 && recentCount < 2) level = 'Low';

  let recommendation: DemandInfo['recommendation'] = 'Maintain stock';
  if (level === 'High' && currentStock < 20) recommendation = 'Increase stock';
  else if (level === 'Low' && currentStock > 50) recommendation = 'Reduce stock';
  else if (trend === 'increasing') recommendation = 'Increase stock';

  // Generate Diverse Reasons
  const reasons: string[] = [];
  
  // 1. Seasonal/Festival Reason (Contextual)
  const isFestiveMonth = [9, 10, 11].includes(now.getMonth());
  const categoryPool = isFestiveMonth ? REASON_POOLS.festive : REASON_POOLS.seasonal[level];
  reasons.push(getRandomArrayItems(categoryPool, 1)[0]);

  // 2. Market/Behavior Reason
  const combinedNichePool = [...REASON_POOLS.behavioral, ...REASON_POOLS.market];
  reasons.push(getRandomArrayItems(combinedNichePool, 1)[0]);

  // 3. Inventory Reason
  reasons.push(getRandomArrayItems(REASON_POOLS.inventory[level], 1)[0]);

  // Specific trend check override if significant
  const trendReason = recentCount > olderCount * 1.5 
    ? `Sales velocity surged by ${Math.round((recentCount/olderCount - 1) * 100)}% this week.`
    : null;

  if (trendReason && reasons.length > 0) {
    reasons[0] = trendReason; // Prioritize actual data
  }

  return { 
    level, 
    trend, 
    recommendation, 
    reason: reasons[0],
    reasons: reasons.slice(0, 3) 
  };
};

