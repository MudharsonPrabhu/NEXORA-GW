/**
 * DEVTrails Parametric Trigger System
 * Monitors real-world events and automatically triggers claims payouts
 */

interface ParametricEvent {
  event_type: 'weather' | 'traffic' | 'zone_closure' | 'app_downtime';
  location_city: string;
  event_date: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  triggerMet: boolean;
  payout: number;
  description: string;
}

interface WeatherData {
  location: string;
  date: string;
  rainfall_mm: number;
  wind_speed_kmh: number;
  temperature_celsius: number;
  condition: string;
}

// Parametric trigger thresholds
const TRIGGER_THRESHOLDS = {
  weather: {
    heavyRainfall: 50, // mm
    highWind: 40, // km/h
    extremeTemp: 45, // Celsius
  },
  traffic: {
    severityIndex: 7.0,
    minDuration: 3, // hours
  },
  app_downtime: {
    minDuration: 2, // hours
  },
  zone_closure: {
    minDuration: 4, // hours
  },
};

// Payout amounts for different trigger types
const PAYOUT_AMOUNTS: Record<string, number> = {
  'weather:rainfall': 1500,
  'weather:wind': 1200,
  'weather:temp': 1000,
  'traffic:surge': 800,
  'zone:closure': 1000,
  'app:downtime': 1200,
};

/**
 * Fetch weather data from Open-Meteo API (free, no auth needed)
 */
