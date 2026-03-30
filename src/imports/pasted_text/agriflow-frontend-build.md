## FRONTEND BUILD INSTRUCTIONS

Build the complete React frontend for AgriFlow Intelligence with the following 
requirements:

### Component Architecture

Structure the app with these components:
- App.jsx — root layout, global state, polling logic
- components/TemperatureHero.jsx — large current temp display with color states
- components/LiveChart.jsx — Recharts line chart with reference lines
- components/AlertsPanel.jsx — scrollable alert feed
- components/InsightsPanel.jsx — rule-based insight cards
- components/SensorSimulator.jsx — simulation controls
- components/ThresholdSettings.jsx — editable warning/critical thresholds
- components/DailyStats.jsx — min/avg/max stat cards
- components/Navbar.jsx — logo, status indicator, export + reset buttons
- hooks/useTemperature.js — custom hook managing all API calls and polling
- utils/insights.js — rule-based insight logic (runs on fetched data client-side)
- utils/alerts.js — threshold checking logic
- utils/csvExport.js — CSV generation utility
- config/api.js — centralised base URL config (defaults to 
  http://localhost:3001) so switching to production backend requires 
  one line change

---

### API Integration Layer

In config/api.js define:

  export const API_BASE = import.meta.env.VITE_API_URL || 
  'http://localhost:3001/api'

In hooks/useTemperature.js implement all data fetching:

  - fetchCurrentReading()    → GET /api/readings?range=live (last 1)
  - fetchReadings(range)     → GET /api/readings?range=live|today|week
  - fetchAlerts()            → GET /api/alerts
  - fetchDailyStats()        → GET /api/stats/daily
  - fetchInsights()          → GET /api/insights
  - postReading(temp)        → POST /api/readings { temperature, timestamp }
  - clearData()              → DELETE /api/readings/clear

All fetch calls must:
  - Use async/await with try/catch
  - Return { data, error, loading } states
  - Include an Authorization header placeholder: 
    headers: { 'Content-Type': 'application/json', 
    'X-API-Key': import.meta.env.VITE_API_KEY || '' }
  - Log errors to console with endpoint context for easy debugging

---

### Polling & Real-Time Behaviour

In useTemperature.js set up polling with useEffect + setInterval:
  - LIVE mode: poll GET /api/readings?range=live every 2 seconds
  - Stats refresh: every 10 seconds
  - Insights refresh: every 30 seconds
  - Alerts refresh: every 5 seconds
  - Clear all intervals on component unmount (cleanup function)
  - Pause polling when simulator toggle is OFF to avoid redundant calls

Simulator logic (client-side):
  - When simulator is ON, generate a random temperature between 20–45°C
  - POST to /api/readings at the selected frequency (1s/2s/5s/10s)
  - "Inject Spike" sends exactly 41.5°C immediately
  - Update a lastSent state: { temperature, timestamp } shown in the UI

---

### State Management

Manage all state in App.jsx and pass via props (no Redux needed):

  const [readings, setReadings] = useState([])
  const [alerts, setAlerts] = useState([])
  const [insights, setInsights] = useState([])
  const [dailyStats, setDailyStats] = useState({ min: null, avg: null, 
  max: null })
  const [thresholds, setThresholds] = useState({ warning: 28, critical: 35 })
  const [timeRange, setTimeRange] = useState('live')
  const [simulatorOn, setSimulatorOn] = useState(false)
  const [simulatorFrequency, setSimulatorFrequency] = useState(2000)
  const [connectionStatus, setConnectionStatus] = useState('offline')
  const [isLoading, setIsLoading] = useState(true)

Thresholds must persist to localStorage:
  - On mount: load from localStorage or use defaults
  - On save: write to localStorage + update state + re-render chart lines

---

### Mock Data Fallback (Critical for Frontend Dev)

When the backend is unavailable (fetch returns an error), automatically 
fall back to locally generated mock data so the frontend remains fully 
interactive and demonstrable without a running backend:

In utils/mockData.js generate:
  - 48 hours of synthetic readings with realistic diurnal pattern 
    (cooler at night 18–24°C, hotter midday 30–42°C)
  - 5 sample alerts (mix of warning and critical types)
  - 3 sample insights
  - Computed daily stats from the synthetic readings

Show a subtle banner when running on mock data: 
  "⚠ Backend unavailable — displaying demo data"

---

### Chart Requirements (LiveChart.jsx)

Use Recharts ResponsiveContainer + LineChart:
  - Data: array of { timestamp, temperature } from readings state
  - X-axis: formatted time (HH:mm) from timestamp
  - Y-axis: fixed domain [10, 50], label "°C"
  - Line: strokeWidth={2}, dot={false}, animationDuration={300}
  - Two ReferenceLine components:
      <ReferenceLine y={thresholds.warning} stroke="#EAB308" 
      strokeDasharray="4 4" label="Warning" />
      <ReferenceLine y={thresholds.critical} stroke="#EF4444" 
      strokeDasharray="4 4" label="Critical" />
  - Thresholds must be props so chart re-renders when user updates them
  - Custom Tooltip showing exact temperature + full timestamp
  - Time range toggle (LIVE / TODAY / 7 DAYS) above the chart — changing 
    range calls fetchReadings(range) and updates readings state

---

### CSV Export (utils/csvExport.js)

  export function exportCSV(readings) {
    const headers = ['ID','Timestamp','Temperature (°C)',
    'Alert Triggered','Alert Type']
    const rows = readings.map(r => [r.id, r.timestamp, r.temperature, 
      r.alert_triggered ? 'Yes' : 'No', r.alert_type || ''])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `agriflow-readings-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

---

### Environment Variables

Create a .env.example file in the project root:

  VITE_API_URL=http://localhost:3001/api
  VITE_API_KEY=

And a .env file pre-filled with localhost defaults so the app runs 
immediately with no configuration.

---

### Backend-Ready Checklist

Before considering the frontend complete, verify:
  ✅ Every UI element is driven by API data (no hardcoded values in components)
  ✅ All API endpoints are called through useTemperature.js (no inline fetches)
  ✅ API base URL is configurable via environment variable
  ✅ Auth header placeholder exists on every request
  ✅ Mock fallback activates automatically on fetch failure
  ✅ Thresholds are passed to chart as props (not hardcoded in chart component)
  ✅ CSV export uses live readings from state
  ✅ Simulator POSTs to the real endpoint (not just updates local state)
  ✅ All intervals are cleaned up on unmount
  ✅ Console errors include endpoint name for easy backend debugging