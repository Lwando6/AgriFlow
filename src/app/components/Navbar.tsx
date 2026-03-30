import { Droplet, Download, RotateCcw } from 'lucide-react';

interface NavbarProps {
  connectionStatus: 'online' | 'offline';
  onExport: () => void;
  onReset: () => void;
  isUsingMockData: boolean;
}

export function Navbar({ connectionStatus, onExport, onReset, isUsingMockData }: NavbarProps) {
  return (
    <nav 
      className="px-8 py-4 flex items-center justify-between border-b"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        fontFamily: 'var(--font-ui)'
      }}
    >
      <div className="flex items-center gap-3">
        <Droplet 
          size={32} 
          style={{ color: 'var(--agriflow-pink)' }}
          fill="var(--agriflow-pink)"
        />
        <h1 
          className="text-2xl tracking-tight"
          style={{ 
            fontFamily: 'var(--font-ui)',
            fontWeight: 700,
            color: 'white'
          }}
        >
          AgriFlow<span style={{ color: 'var(--agriflow-pink)' }}> Intelligence</span>
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {isUsingMockData && (
          <div 
            className="px-3 py-1 rounded text-sm flex items-center gap-2"
            style={{ 
              backgroundColor: 'rgba(234, 179, 8, 0.1)',
              color: 'var(--agriflow-warning)',
              fontFamily: 'var(--font-ui)'
            }}
          >
            ⚠ Backend unavailable — displaying demo data
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <div 
            className={`w-2 h-2 rounded-full ${
              connectionStatus === 'online' ? 'animate-pulse' : ''
            }`}
            style={{ 
              backgroundColor: connectionStatus === 'online' 
                ? 'var(--agriflow-safe)' 
                : '#6b7280'
            }}
          />
          <span 
            className="text-sm uppercase tracking-wider"
            style={{ 
              color: connectionStatus === 'online' 
                ? 'var(--agriflow-safe)' 
                : '#9ca3af',
              fontFamily: 'var(--font-ui)',
              fontWeight: 600
            }}
          >
            {connectionStatus === 'online' ? 'SENSOR CONNECTED' : 'SENSOR OFFLINE'}
          </span>
        </div>

        <button
          onClick={onExport}
          className="px-4 py-2 rounded flex items-center gap-2 transition-colors"
          style={{ 
            backgroundColor: 'transparent',
            border: '1px solid var(--agriflow-pink)',
            color: 'var(--agriflow-pink)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(232, 73, 122, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <Download size={18} />
          Export CSV
        </button>

        <button
          onClick={onReset}
          className="px-4 py-2 rounded flex items-center gap-2 transition-colors"
          style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
            fontFamily: 'var(--font-ui)',
            fontWeight: 600
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
          }}
        >
          <RotateCcw size={18} />
          Reset Demo Data
        </button>
      </div>
    </nav>
  );
}
