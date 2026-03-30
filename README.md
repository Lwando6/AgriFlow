# AgriFlow Intelligence

A production-ready agricultural temperature monitoring dashboard for South African farmers. Real-time IoT sensor data visualization with intelligent heat alerts and crop protection insights.

## 🎯 Project Overview

AgriFlow Intelligence is an AI-powered temperature monitoring platform designed for commercial farmers in Free State and Western Cape provinces. This MVP focuses on:

- **Real-time temperature monitoring** from farm sensors
- **Automated heat alerts** with configurable thresholds
- **Rule-based field intelligence** for irrigation decisions
- **Historical data analysis** with interactive charts
- **Built-in sensor simulator** for testing and demos

## 🚀 Features

### Core Features
- ✅ **Live Temperature Dashboard** - Hero display with color-coded states (safe/warning/critical)
- ✅ **Interactive Line Chart** - Recharts visualization with threshold reference lines
- ✅ **Smart Alert System** - Automatic warning and critical alerts
- ✅ **Field Intelligence Panel** - Rule-based insights for crop management
- ✅ **Sensor Simulator** - Generate test readings with configurable frequency
- ✅ **CSV Export** - Download temperature data for analysis
- ✅ **Time Range Filtering** - View live, today, or 7-day historical data

### Technical Features
- ✅ **Backend-Ready API Layer** - All endpoints configured and documented
- ✅ **Mock Data Fallback** - Works without backend for demos
- ✅ **Real-time Polling** - Auto-refresh with configurable intervals
- ✅ **LocalStorage Persistence** - Save threshold settings
- ✅ **Responsive Design** - Dark theme optimized for data density
- ✅ **South African Context** - SAST timezone, regional crop references

## 📁 Project Structure

```
/src
├── app/
│   ├── components/
│   │   ├── Navbar.tsx              # Top navigation with status indicators
│   │   ├── TemperatureHero.tsx     # Large current temp display
│   │   ├── DailyStats.tsx          # Min/Max/Avg cards
│   │   ├── LiveChart.tsx           # Recharts line chart with thresholds
│   │   ├── AlertsPanel.tsx         # Scrollable alert feed
│   │   ├── InsightsPanel.tsx       # Rule-based intelligence cards
│   │   ├── ThresholdSettings.tsx   # Configurable alert thresholds
│   │   └── SensorSimulator.tsx     # Test data generator
│   ├── hooks/
│   │   └── useTemperature.ts       # Custom hook for all API calls
│   ├── utils/
│   │   ├── mockData.ts             # Synthetic data generator
│   │   ├── insights.ts             # Rule-based insight logic
│   │   └── csvExport.ts            # CSV download utility
│   ├── config/
│   │   └── api.ts                  # API base URL configuration
│   └── App.tsx                     # Main app component
├── styles/
│   ├── fonts.css                   # DM Sans + Space Mono
│   └── theme.css                   # AgriFlow brand colors
```

## 🎨 Design System

### Brand Colors
- **Primary Pink**: `#E8497A` - Brand accent and interactive elements
- **Background**: `#1E2130` - Dark navy base
- **Surface**: `#2A2F45` - Card backgrounds
- **Safe**: `#22C55E` - Normal temperature state
- **Warning**: `#EAB308` - High temperature alert
- **Critical**: `#EF4444` - Dangerous temperature alert

### Typography
- **UI Text**: DM Sans (400, 500, 600, 700)
- **Temperature Numbers**: Space Mono (400, 700)

### Layout
- **3-Column Grid**: 30% (left) | 45% (center) | 25% (right)
- **Sharp Corners**: Minimal border radius, no bubbly aesthetics
- **Data-Dense**: Agricultural control room aesthetic

## 🔌 API Integration

### Configuration
All API calls are centralized in `src/app/hooks/useTemperature.ts`.

Set backend URL in `.env`:
```env
VITE_API_URL=http://localhost:3001/api
VITE_API_KEY=your_optional_api_key
```

### Available Endpoints
See `API_DOCUMENTATION.md` for complete specifications:

- `POST /api/readings` - Submit new temperature reading
- `GET /api/readings?range=live|today|week` - Fetch readings
- `GET /api/alerts` - Get recent alerts
- `GET /api/stats/daily` - Daily min/max/avg
- `GET /api/insights` - Rule-based insights
- `DELETE /api/readings/clear` - Clear all data (dev only)

### Backend Requirements
- **Database**: SQLite with `readings` and `alerts` tables
- **Tech Stack**: Node.js + Express OR FastAPI
- **Timezone**: UTC storage, SAST display
- **CORS**: Allow `http://localhost:5173`
- **Seeding**: 48 hours of diurnal pattern data on first run

