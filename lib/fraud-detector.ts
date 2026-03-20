/**
 * DEVTrails Fraud Detection System
 * ML-based and rule-based anomaly detection for claims
 */

interface ClaimData {
  worker_id: number;
  claim_week: string;
  amount: number;
  location: string;
  platforms: string[];
  claim_type: string;
  coordinates?: { lat: number; lng: number };
  deviceId?: string;
  lastKnownLocation?: { lat: number; lng: number };
}

interface FraudDetectionResult {
  riskScore: number; // 0-100
  isHighRisk: boolean;
  flags: string[];
  recommendation: 'auto_approve' | 'manual_review' | 'auto_reject';
}

/**
 * Check for duplicate claims
 */
function checkDuplicateClaim(claimData: ClaimData, previousClaims: ClaimData[]): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  // Check if same worker filed claim for same week
  const duplicateWeek = previousClaims.some(
    (c) =>
      c.worker_id === claimData.worker_id &&
      c.claim_week === claimData.claim_week &&
      c.claim_type !== claimData.claim_type
  );

  if (duplicateWeek) {
    flags.push('Duplicate claim for same week');
    score += 35;
  }

  // Check for exact amount match with recent claim
  const exactMatch = previousClaims.filter(
    (c) => c.worker_id === claimData.worker_id && c.amount === claimData.amount
  );

  if (exactMatch.length >= 2) {
    flags.push('Repeated exact claim amount');
    score += 25;
  }

  return { score, flags };
}

/**
 * Check for location anomalies
 */
function checkLocationAnomaly(claimData: ClaimData, workerHistory: ClaimData[]): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  if (!claimData.coordinates || !claimData.lastKnownLocation) {
    return { score: 0, flags: [] };
  }

  // Calculate distance from last known location
  const distance = calculateDistance(
    claimData.coordinates.lat,
    claimData.coordinates.lng,
    claimData.lastKnownLocation.lat,
    claimData.lastKnownLocation.lng
  );

  // Delivery workers shouldn't be more than 100km away within 1 hour
  if (distance > 100) {
    flags.push('Impossible geographic jump');
    score += 40;
  }

  // Check if claim location matches normal delivery zone
  const usualCities = new Set(workerHistory.map((c) => c.location));
  if (usualCities.size > 0 && !usualCities.has(claimData.location)) {
    flags.push('Claim outside usual delivery zone');
    score += 20;
  }

  return { score, flags };
}

/**
 * Check for claim frequency anomalies
 */
function checkFrequencyAnomaly(
  claimData: ClaimData,
  workerHistory: ClaimData[],
  lookbackWeeks: number = 8
): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  // Get claims from last 8 weeks
  const recentClaims = workerHistory.filter((c) => {
    const weeks = Math.floor(
      (new Date(claimData.claim_week).getTime() - new Date(c.claim_week).getTime()) / (7 * 24 * 60 * 60 * 1000)
    );
    return weeks <= lookbackWeeks && weeks > 0;
  });

  const claimsPerWeek = recentClaims.length / lookbackWeeks;

  // If suddenly claiming after no claims, might be suspicious
  if (claimsPerWeek === 0 && recentClaims.length === 0) {
    // First claim ever - monitor but not necessarily fraudulent
    return { score: 0, flags: [] };
  }

  // If claiming every single week (100% claim rate)
  if (claimsPerWeek >= 1) {
    flags.push('Every week claim pattern');
    score += 15;
  }

  // Rapid increase in claims
  if (recentClaims.length > 5) {
    flags.push('High claim frequency');
    score += 20;
  }

  return { score, flags };
}

/**
 * Check account age and verification status
 */
function checkAccountVerification(workerData: {
  created_at: string;
  verified: boolean;
}): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  // Unverified accounts should have higher scrutiny
  if (!workerData.verified) {
    flags.push('Account not verified');
    score += 25;
  }

  // Very new accounts (< 7 days)
  const accountAge = Math.floor(
    (Date.now() - new Date(workerData.created_at).getTime()) / (24 * 60 * 60 * 1000)
  );

  if (accountAge < 7) {
    flags.push('New account (less than 7 days)');
    score += 30;
  }

  // New accounts filing claims immediately (< 1 day)
  if (accountAge < 1) {
    flags.push('Claim filed immediately after registration');
    score += 45;
  }

  return { score, flags };
}

/**
 * Check for pattern matching with known fraud cases
 */
function checkPatternMatching(claimData: ClaimData): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  // Known fraud patterns
  const fraudPatterns = [
    { pattern: 'bot_like', indicator: claimData.claim_type === 'manual' && claimData.amount === 2500 },
    { pattern: 'test_data', indicator: claimData.location.toLowerCase().includes('test') },
    { pattern: 'synthetic', indicator: claimData.platforms.includes('Unknown') },
  ];

  fraudPatterns.forEach(({ pattern, indicator }) => {
    if (indicator) {
      flags.push(`Matches ${pattern} pattern`);
      score += 20;
    }
  });

  return { score, flags };
}

/**
 * Device fingerprinting check (mock)
 */
function checkDeviceFingerprint(claimData: ClaimData, previousClaims: ClaimData[]): { score: number; flags: string[] } {
  const flags: string[] = [];
  let score = 0;

  if (!claimData.deviceId) {
    return { score, flags };
  }

  // Check if same device filed multiple claims from different workers
  const otherWorkersClaims = previousClaims.filter(
    (c) => c.deviceId === claimData.deviceId && c.worker_id !== claimData.worker_id
  );

  if (otherWorkersClaims.length > 0) {
    flags.push('Device used by multiple accounts');
    score += 50; // High severity
  }

  return { score, flags };
}

/**
 * Calculate Haversine distance between two coordinates
 */
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Main fraud detection function
 */
export function detectFraud(
  claimData: ClaimData,
  workerHistory: ClaimData[],
  allClaims: ClaimData[],
  workerProfile: { created_at: string; verified: boolean }
): FraudDetectionResult {
  let totalScore = 0;
  const allFlags: Set<string> = new Set();

  // Run all checks
  const checks = [
    checkDuplicateClaim(claimData, workerHistory),
    checkLocationAnomaly(claimData, workerHistory),
    checkFrequencyAnomaly(claimData, workerHistory),
    checkAccountVerification(workerProfile),
    checkPatternMatching(claimData),
    checkDeviceFingerprint(claimData, allClaims),
  ];

  checks.forEach((check) => {
    totalScore += check.score;
    check.flags.forEach((flag) => allFlags.add(flag));
  });

  // Cap score at 100
  const riskScore = Math.min(100, totalScore);

  // Determine recommendation
  let recommendation: 'auto_approve' | 'manual_review' | 'auto_reject';
  if (riskScore >= 80) {
    recommendation = 'auto_reject';
  } else if (riskScore >= 50) {
    recommendation = 'manual_review';
  } else {
    recommendation = 'auto_approve';
  }

  return {
    riskScore,
    isHighRisk: riskScore >= 70,
    flags: Array.from(allFlags),
    recommendation,
  };
}

/**
 * Get fraud risk summary
 */
export function getFraudRiskSummary(riskScore: number): {
  level: 'low' | 'medium' | 'high' | 'critical';
  description: string;
} {
  if (riskScore >= 80) {
    return { level: 'critical', description: 'Strong fraud indicators detected' };
  } else if (riskScore >= 60) {
    return { level: 'high', description: 'Multiple warning signs present' };
  } else if (riskScore >= 40) {
    return { level: 'medium', description: 'Some suspicious patterns detected' };
  } else {
    return { level: 'low', description: 'Appears to be legitimate claim' };
  }
}
