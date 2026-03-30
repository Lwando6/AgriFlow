import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Reading } from '../utils/mockData';
import { format } from 'date-fns';

interface LiveChartProps {
  readings: Reading[];
  thresholds: { warning: number; critical: number };
  timeRange: 'live' | 'today' | 'week';
  onTimeRangeChange: (range: 'live' | 'today' | 'week') => void;
}

export function LiveChart({ readings, thresholds, timeRange, onTimeRangeChange }: LiveChartProps) {
  const formatXAxis = (timestamp: string) => {
    try {
      return format(new Date(timestamp), 'HH:mm');
    } catch {
      return '';
    }
  };

  const chartData = readings.map(r => ({
    timestamp: r.timestamp,
    temperature: r.temperature,
    time: formatXAxis(r.timestamp)
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div 
          className="p-3 rounded-lg shadow-lg"
          style={{ 
            backgroundColor: 'var(--agriflow-surface)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            fontFamily: 'var(--font-ui)'
          }}
        >
          <div 
            className="mb-1"
            style={{ 
              color: 'var(--agriflow-pink)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1.25rem',
              fontWeight: 700
            }}
          >
            {data.temperature.toFixed(1)}°C
          </div>
          <div 
            className="text-xs"
            style={{ color: 'rgba(255, 255, 255, 0.7)' }}
          >
            {format(new Date(data.timestamp), 'MMM dd, HH:mm:ss')}
          </div>
        </div>
      );
    }
    return null;
  };

  const timeRanges: Array<'live' | 'today' | 'week'> = ['live', 'today', 'week'];
  const rangeLabels = {
    live: 'LIVE',
    today: 'TODAY',
    week: '7 DAYS'
  };

  return (
    <div 
      className="p-6 rounded-xl h-full flex flex-col"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div 
          className="text-sm uppercase tracking-widest"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 700
          }}
        >
          TEMPERATURE MONITORING
        </div>

        <div 
          className="flex gap-2 p-1 rounded-lg"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}
        >
          {timeRanges.map(range => (
            <button
              key={range}
              onClick={() => onTimeRangeChange(range)}
              className="px-4 py-2 rounded transition-all text-xs uppercase tracking-wider"
              style={{ 
                backgroundColor: timeRange === range ? 'var(--agriflow-pink)' : 'transparent',
                color: timeRange === range ? 'white' : 'rgba(255, 255, 255, 0.6)',
                fontFamily: 'var(--font-ui)',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {rangeLabels[range]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="rgba(255, 255, 255, 0.05)" 
              vertical={false}
            />
            <XAxis 
              dataKey="time"
              stroke="rgba(255, 255, 255, 0.4)"
              style={{ 
                fontFamily: 'var(--font-ui)',
                fontSize: '0.75rem'
              }}
              tick={{ fill: 'rgba(255, 255, 255, 0.6)' }}
            />
            <YAxis 
              domain={[10, 50]}
              stroke="rgba(255, 255, 255, 0.4)"
              style={{ 
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem'
              }}
              tick={{ fill: 'rgba(255, 255, 255, 0.6)' }}
              label={{ 
                value: '°C', 
                angle: -90, 
                position: 'insideLeft',
                style: { 
                  fill: 'rgba(255, 255, 255, 0.6)',
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.75rem'
                }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Reference lines for thresholds */}
            <ReferenceLine 
              key="warning-threshold"
              y={thresholds.warning} 
              stroke="var(--agriflow-warning)" 
              strokeDasharray="4 4"
              strokeWidth={2}
              label={{ 
                value: 'Warning', 
                position: 'right',
                fill: 'var(--agriflow-warning)',
                style: { 
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }
              }}
            />
            <ReferenceLine 
              key="critical-threshold"
              y={thresholds.critical} 
              stroke="var(--agriflow-critical)" 
              strokeDasharray="4 4"
              strokeWidth={2}
              label={{ 
                value: 'Critical', 
                position: 'right',
                fill: 'var(--agriflow-critical)',
                style: { 
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.75rem',
                  fontWeight: 600
                }
              }}
            />
            
            <Line 
              type="monotone" 
              dataKey="temperature" 
              stroke="var(--agriflow-pink)" 
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}