Full schema and implementation details in `API_DOCUMENTATION.md`.

## 🧪 Sensor Simulator

The built-in simulator allows testing without physical sensors:

1. **Toggle ON** - Starts generating readings
2. **Set Frequency** - 1s, 2s, 5s, or 10s intervals
3. **Inject Spike** - Send 41.5°C reading to test critical alerts
4. **Last Sent** - Shows most recent simulated reading

All simulated readings are POSTed to the backend API (or stored locally if backend unavailable).

## 🎯 Usage Guide

### For Frontend Development
The app works immediately without a backend:
- Mock data auto-generates 48 hours of realistic readings
- All features functional in demo mode
- Banner shows: "⚠ Backend unavailable — displaying demo data"

### For Backend Integration
1. Start your backend server on `http://localhost:3001`
2. Implement endpoints per `API_DOCUMENTATION.md`
3. Frontend auto-detects backend and switches from mock data
4. Status banner disappears when backend connected

### For Farmers (End Users)
1. Enable sensor simulator or connect real IoT sensors
2. Monitor live temperature in hero display
3. Watch for color changes: Green → Yellow → Red
4. Check alerts panel for warnings
5. Review field intelligence for irrigation decisions
6. Export CSV data for reporting

## 🔧 Development

### Running the App
```bash
npm install
npm run dev
```

### Environment Variables
Copy `.env.example` to `.env` and configure:
```env
VITE_API_URL=http://localhost:3001/api
VITE_API_KEY=
```

### Polling Intervals
- **Live readings**: Every 2s (when simulator OFF)
- **Daily stats**: Every 10s
- **Alerts**: Every 5s
- **Insights**: Every 30s

### LocalStorage
- **Key**: `agriflow-thresholds`
- **Value**: `{ "warning": 28, "critical": 35 }`

## 📊 Data Flow

```
Sensor Simulator → POST /api/readings
                      ↓
                 Backend DB
                      ↓
    Frontend Polling (useTemperature hook)
                      ↓
    ┌─────────────────┴─────────────────┐
    ↓                 ↓                 ↓
Temperature Hero   Charts          Insights
    ↓                 ↓                 ↓
Daily Stats      Alerts Panel   Threshold Settings
```

## 🌍 South African Context

- **Regions**: Free State, Western Cape
- **Crops**: Maize, vineyards, general agriculture
- **Timezone**: SAST (UTC+2)
- **Language**: English with agricultural terminology
- **Use Case**: Commercial farms with IoT infrastructure

## 🚨 Alert Logic

### Warning Alert (Yellow)
- Triggered when: `temperature > warning threshold` (default 28°C)
- Action: Monitor crop hydration
- Display: Yellow border, ⚠ icon

### Critical Alert (Red)
- Triggered when: `temperature > critical threshold` (default 35°C)
- Action: Consider emergency irrigation
- Display: Red border, 🔴 icon

### Thresholds
- Configurable via UI (ThresholdSettings component)
- Persisted to localStorage
- Updates chart reference lines in real-time

## 📈 Insights Rules

Rule-based system generates 3-5 insights:

1. **Critical Consecutive**: 3 readings >35°C → Emergency irrigation recommended
2. **High Average**: Daily avg >30°C for 3 days → Monitor hydration
3. **Today's Peak**: Current = max today → Optimal irrigation time
4. **Rapid Drop**: >5°C drop in 5 readings → Frost risk warning
5. **Normal**: Default when all safe → No action required

## 🎨 UI/UX Features

- **Pulsing animation** on live temperature updates
- **Smooth chart transitions** as data arrives
- **Alert cards slide in** from right when triggered
- **Color-coded states** throughout UI
- **Monospace fonts** for numeric data
- **Professional dark theme** for extended monitoring sessions

## 🔐 Security Notes

- API key placeholder included in all requests
- No authentication/login in MVP (single-user device assumption)
- Not designed for PII or sensitive data collection
- Intended for private farm network deployment

## 📦 Dependencies

### Core
- React 18.3.1
- Recharts 2.15.2 (charts)
- date-fns 3.6.0 (date formatting)
- lucide-react 0.487.0 (icons)

### Build
- Vite 6.3.5
- Tailwind CSS 4.1.12
- TypeScript (via Vite)

## 📝 License

This is a real product MVP for AgriFlow Intelligence.

## 🤝 Support

For backend integration questions, see `API_DOCUMENTATION.md`.

For UI/UX questions, check component source files (heavily commented).

---

**Built for South African agriculture. Made with ❤️ for farmers.**
