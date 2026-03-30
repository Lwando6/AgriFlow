import { useState, useEffect, useCallback } from 'react';
import { API_BASE, API_KEY } from '../config/api';
import { 
  Reading, 
  Alert, 
  DailyStats,
  generateMockReadings, 
  generateMockAlerts, 
  calculateMockDailyStats 
} from '../utils/mockData';

interface UseTemperatureReturn {
  readings: Reading[];
  alerts: Alert[];
  dailyStats: DailyStats;
  currentReading: Reading | null;
  isLoading: boolean;
  error: string | null;
  isUsingMockData: boolean;
  fetchReadings: (range: 'live' | 'today' | 'week') => Promise<void>;
  fetchAlerts: () => Promise<void>;
  fetchDailyStats: () => Promise<void>;
  postReading: (temperature: number) => Promise<void>;
  clearData: () => Promise<void>;
}

export function useTemperature(): UseTemperatureReturn {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [dailyStats, setDailyStats] = useState<DailyStats>({ min: 0, max: 0, avg: 0 });
  const [currentReading, setCurrentReading] = useState<Reading | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isUsingMockData, setIsUsingMockData] = useState(false);

  const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      'X-API-Key': API_KEY,
      ...options.headers,
    };

    return fetch(url, { ...options, headers });
  };

  const fetchReadings = useCallback(async (range: 'live' | 'today' | 'week' = 'live') => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await fetchWithAuth(`${API_BASE}/readings?range=${range}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch readings: ${response.statusText}`);
      }
      
      const data = await response.json();
      setReadings(data);
      setIsUsingMockData(false);
      
      if (data.length > 0) {
        setCurrentReading(data[data.length - 1]);
      }
    } catch (err) {
      // Backend unavailable - silently fall back to mock data
      setError('Backend unavailable - using demo data');
      setIsUsingMockData(true);
      
      // Fallback to mock data
      const mockReadings = generateMockReadings();
      const filteredMockReadings = filterReadingsByRange(mockReadings, range);
      setReadings(filteredMockReadings);
      if (filteredMockReadings.length > 0) {
        setCurrentReading(filteredMockReadings[filteredMockReadings.length - 1]);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchAlerts = useCallback(async () => {
    try {
      const response = await fetchWithAuth(`${API_BASE}/alerts`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch alerts: ${response.statusText}`);
      }
      
      const data = await response.json();
      setAlerts(data);
      setIsUsingMockData(false);
    } catch (err) {
      // Backend unavailable - silently fall back to mock data
      setIsUsingMockData(true);
      
      // Fallback to mock data
      const mockAlerts = generateMockAlerts();
      setAlerts(mockAlerts);
    }
  }, []);

  const fetchDailyStats = useCallback(async () => {
    try {
      const response = await fetchWithAuth(`${API_BASE}/stats/daily`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch daily stats: ${response.statusText}`);
      }
      
      const data = await response.json();
      setDailyStats(data);
      setIsUsingMockData(false);
    } catch (err) {
      // Backend unavailable - silently fall back to mock data
      setIsUsingMockData(true);
      
      // Fallback to mock data
      const mockStats = calculateMockDailyStats();
      setDailyStats(mockStats);
    }
  }, []);

  const postReading = useCallback(async (temperature: number) => {
    try {
      const timestamp = new Date().toISOString();
      
      const response = await fetchWithAuth(`${API_BASE}/readings`, {
        method: 'POST',
        body: JSON.stringify({ temperature, timestamp }),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to post reading: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Update local state with new reading
      setReadings(prev => [...prev.slice(-29), data]);
      setCurrentReading(data);
      
      // Refresh alerts and stats
      await fetchAlerts();
      await fetchDailyStats();
      
      setIsUsingMockData(false);
    } catch (err) {
      console.error('[API] POST /api/readings error:', err);
      setIsUsingMockData(true);
      
      // Create mock reading locally
      const mockReading: Reading = {
        id: Date.now(),
        temperature,
        timestamp: new Date().toISOString(),
        alert_triggered: temperature > 28,
        alert_type: temperature > 35 ? 'critical' : temperature > 28 ? 'warning' : null
      };
      
      setReadings(prev => [...prev.slice(-29), mockReading]);
      setCurrentReading(mockReading);
    }
  }, [fetchAlerts, fetchDailyStats]);

  const clearData = useCallback(async () => {
    try {
      const response = await fetchWithAuth(`${API_BASE}/readings/clear`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Failed to clear data: ${response.statusText}`);
      }
      
      setReadings([]);
      setAlerts([]);
      setCurrentReading(null);
      setDailyStats({ min: 0, max: 0, avg: 0 });
      setIsUsingMockData(false);
    } catch (err) {
      console.error('[API] DELETE /api/readings/clear error:', err);
      
      // Clear local state anyway
      setReadings([]);
      setAlerts([]);
      setCurrentReading(null);
      setDailyStats({ min: 0, max: 0, avg: 0 });
    }
  }, []);

  return {
    readings,
    alerts,
    dailyStats,
    currentReading,
    isLoading,
    error,
    isUsingMockData,
    fetchReadings,
    fetchAlerts,
    fetchDailyStats,
    postReading,
    clearData,
  };
}

// Helper function to filter readings by time range
function filterReadingsByRange(readings: Reading[], range: 'live' | 'today' | 'week'): Reading[] {
  const now = new Date();
  
  switch (range) {
    case 'live':
      return readings.slice(-30);
    
    case 'today':
      const startOfDay = new Date(now);
      startOfDay.setHours(0, 0, 0, 0);
      return readings.filter(r => new Date(r.timestamp) >= startOfDay);
    
    case 'week':
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return readings.filter(r => new Date(r.timestamp) >= sevenDaysAgo);
    
    default:
      return readings;
  }
}