import { Reading } from './mockData';

export interface Insight {
  id: number;
  text: string;
  timestamp: string;
  icon: string;
}

export function generateInsights(readings: Reading[], thresholds: { warning: number; critical: number }): Insight[] {
  const insights: Insight[] = [];
  const now = new Date().toISOString();
  
  if (readings.length === 0) {
    insights.push({
      id: 1,
      text: 'No data available. Waiting for sensor readings.',
      timestamp: now,
      icon: '⏳'
    });
    return insights;
  }
  
  const recentReadings = readings.slice(-10);
  const last3 = recentReadings.slice(-3);
  const currentTemp = recentReadings[recentReadings.length - 1]?.temperature || 0;
  
  // Rule a: Critical consecutive readings
  if (last3.length >= 3 && last3.every(r => r.temperature > thresholds.critical)) {
    insights.push({
      id: insights.length + 1,
      text: '⚡ Critical: Crop stress risk detected. Consider emergency irrigation for Free State and Western Cape crops.',
      timestamp: now,
      icon: '⚡'
    });
  }
  
  // Rule b: High average over multiple days
  const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
  const recentDaysReadings = readings.filter(r => new Date(r.timestamp) >= threeDaysAgo);
  if (recentDaysReadings.length > 0) {
    const avgTemp = recentDaysReadings.reduce((sum, r) => sum + r.temperature, 0) / recentDaysReadings.length;
    if (avgTemp > 30) {
      insights.push({
        id: insights.length + 1,
        text: '📈 Temperature has been above optimal range for 3 consecutive days. Monitor crop hydration closely.',
        timestamp: now,
        icon: '📈'
      });
    }
  }
  
  // Rule c: Current is today's peak
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayReadings = readings.filter(r => new Date(r.timestamp) >= today);
  if (todayReadings.length > 0) {
    const maxToday = Math.max(...todayReadings.map(r => r.temperature));
    if (currentTemp >= maxToday) {
      insights.push({
        id: insights.length + 1,
        text: '🔺 Current reading is today\'s peak temperature. Optimal time for irrigation scheduling.',
        timestamp: now,
        icon: '🔺'
      });
    }
  }
  
  // Rule d: Rapid temperature drop
  if (recentReadings.length >= 5) {
    const last5 = recentReadings.slice(-5);
    const tempDrop = last5[0].temperature - last5[last5.length - 1].temperature;
    if (tempDrop > 5) {
      insights.push({
        id: insights.length + 1,
        text: '📉 Rapid temperature drop detected. Monitor for overnight frost risk in higher altitude areas.',
        timestamp: now,
        icon: '📉'
      });
    }
  }
  
  // Rule e: Default when all normal
  if (insights.length === 0) {
    insights.push({
      id: 1,
      text: '✅ Conditions are within optimal range for South African agriculture. No immediate action required.',
      timestamp: now,
      icon: '✅'
    });
  }
  
  // Add a context-aware insight about the region
  if (currentTemp >= thresholds.warning && currentTemp < thresholds.critical) {
    insights.push({
      id: insights.length + 1,
      text: '🌡️ Moderate heat detected. Consider adjusting irrigation schedules for sensitive crops in Free State and Western Cape.',
      timestamp: now,
      icon: '🌡️'
    });
  }
  
  return insights.slice(0, 5); // Return max 5 insights
}
