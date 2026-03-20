/**
 * DEVTrails Premium Calculation Engine
 * Dynamically calculates weekly premiums based on multiple risk factors
 */

interface WorkerProfile {
  id: number;
  location_city: string;
  location_state: string;
  delivery_platforms: string[];
  average_weekly_earnings: number;
  risk_score: number;
}

interface PremiumFactors {
  base: number;
  location: number;
  weather: number;
  platform: number;
  individual: number;
  seasonality: number;
}

interface PremiumResult {
  basePremium: number;
  factors: PremiumFactors;
  finalPremium: number;
  breakdown: {
    label: string;
    value: number;
  }[];
}

// Base premium configuration
const BASE_PREMIUM = 50; // INR

// Location risk factors (adjust based on claims history & traffic)
const LOCATION_RISK_FACTORS: Record<string, number> = {
  delhi: 1.3,
  mumbai: 1.4,
  bangalore: 1.1,
  hyderabad: 1.0,
  pune: 1.05,
  kolkata: 1.2,
  ahmedabad: 0.9,
  jaipur: 0.95,
  default: 1.0,
};

// Platform risk factors (q-commerce faster = higher disruption risk)
const PLATFORM_RISK_FACTORS: Record<string, number> = {
  zomato: 1.0,
  swiggy: 1.1,
  blinkit: 1.25, // Q-commerce has higher disruption risk
  zepto: 1.3,
  dunzo: 1.05,
  amazon: 0.95, // Logistics partners more stable
  default: 1.0,
};

// Seasonality factors (monsoon = higher weather risk)
const SEASONALITY_FACTORS = {
  january: 0.95,
  february: 0.95,
  march: 1.0,
  april: 1.05,
  may: 1.1, // Pre-monsoon
  june: 1.3, // Monsoon start
  july: 1.35, // Peak monsoon
  august: 1.3,
  september: 1.15, // Monsoon end
  october: 1.0,
  november: 0.95,
  december: 0.9,
};

/**
 * Calculate location risk factor
 */
function calculateLocationRisk(city: string): number {
  const key = city.toLowerCase();
  return LOCATION_RISK_FACTORS[key] || LOCATION_RISK_FACTORS.default;
}

/**
 * Calculate average platform risk factor
 */
function calculatePlatformRisk(platforms: string[]): number {
  if (platforms.length === 0) return PLATFORM_RISK_FACTORS.default;

  const totalRisk = platforms.reduce((sum, platform) => {
    const key = platform.toLowerCase();
    return sum + (PLATFORM_RISK_FACTORS[key] || PLATFORM_RISK_FACTORS.default);
  }, 0);

  return totalRisk / platforms.length;
}

/**
 * Calculate individual risk factor based on worker's risk score
 * Risk score: 0-100 (higher = more likely to claim)
 */
function calculateIndividualRisk(riskScore: number): number {
  // Normalize risk score (0-100) to factor (0.8-1.5)
  // At risk_score=50 (median), factor should be ~1.0
  const normalized = (riskScore - 50) / 100; // Range: -0.5 to 0.5
  return 1.0 + normalized * 1.0; // Range: 0.5 to 1.5
}

/**
 * Calculate seasonality factor based on current month
 */
function calculateSeasonality(): number {
  const monthNames = [
    'january',
    'february',
    'march',
    'april',
    'may',
    'june',
    'july',
    'august',
    'september',
    'october',
    'november',
    'december',
  ];
  const currentMonth = monthNames[new Date().getMonth()];
  return SEASONALITY_FACTORS[currentMonth as keyof typeof SEASONALITY_FACTORS] || 1.0;
}

/**
 * Get weather-based risk factor for a location
 * In production, this would fetch real weather data
 */
async function calculateWeatherRisk(city: string): Promise<number> {
  // Mock weather risk calculation
  // In production: fetch from Open-Meteo or similar API
  const weatherRisks: Record<string, number> = {
    delhi: 1.15, // Dust storms
    mumbai: 1.25, // Monsoon risk
    bangalore: 1.0, // Relatively stable
    hyderabad: 1.1,
    pune: 1.05,
    kolkata: 1.2, // Cyclone risk
    ahmedabad: 1.0,
    jaipur: 1.05,
  };

  const key = city.toLowerCase();
  return weatherRisks[key] || 1.0;
}

/**
 * Calculate final premium for a worker
 */
export async function calculatePremium(worker: WorkerProfile): Promise<PremiumResult> {
  // Calculate individual factors
  const locationFactor = calculateLocationRisk(worker.location_city);
  const weatherFactor = await calculateWeatherRisk(worker.location_city);
  const platformFactor = calculatePlatformRisk(worker.delivery_platforms);
  const individualFactor = calculateIndividualRisk(worker.risk_score);
  const seasonalityFactor = calculateSeasonality();

  // Calculate final premium
  const finalPremium = Math.round(
    BASE_PREMIUM *
      locationFactor *
      weatherFactor *
      platformFactor *
      individualFactor *
      seasonalityFactor *
      100
  ) / 100;

  // Cap premium between 50-100 INR
  const cappedPremium = Math.max(50, Math.min(100, finalPremium));

  return {
    basePremium: BASE_PREMIUM,
    factors: {
      base: BASE_PREMIUM,
      location: locationFactor,
      weather: weatherFactor,
      platform: platformFactor,
      individual: individualFactor,
      seasonality: seasonalityFactor,
    },
    finalPremium: cappedPremium,
    breakdown: [
      { label: 'Base Premium', value: BASE_PREMIUM },
      { label: 'Location Risk', value: +(BASE_PREMIUM * locationFactor).toFixed(2) },
      { label: 'Weather Risk', value: +(BASE_PREMIUM * weatherFactor).toFixed(2) },
      { label: 'Platform Risk', value: +(BASE_PREMIUM * platformFactor).toFixed(2) },
      { label: 'Individual Risk', value: +(BASE_PREMIUM * individualFactor).toFixed(2) },
      { label: 'Seasonality', value: +(BASE_PREMIUM * seasonalityFactor).toFixed(2) },
    ],
  };
}

/**
 * Calculate protected earnings amount
 * Typically 100% of earnings up to a max limit
 */
export function calculateProtectedAmount(weeklyEarnings: number): number {
  const MAX_PROTECTED = 5000; // Max protected earnings per week
  return Math.min(weeklyEarnings, MAX_PROTECTED);
}

/**
 * Get premium recommendation for display
 */
export async function getPremiumRecommendation(worker: WorkerProfile): Promise<string> {
  const result = await calculatePremium(worker);
  return `₹${result.finalPremium}/week (${(((result.finalPremium - BASE_PREMIUM) / BASE_PREMIUM * 100).toFixed(1))}% above base)`;
}
