import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TemperatureHero } from '../components/TemperatureHero';
import { DailyStats } from '../components/DailyStats';
import { LiveChart } from '../components/LiveChart';
import { AlertsPanel } from '../components/AlertsPanel';
import { InsightsPanel } from '../components/InsightsPanel';
import { ThresholdSettings } from '../components/ThresholdSettings';
import { SensorSimulator } from '../components/SensorSimulator';
import { useTemperature } from '../hooks/useTemperature';
import { generateInsights } from '../utils/insights';
import { exportCSV } from '../utils/csvExport';
import { generateMockReadings } from '../utils/mockData';
import { Download, RefreshCw, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { toast } from 'sonner';

export function DashboardPage() {
  // Load thresholds from localStorage or use defaults
  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem('agriflow-thresholds');
    return saved ? JSON.parse(saved) : { warning: 28, critical: 35 };
  });

  const [timeRange, setTimeRange] = useState<'live' | 'today' | 'week'>('live');
  const [simulatorOn, setSimulatorOn] = useState(false);
  const [simulatorFrequency, setSimulatorFrequency] = useState(2000);
  const [insights, setInsights] = useState<any[]>([]);

  const {
    readings,
    alerts,
    dailyStats,
    currentReading,
    isLoading,
    isUsingMockData,
    fetchReadings,
    fetchAlerts,
    fetchDailyStats,
    postReading,
    clearData
  } = useTemperature();

  // Initial data fetch
  useEffect(() => {
    fetchReadings('live');
    fetchAlerts();
    fetchDailyStats();
  }, []);

  // Polling intervals
  useEffect(() => {
    if (timeRange === 'live' && !simulatorOn) {
      const interval = setInterval(() => {
        fetchReadings('live');
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [timeRange, simulatorOn, fetchReadings]);

  useEffect(() => {
    const statsInterval = setInterval(fetchDailyStats, 10000);
    const alertsInterval = setInterval(fetchAlerts, 5000);
    return () => {
      clearInterval(statsInterval);
      clearInterval(alertsInterval);
    };
  }, [fetchDailyStats, fetchAlerts]);

  // Generate insights every 30 seconds
  useEffect(() => {
    const generateCurrentInsights = () => {
      const newInsights = generateInsights(readings, thresholds);
      setInsights(newInsights);
    };

    generateCurrentInsights();
    const interval = setInterval(generateCurrentInsights, 30000);
    return () => clearInterval(interval);
  }, [readings, thresholds]);

  const handleSaveThresholds = (newThresholds: { warning: number; critical: number }) => {
    setThresholds(newThresholds);
    localStorage.setItem('agriflow-thresholds', JSON.stringify(newThresholds));
    toast.success('Thresholds updated successfully');
  };

  const handleSimulateReading = async (temperature: number) => {
    await postReading(temperature);
    await fetchReadings(timeRange);
    await fetchAlerts();
    await fetchDailyStats();
  };

  const handleTimeRangeChange = (range: 'live' | 'today' | 'week') => {
    setTimeRange(range);
    fetchReadings(range);
  };

  const handleExport = () => {
    exportCSV(readings);
    toast.success('Data exported successfully');
  };

  const handleReset = async () => {
    if (confirm('This will reset all data and re-seed the database. Continue?')) {
      await clearData();
      const mockReadings = generateMockReadings();
      for (const reading of mockReadings.slice(0, 50)) {
        await postReading(reading.temperature);
      }
      await fetchReadings(timeRange);
      await fetchAlerts();
      await fetchDailyStats();
      toast.success('Data reset successfully');
    }
  };

  // Calculate trend
  const temperatureTrend = readings.length >= 2 
    ? readings[readings.length - 1].temperature - readings[readings.length - 2].temperature 
    : 0;

  return (
    <div className="p-6">
      {/* Header with Quick Actions */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 
              className="text-2xl mb-1"
              style={{ 
                color: 'white',
                fontWeight: 700,
                fontFamily: 'var(--font-ui)'
              }}
            >
              Live Dashboard
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
              {isUsingMockData && '⚠️ Using demo data - Backend unavailable'}
            </p>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{ 
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              <Download className="w-4 h-4" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Export CSV</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{ 
                backgroundColor: 'rgba(232, 73, 122, 0.15)',
                border: '1px solid rgba(232, 73, 122, 0.3)',
                color: 'var(--agriflow-pink)',
                cursor: 'pointer'
              }}
            >
              <RefreshCw className="w-4 h-4" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Reset Data</span>
            </motion.button>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-4 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                Current Temperature
              </span>
              <Activity className="w-4 h-4" style={{ color: 'var(--agriflow-pink)' }} />
            </div>
            <div 
              className="text-3xl mb-1"
              style={{ 
                color: 'white',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {currentReading?.temperature.toFixed(1) || '--'}°C
            </div>
            <div className="flex items-center gap-1">
              {temperatureTrend > 0 ? (
                <TrendingUp className="w-3 h-3" style={{ color: 'var(--agriflow-warning)' }} />
              ) : temperatureTrend < 0 ? (
                <TrendingDown className="w-3 h-3" style={{ color: 'var(--agriflow-safe)' }} />
              ) : null}
              <span 
                style={{ 
                  fontSize: '0.75rem',
                  color: temperatureTrend > 0 ? 'var(--agriflow-warning)' : 'var(--agriflow-safe)'
                }}
              >
                {Math.abs(temperatureTrend).toFixed(1)}°C
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                Today's Average
              </span>
            </div>
            <div 
              className="text-3xl mb-1"
              style={{ 
                color: 'white',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {dailyStats.avg.toFixed(1)}°C
            </div>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              Daily average
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-4 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                Active Alerts
              </span>
            </div>
            <div 
              className="text-3xl mb-1"
              style={{ 
                color: alerts.length > 0 ? 'var(--agriflow-critical)' : 'var(--agriflow-safe)',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {alerts.length}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              {alerts.length === 0 ? 'All clear' : 'Requires attention'}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-4 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.6)' }}>
                Data Points
              </span>
            </div>
            <div 
              className="text-3xl mb-1"
              style={{ 
                color: 'white',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {readings.length}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.5)' }}>
              Readings collected
            </span>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN - 25% */}
        <div className="col-span-3 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <TemperatureHero 
              temperature={currentReading?.temperature || null}
              isLive={simulatorOn && timeRange === 'live'}
              thresholds={thresholds}
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <DailyStats 
              min={dailyStats.min}
              max={dailyStats.max}
              avg={dailyStats.avg}
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="h-96"
          >
            <AlertsPanel alerts={alerts} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <SensorSimulator 
              isActive={simulatorOn}
              onToggle={setSimulatorOn}
              frequency={simulatorFrequency}
              onFrequencyChange={setSimulatorFrequency}
              onSimulateReading={handleSimulateReading}
            />
          </motion.div>
        </div>

        {/* CENTER COLUMN - 50% */}
        <div className="col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="h-[calc(100vh-16rem)]"
          >
            <LiveChart 
              readings={readings}
              thresholds={thresholds}
              timeRange={timeRange}
              onTimeRangeChange={handleTimeRangeChange}
            />
          </motion.div>
        </div>

        {/* RIGHT COLUMN - 25% */}
        <div className="col-span-3 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <InsightsPanel insights={insights} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ThresholdSettings 
              thresholds={thresholds}
              onSave={handleSaveThresholds}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
