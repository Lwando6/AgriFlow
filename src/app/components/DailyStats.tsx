import { TrendingDown, Activity, TrendingUp } from 'lucide-react';

interface DailyStatsProps {
  min: number;
  max: number;
  avg: number;
}

export function DailyStats({ min, max, avg }: DailyStatsProps) {
  const stats = [
    { 
      label: 'MIN', 
      value: min, 
      icon: TrendingDown, 
      color: 'var(--agriflow-safe)' 
    },
    { 
      label: 'AVG', 
      value: avg, 
      icon: Activity, 
      color: 'var(--agriflow-pink)' 
    },
    { 
      label: 'MAX', 
      value: max, 
      icon: TrendingUp, 
      color: 'var(--agriflow-warning)' 
    }
  ];

  return (
    <div 
      className="grid grid-cols-3 gap-4 p-4 rounded-xl"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div 
            key={stat.label}
            className="p-4 rounded-lg"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon size={16} style={{ color: stat.color }} />
              <div 
                className="text-xs uppercase tracking-widest"
                style={{ 
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontFamily: 'var(--font-ui)',
                  fontWeight: 600
                }}
              >
                {stat.label}
              </div>
            </div>
            <div 
              className="text-3xl"
              style={{ 
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                color: stat.color
              }}
            >
              {stat.value > 0 ? `${stat.value.toFixed(1)}°` : '--.-°'}
            </div>
          </div>
        );
      })}
    </div>
  );
}