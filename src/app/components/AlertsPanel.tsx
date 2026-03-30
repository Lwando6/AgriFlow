import { AlertTriangle, AlertCircle } from 'lucide-react';
import { Alert } from '../utils/mockData';
import { format } from 'date-fns';

interface AlertsPanelProps {
  alerts: Alert[];
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  const formatTime = (timestamp: string) => {
    try {
      return format(new Date(timestamp), 'HH:mm:ss');
    } catch {
      return '--:--:--';
    }
  };

  return (
    <div 
      className="p-6 rounded-xl h-full flex flex-col"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div 
          className="text-sm uppercase tracking-widest"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 700
          }}
        >
          ACTIVE ALERTS
        </div>
        {alerts.length > 0 && (
          <div 
            className="px-2 py-1 rounded-full text-xs"
            style={{ 
              backgroundColor: 'var(--agriflow-critical)',
              color: 'white',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700
            }}
          >
            {alerts.length}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {alerts.length === 0 ? (
          <div 
            className="py-12 text-center"
            style={{ 
              color: 'var(--agriflow-safe)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            <div className="text-3xl mb-2">✓</div>
            <div>No active alerts — all readings normal</div>
          </div>
        ) : (
          alerts.slice(0, 10).map((alert, index) => {
            const isCritical = alert.alert_type === 'critical';
            const color = isCritical ? 'var(--agriflow-critical)' : 'var(--agriflow-warning)';
            const Icon = isCritical ? AlertCircle : AlertTriangle;

            return (
              <div 
                key={alert.id}
                className="p-4 rounded-lg animate-in slide-in-from-right"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  borderLeft: `3px solid ${color}`,
                  animationDelay: `${index * 50}ms`
                }}
              >
                <div className="flex items-start gap-3">
                  <Icon size={18} style={{ color, marginTop: '2px' }} />
                  <div className="flex-1">
                    <div 
                      className="mb-1"
                      style={{ 
                        color: color,
                        fontFamily: 'var(--font-ui)',
                        fontWeight: 600,
                        fontSize: '0.875rem'
                      }}
                    >
                      {isCritical ? '🔴 Critical Heat Risk' : '⚠ High Heat Warning'}
                    </div>
                    <div 
                      className="mb-2"
                      style={{ 
                        color: 'white',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1.125rem',
                        fontWeight: 700
                      }}
                    >
                      {alert.temperature.toFixed(1)}°C
                    </div>
                    <div 
                      className="text-xs"
                      style={{ 
                        color: 'rgba(255, 255, 255, 0.5)',
                        fontFamily: 'var(--font-ui)'
                      }}
                    >
                      {formatTime(alert.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}