import { Thermometer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface TemperatureHeroProps {
  temperature: number | null;
  isLive: boolean;
  thresholds: { warning: number; critical: number };
}

export function TemperatureHero({ temperature, isLive, thresholds }: TemperatureHeroProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (isLive && temperature !== null) {
      setPulse(true);
      const timeout = setTimeout(() => setPulse(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [temperature, isLive]);

  const getColorState = () => {
    if (temperature === null) return { color: '#6b7280', label: 'NO DATA' };
    if (temperature > thresholds.critical) {
      return { color: 'var(--agriflow-critical)', label: 'CRITICAL' };
    }
    if (temperature > thresholds.warning) {
      return { color: 'var(--agriflow-warning)', label: 'WARNING' };
    }
    return { color: 'var(--agriflow-safe)', label: 'NORMAL' };
  };

  const colorState = getColorState();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 rounded-xl relative overflow-hidden"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Glow effect */}
      <motion.div 
        className="absolute inset-0 opacity-10 blur-3xl"
        style={{ backgroundColor: colorState.color }}
        animate={{ 
          opacity: pulse ? [0.1, 0.2, 0.1] : 0.1 
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-10">
        <div 
          className="text-xs uppercase tracking-widest mb-2 flex items-center gap-2"
          style={{ 
            color: 'rgba(255, 255, 255, 0.6)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600
          }}
        >
          <Thermometer size={14} />
          CURRENT TEMPERATURE
          {isLive && (
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--agriflow-safe)' }}
            />
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={temperature}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, scale: pulse && isLive ? 1.05 : 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-7xl mb-2"
            style={{ 
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              color: colorState.color,
              letterSpacing: '-0.02em'
            }}
          >
            {temperature !== null ? `${temperature.toFixed(1)}°C` : '--.-°C'}
          </motion.div>
        </AnimatePresence>

        <motion.div 
          animate={{ backgroundColor: `${colorState.color}20` }}
          className="inline-block px-3 py-1 rounded text-sm"
          style={{ 
            color: colorState.color,
            fontFamily: 'var(--font-ui)',
            fontWeight: 700,
            letterSpacing: '0.05em'
          }}
        >
          {colorState.label}
        </motion.div>
      </div>
    </motion.div>
  );
}