import { Settings, Save } from 'lucide-react';
import { useState } from 'react';

interface ThresholdSettingsProps {
  thresholds: { warning: number; critical: number };
  onSave: (thresholds: { warning: number; critical: number }) => void;
}

export function ThresholdSettings({ thresholds, onSave }: ThresholdSettingsProps) {
  const [warning, setWarning] = useState(thresholds.warning);
  const [critical, setCritical] = useState(thresholds.critical);

  const handleSave = () => {
    if (critical <= warning) {
      alert('Critical threshold must be higher than warning threshold');
      return;
    }
    onSave({ warning, critical });
  };

  return (
    <div 
      className="p-6 rounded-xl"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Settings size={18} style={{ color: 'var(--agriflow-pink)' }} />
        <div 
          className="text-sm uppercase tracking-widest"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 700
          }}
        >
          ALERT THRESHOLDS
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label 
            className="block text-sm mb-2"
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            Warning Threshold (°C)
          </label>
          <input
            type="number"
            value={warning}
            onChange={(e) => setWarning(Number(e.target.value))}
            className="w-full px-4 py-2 rounded"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              color: 'var(--agriflow-warning)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1rem',
              fontWeight: 700
            }}
            min={0}
            max={50}
          />
        </div>

        <div>
          <label 
            className="block text-sm mb-2"
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            Critical Threshold (°C)
          </label>
          <input
            type="number"
            value={critical}
            onChange={(e) => setCritical(Number(e.target.value))}
            className="w-full px-4 py-2 rounded"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: 'var(--agriflow-critical)',
              fontFamily: 'var(--font-mono)',
              fontSize: '1rem',
              fontWeight: 700
            }}
            min={0}
            max={50}
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full px-4 py-3 rounded flex items-center justify-center gap-2 transition-colors"
          style={{ 
            backgroundColor: 'var(--agriflow-pink)',
            color: 'white',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#d63866';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--agriflow-pink)';
          }}
        >
          <Save size={18} />
          Save Thresholds
        </button>
      </div>
    </div>
  );
}