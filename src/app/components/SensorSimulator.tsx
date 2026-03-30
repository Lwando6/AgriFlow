import { Activity, Zap } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

interface SensorSimulatorProps {
  isActive: boolean;
  onToggle: (active: boolean) => void;
  frequency: number;
  onFrequencyChange: (freq: number) => void;
  onSimulateReading: (temperature: number) => void;
}

export function SensorSimulator({ 
  isActive, 
  onToggle, 
  frequency, 
  onFrequencyChange,
  onSimulateReading 
}: SensorSimulatorProps) {
  const [lastSent, setLastSent] = useState<{ temperature: number; time: string } | null>(null);

  const generateReading = useCallback(() => {
    // Generate temperature between 20°C and 45°C
    const temp = 20 + Math.random() * 25;
    const roundedTemp = Number(temp.toFixed(1));
    onSimulateReading(roundedTemp);
    setLastSent({
      temperature: roundedTemp,
      time: new Date().toLocaleTimeString('en-ZA', { hour12: false })
    });
  }, [onSimulateReading]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(generateReading, frequency);
    return () => clearInterval(interval);
  }, [isActive, frequency, generateReading]);

  const handleSpike = () => {
    onSimulateReading(41.5);
    setLastSent({
      temperature: 41.5,
      time: new Date().toLocaleTimeString('en-ZA', { hour12: false })
    });
  };

  const frequencies = [
    { value: 1000, label: '1s' },
    { value: 2000, label: '2s' },
    { value: 5000, label: '5s' },
    { value: 10000, label: '10s' }
  ];

  return (
    <div 
      className="p-6 rounded-xl"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity size={18} style={{ color: 'var(--agriflow-pink)' }} />
        <div 
          className="text-sm uppercase tracking-widest"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 700
          }}
        >
          SENSOR SIMULATOR
        </div>
      </div>

      <div className="space-y-4">
        {/* Toggle Switch */}
        <div className="flex items-center justify-between">
          <span 
            className="text-sm"
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            Simulation
          </span>
          <button
            onClick={() => onToggle(!isActive)}
            className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
            style={{ 
              backgroundColor: isActive ? 'var(--agriflow-safe)' : 'rgba(255, 255, 255, 0.2)'
            }}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isActive ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Frequency Selector */}
        <div>
          <label 
            className="block text-sm mb-2"
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            Update Frequency
          </label>
          <div 
            className="flex gap-2 p-1 rounded-lg"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}
          >
            {frequencies.map(freq => (
              <button
                key={freq.value}
                onClick={() => onFrequencyChange(freq.value)}
                className="flex-1 px-3 py-2 rounded transition-all text-xs"
                style={{ 
                  backgroundColor: frequency === freq.value ? 'var(--agriflow-pink)' : 'transparent',
                  color: frequency === freq.value ? 'white' : 'rgba(255, 255, 255, 0.6)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {freq.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inject Spike Button */}
        <button
          onClick={handleSpike}
          disabled={!isActive}
          className="w-full px-4 py-3 rounded flex items-center justify-center gap-2 transition-colors"
          style={{ 
            backgroundColor: isActive ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.05)',
            border: `1px solid ${isActive ? 'var(--agriflow-critical)' : 'rgba(255, 255, 255, 0.1)'}`,
            color: isActive ? 'var(--agriflow-critical)' : 'rgba(255, 255, 255, 0.3)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600,
            cursor: isActive ? 'pointer' : 'not-allowed',
            opacity: isActive ? 1 : 0.5
          }}
        >
          <Zap size={18} />
          Inject Spike (41.5°C)
        </button>

        {/* Last Sent Info */}
        {lastSent && (
          <div 
            className="p-3 rounded"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.75rem',
              color: 'rgba(255, 255, 255, 0.6)'
            }}
          >
            <div className="flex items-center justify-between">
              <span>Last sent:</span>
              <span 
                style={{ 
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--agriflow-pink)',
                  fontWeight: 700
                }}
              >
                {lastSent.temperature}°C
              </span>
            </div>
            <div 
              className="mt-1"
              style={{ color: 'rgba(255, 255, 255, 0.4)' }}
            >
              at {lastSent.time}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}