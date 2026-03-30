import { Lightbulb } from 'lucide-react';
import { format } from 'date-fns';

interface Insight {
  id: number;
  text: string;
  timestamp: string;
  icon: string;
}

interface InsightsPanelProps {
  insights: Insight[];
}

export function InsightsPanel({ insights }: InsightsPanelProps) {
  const formatTime = (timestamp: string) => {
    try {
      return format(new Date(timestamp), 'HH:mm');
    } catch {
      return '--:--';
    }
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
        <Lightbulb size={18} style={{ color: 'var(--agriflow-pink)' }} />
        <div 
          className="text-sm uppercase tracking-widest"
          style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 700
          }}
        >
          FIELD INTELLIGENCE
        </div>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div 
            key={insight.id}
            className="p-4 rounded-lg animate-in fade-in"
            style={{ 
              backgroundColor: 'rgba(232, 73, 122, 0.05)',
              border: '1px solid rgba(232, 73, 122, 0.2)',
              animationDelay: `${index * 100}ms`
            }}
          >
            <div className="flex items-start gap-3">
              <div 
                className="text-xl"
                style={{ marginTop: '2px' }}
              >
                {insight.icon}
              </div>
              <div className="flex-1">
                <div 
                  className="mb-2"
                  style={{ 
                    color: 'white',
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.875rem',
                    lineHeight: '1.5'
                  }}
                >
                  {insight.text}
                </div>
                <div 
                  className="text-xs"
                  style={{ 
                    color: 'rgba(255, 255, 255, 0.4)',
                    fontFamily: 'var(--font-ui)'
                  }}
                >
                  Analysis updated: {formatTime(insight.timestamp)}
                </div>
              </div>
            </div>
          </div>
        ))}

        {insights.length === 0 && (
          <div 
            className="py-8 text-center"
            style={{ 
              color: 'rgba(255, 255, 255, 0.5)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            Analyzing sensor data...
          </div>
        )}
      </div>
    </div>
  );
}