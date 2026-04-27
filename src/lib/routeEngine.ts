import { Route, RouteOptimization } from '../types';

const TRAFFIC_LEVELS: ('Low' | 'Medium' | 'High')[] = ['Low', 'Medium', 'High'];
const WEATHER_CONDITIONS: ('Clear' | 'Rainy' | 'Heavy Rain' | 'Cloudy')[] = ['Clear', 'Rainy', 'Heavy Rain', 'Cloudy'];

const RISK_POOL = [
  'Election rally zone identified near City Center',
  'Industrial strike zone active in northern corridor',
  'Total road closure on Bypass Road due to maintenance',
  'Minor construction on Link Road',
  'Possible waterlogging in low-lying areas',
  'Highway maintenance scheduled',
  'Congestion due to weekend market'
];

const calculateRouteScore = (route: Omit<Route, 'score' | 'reasons' | 'predictedTime'>): { score: number; reasons: string[]; predictedTime: number } => {
  let score = route.distance * 10 + route.estimatedTime;
  let predictedTime = route.estimatedTime;
  const reasons: string[] = [];

  // Traffic penalties
  if (route.trafficLevel === 'High') {
    score += 500;
    predictedTime += 30;
    reasons.push('High traffic congestion (significant delay predicted)');
  } else if (route.trafficLevel === 'Medium') {
    score += 200;
    predictedTime += 10;
    reasons.push('Moderate traffic flow');
  } else {
    reasons.push('Optimal traffic conditions');
  }

  // Weather penalties
  if (route.weather === 'Heavy Rain') {
    score += 400;
    predictedTime += 40;
    reasons.push('Hazardous weather (Heavy Rain) - reduced speed');
  } else if (route.weather === 'Rainy') {
    score += 150;
    predictedTime += 15;
    reasons.push('Precipitation impacting road grip');
  } else {
    reasons.push('Clear sky conditions');
  }

  // Event Zone / Risk penalties
  route.riskFactors.forEach(risk => {
    if (risk.includes('Election rally') || risk.includes('strike') || risk.includes('closure')) {
      score += 600; // Major penalty
      predictedTime += 50;
      reasons.push(`CRITICAL: ${risk}`);
    } else {
      score += 100;
      predictedTime += 5;
      reasons.push(`Notice: ${risk}`);
    }
  });

  if (route.riskFactors.length === 0) {
    reasons.push('Predictive clearance: No reported bottlenecks');
  }

  return { score, reasons, predictedTime };
};

export const generateRouteOptimization = (orderId: string): RouteOptimization => {
  // Use orderId as seed for "deterministic" randomness per order
  const seed = orderId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const generateRoute = (index: number): Route => {
    const id = `R-${index}-${seed}`;
    const name = index === 0 ? 'Express Corridor' : index === 1 ? 'Alternative Waypoint' : 'Industrial Bypass';
    const distance = 15 + (seed % 20) + (index * 5);
    const estimatedTime = distance * 2 + (seed % 30);
    const trafficLevel = TRAFFIC_LEVELS[(seed + index) % 3];
    const weather = WEATHER_CONDITIONS[(seed + index) % 4];
    
    // Higher chance of risk for alternative routes to make "best" stand out
    const riskCount = (seed + index + (index > 0 ? 2 : 0)) % 3;
    const riskFactors = riskCount > 0 
      ? [RISK_POOL[(seed + index + (index > 0 ? index * 2 : 0)) % RISK_POOL.length]] 
      : [];

    const { score, reasons, predictedTime } = calculateRouteScore({
      id, name, distance, estimatedTime, trafficLevel, weather, riskFactors
    });

    return {
      id, name, distance, estimatedTime, predictedTime, trafficLevel, weather, riskFactors, score, reasons
    };
  };

  const routes = [generateRoute(0), generateRoute(1), generateRoute(2)];
  
  // Sort by score ascending (lower is better)
  routes.sort((a, b) => a.score - b.score);

  const bestRoute = routes[0];
  const alternatives = routes.slice(1);

  // Determine delay risk & Probability
  let delayRisk: 'Low' | 'Medium' | 'High' = 'Low';
  let probabilityOfDelay = 10; // Base 10%
  let confidenceScore = 95;

  if (bestRoute.trafficLevel === 'High' || bestRoute.weather === 'Heavy Rain' || bestRoute.riskFactors.length > 1) {
    delayRisk = 'High';
    probabilityOfDelay = 85;
    confidenceScore = 70;
  } else if (bestRoute.trafficLevel === 'Medium' || bestRoute.weather === 'Rainy' || bestRoute.riskFactors.length > 0) {
    delayRisk = 'Medium';
    probabilityOfDelay = 45;
    confidenceScore = 85;
  }

  const estimatedDelayMinutes = bestRoute.predictedTime - bestRoute.estimatedTime;

  // Best Route Reasoning
  let bestRouteReasoning = `Nexus AI prioritized ${bestRoute.name} due to ${bestRoute.trafficLevel.toLowerCase()} traffic profile`;
  if (bestRoute.weather === 'Clear') {
    bestRouteReasoning += ' and optimal weather stability.';
  } else {
    bestRouteReasoning += ` despite ${bestRoute.weather.toLowerCase()} conditions, as alternatives show higher risk coefficients.`;
  }

  if (bestRoute.riskFactors.length === 0) {
    bestRouteReasoning += ' Path is currently confirmed clear of election zones and road closures.';
  }

  return {
    bestRoute,
    alternatives,
    delayRisk,
    estimatedDelayMinutes,
    probabilityOfDelay,
    confidenceScore,
    bestRouteReasoning
  };
};
