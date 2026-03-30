// Mock data generator for when backend is unavailable
export interface Reading {
  id: number;
  temperature: number;
  timestamp: string;
  alert_triggered?: boolean;
  alert_type?: 'warning' | 'critical' | null;
}

export interface Alert {
  id: number;
  reading_id: number;
  temperature: number;
  alert_type: 'warning' | 'critical';
  threshold_exceeded: number;
  timestamp: string;
}

export interface Insight {
  id: number;
  text: string;
  timestamp: string;
  icon: string;
}

export interface DailyStats {
  min: number;
  max: number;
  avg: number;
}

// Generate realistic diurnal pattern (cooler at night, hotter midday)
function generateTemperature(hour: number, baseTemp: number = 28): number {
  // Sinusoidal pattern with peak at 14:00 (2 PM)
  const hourOffset = hour - 14;
  const amplitude = 10; // ±10°C variation
  const temp = baseTemp + amplitude * Math.cos((hourOffset * Math.PI) / 12);
  // Add some random variation
  const noise = (Math.random() - 0.5) * 4;
  return Math.max(18, Math.min(42, temp + noise));
}

// Generate 48 hours of synthetic readings
export function generateMockReadings(): Reading[] {
  const readings: Reading[] = [];
  const now = new Date();
  
  for (let i = 48 * 6; i >= 0; i--) {
    // Generate reading every 10 minutes for 48 hours
    const timestamp = new Date(now.getTime() - i * 10 * 60 * 1000);
    const hour = timestamp.getHours();
    const temperature = Number(generateTemperature(hour).toFixed(1));
    
    readings.push({
      id: readings.length + 1,
      temperature,
      timestamp: timestamp.toISOString(),
      alert_triggered: temperature > 28,
      alert_type: temperature > 35 ? 'critical' : temperature > 28 ? 'warning' : null
    });
  }
  
  return readings;
}

export function generateMockAlerts(): Alert[] {
  const readings = generateMockReadings();
  const alerts: Alert[] = [];
  
  // Get recent high temperature readings
  const alertReadings = readings
    .filter(r => r.temperature > 28)
    .slice(-10)
    .reverse();
  
  alertReadings.forEach((reading, index) => {
    alerts.push({
      id: index + 1,
      reading_id: reading.id,
      temperature: reading.temperature,
      alert_type: reading.temperature > 35 ? 'critical' : 'warning',
      threshold_exceeded: reading.temperature > 35 ? 35 : 28,
      timestamp: reading.timestamp
    });
  });
  
  return alerts;
}

export function generateMockInsights(): Insight[] {
  return [
    {
      id: 1,
      text: 'Conditions are within optimal range for Western Cape vineyards. No immediate action required.',
      timestamp: new Date().toISOString(),
      icon: '✅'
    },
    {
      id: 2,
      text: 'Current reading is approaching today\'s peak temperature. Monitor crop hydration.',
      timestamp: new Date().toISOString(),
      icon: '🔺'
    },
    {
      id: 3,
      text: 'Temperature has been stable over the last 2 hours. Good conditions for Free State maize crops.',
      timestamp: new Date().toISOString(),
      icon: '📊'
    }
  ];
}

export function calculateMockDailyStats(): DailyStats {
  const readings = generateMockReadings();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayReadings = readings.filter(r => {
    const readingDate = new Date(r.timestamp);
    return readingDate >= today;
  });
  
  if (todayReadings.length === 0) {
    return { min: 0, max: 0, avg: 0 };
  }
  
  const temps = todayReadings.map(r => r.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const avg = temps.reduce((sum, t) => sum + t, 0) / temps.length;
  
  return {
    min: Number(min.toFixed(1)),
    max: Number(max.toFixed(1)),
    avg: Number(avg.toFixed(1))
  };
}