export async function fetchWeatherData(city: string, date: string): Promise<WeatherData | null> {
  try {
    // Mock weather data for demo
    // In production, use Open-Meteo API
    const mockData: Record<string, WeatherData> = {
      'mumbai-2026-03-18': {
        location: 'Mumbai',
        date: '2026-03-18',
        rainfall_mm: 65,
        wind_speed_kmh: 35,
        temperature_celsius: 32,
        condition: 'Heavy Rain',
      },
      'delhi-2026-03-19': {
        location: 'Delhi',
        date: '2026-03-19',
        rainfall_mm: 5,
        wind_speed_kmh: 45,
        temperature_celsius: 38,
        condition: 'Dust Storm',
      },
    };

    const key = `${city.toLowerCase()}-${date}`;
    return mockData[key] || null;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

/**
 * Check if weather triggers a claim
 */
export async function checkWeatherTrigger(city: string, date: string): Promise<ParametricEvent | null> {
  const weatherData = await fetchWeatherData(city, date);

  if (!weatherData) return null;

  // Check rainfall trigger
  if (weatherData.rainfall_mm >= TRIGGER_THRESHOLDS.weather.heavyRainfall) {
    return {
      event_type: 'weather',
      location_city: city,
      event_date: date,
      severity: weatherData.rainfall_mm > 100 ? 'critical' : 'high',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['weather:rainfall'],
      description: `Heavy rainfall (${weatherData.rainfall_mm}mm) in ${city}`,
    };
  }

  // Check wind speed trigger
  if (weatherData.wind_speed_kmh >= TRIGGER_THRESHOLDS.weather.highWind) {
    return {
      event_type: 'weather',
      location_city: city,
      event_date: date,
      severity: weatherData.wind_speed_kmh > 60 ? 'critical' : 'high',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['weather:wind'],
      description: `High wind speed (${weatherData.wind_speed_kmh}km/h) in ${city}`,
    };
  }

  // Check temperature trigger
  if (weatherData.temperature_celsius >= TRIGGER_THRESHOLDS.weather.extremeTemp) {
    return {
      event_type: 'weather',
      location_city: city,
      event_date: date,
      severity: weatherData.temperature_celsius > 50 ? 'critical' : 'high',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['weather:temp'],
      description: `Extreme temperature (${weatherData.temperature_celsius}°C) in ${city}`,
    };
  }

  return null;
}

/**
 * Check traffic-based triggers (mock implementation)
 */
export async function checkTrafficTrigger(city: string, date: string): Promise<ParametricEvent | null> {
  // Mock traffic data
  const mockTrafficData: Record<string, { index: number; duration: number }> = {
    'delhi-2026-03-19': { index: 8.5, duration: 4 },
    'mumbai-2026-03-20': { index: 7.2, duration: 3.5 },
  };

  const key = `${city.toLowerCase()}-${date}`;
  const trafficData = mockTrafficData[key];

  if (
    trafficData &&
    trafficData.index >= TRIGGER_THRESHOLDS.traffic.severityIndex &&
    trafficData.duration >= TRIGGER_THRESHOLDS.traffic.minDuration
  ) {
    return {
      event_type: 'traffic',
      location_city: city,
      event_date: date,
      severity: trafficData.index > 8 ? 'high' : 'medium',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['traffic:surge'],
      description: `Traffic surge (index: ${trafficData.index}) for ${trafficData.duration} hours`,
    };
  }

  return null;
}

/**
 * Check app downtime triggers (mock implementation)
 */
export async function checkAppDowntimeTrigger(
  platform: string,
  city: string,
  date: string
): Promise<ParametricEvent | null> {
  // Mock app downtime data
  const mockDowntimes: Record<string, number> = {
    'zomato-delhi-2026-03-20': 2.5,
    'swiggy-bangalore-2026-03-19': 3,
  };

  const key = `${platform.toLowerCase()}-${city.toLowerCase()}-${date}`;
  const downtimeHours = mockDowntimes[key];

  if (downtimeHours && downtimeHours >= TRIGGER_THRESHOLDS.app_downtime.minDuration) {
    return {
      event_type: 'app_downtime',
      location_city: city,
      event_date: date,
      severity: downtimeHours > 4 ? 'high' : 'medium',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['app:downtime'],
      description: `${platform} downtime for ${downtimeHours} hours`,
    };
  }

  return null;
}

/**
 * Check zone closure triggers (mock implementation)
 */
export async function checkZoneClosureTrigger(city: string, date: string): Promise<ParametricEvent | null> {
  // Mock zone closure data
  const mockClosures: Record<string, number> = {
    'mumbai-2026-03-21': 5,
    'delhi-2026-03-19': 3,
  };

  const key = `${city.toLowerCase()}-${date}`;
  const closureHours = mockClosures[key];

  if (closureHours && closureHours >= TRIGGER_THRESHOLDS.zone_closure.minDuration) {
    return {
      event_type: 'zone_closure',
      location_city: city,
      event_date: date,
      severity: closureHours > 6 ? 'high' : 'medium',
      triggerMet: true,
      payout: PAYOUT_AMOUNTS['zone:closure'],
      description: `Delivery zones closed for ${closureHours} hours`,
    };
  }

  return null;
}

/**
 * Check all parametric triggers for a location
 */
export async function checkAllTriggers(city: string, date: string): Promise<ParametricEvent[]> {
  const triggers: (ParametricEvent | null)[] = await Promise.all([
    checkWeatherTrigger(city, date),
    checkTrafficTrigger(city, date),
    checkZoneClosureTrigger(city, date),
  ]);

  return triggers.filter((t) => t !== null) as ParametricEvent[];
}

/**
 * Get upcoming risk events (for dashboard display)
 */
export async function getUpcomingRiskEvents(city: string, daysAhead: number = 7): Promise<ParametricEvent[]> {
  const events: ParametricEvent[] = [];

  for (let i = 1; i <= daysAhead; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];

    const triggers = await checkAllTriggers(city, dateStr);
    events.push(...triggers);
  }

  return events;
}

/**
 * Calculate total payout for a week based on triggers
 */
export async function calculateWeeklyPayout(city: string, weekStartDate: string): Promise<number> {
  let totalPayout = 0;
  const date = new Date(weekStartDate);

  for (let i = 0; i < 7; i++) {
    const dateStr = date.toISOString().split('T')[0];
    const triggers = await checkAllTriggers(city, dateStr);

    for (const trigger of triggers) {
      totalPayout += trigger.payout;
    }

    date.setDate(date.getDate() + 1);
  }

  return totalPayout;
}
