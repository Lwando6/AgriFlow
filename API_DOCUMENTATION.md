# AgriFlow Intelligence - API Documentation

## Base URL
```
http://localhost:3001/api
```

Configure in `.env` file:
```
VITE_API_URL=http://localhost:3001/api
VITE_API_KEY=your_api_key_here
```

---

## Authentication

All requests include an optional API key header:
```
X-API-Key: your_api_key_here
```

---

## Endpoints

### 1. POST /api/readings

Create a new temperature reading.

**Request Body:**
```json
{
  "temperature": 32.5,
  "timestamp": "2026-03-30T14:32:05.000Z"  // Optional, defaults to current time
}
```

**Response:** `201 Created`
```json
{
  "id": 123,
  "temperature": 32.5,
  "timestamp": "2026-03-30T14:32:05.000Z",
  "alert_triggered": true,
  "alert_type": "warning"  // "warning" | "critical" | null
}
```

**Logic:**
- If temperature > critical threshold (default 35°C): create critical alert
- If temperature > warning threshold (default 28°C): create warning alert
- Store reading in `readings` table
- If alert triggered, create entry in `alerts` table

---

### 2. GET /api/readings

Fetch temperature readings by time range.

**Query Parameters:**
- `range`: `"live"` | `"today"` | `"week"` (default: `"live"`)

**Behavior:**
- `live`: Return last 30 readings
- `today`: Return all readings from current calendar day (00:00 SAST to now)
- `week`: Return last 7 days, aggregated by hour (average per hour)

**Response:** `200 OK`
```json
[
  {
    "id": 123,
    "temperature": 32.5,
    "timestamp": "2026-03-30T14:32:05.000Z",
    "alert_triggered": true,
    "alert_type": "warning"
  },
  // ... more readings
]
```

---

### 3. GET /api/alerts

Fetch recent alerts.

**Response:** `200 OK`
```json
[
  {
    "id": 45,
    "reading_id": 123,
    "temperature": 36.2,
    "alert_type": "critical",
    "threshold_exceeded": 35,
    "timestamp": "2026-03-30T14:32:05.000Z"
  },
  // ... last 20 alerts
]
```

**Logic:**
- Return last 20 alerts ordered by timestamp DESC
- Each alert links to the reading that triggered it

---

### 4. GET /api/stats/daily

Get min, max, and average temperature for today.

**Response:** `200 OK`
```json
{
  "min": 18.2,
  "max": 38.5,
  "avg": 28.7
}
```

**Logic:**
- Calculate from all readings in current calendar day (00:00 SAST to now)
- Return 0 for all values if no readings today

---

### 5. GET /api/insights

Generate rule-based insights from recent readings.

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "text": "⚡ Critical: Crop stress risk detected. Consider emergency irrigation.",
    "timestamp": "2026-03-30T14:32:05.000Z",
    "icon": "⚡"
  },
  // ... more insights
]
```

**Rules to Implement:**

a) **Critical Consecutive Readings**
   - If last 3 readings > 35°C
   - Return: "⚡ Critical: Crop stress risk detected. Consider emergency irrigation."

b) **High Average Over Days**
   - If daily average > 30°C for 3+ consecutive days
   - Return: "📈 Temperature has been above optimal range for 3 consecutive days. Monitor crop hydration."

c) **Today's Peak**
   - If current reading is highest today
   - Return: "🔺 Current reading is today's peak temperature."

d) **Rapid Temperature Drop**
   - If temperature dropped >5°C in last 5 readings
   - Return: "📉 Rapid temperature drop detected. Monitor for overnight frost risk."

e) **Default (All Normal)**
   - Return: "✅ Conditions are within optimal range. No immediate action required."

Return max 5 insights.

---

### 6. DELETE /api/readings/clear

Clear all readings and alerts (development only).

**Response:** `200 OK`
```json
{
  "message": "All data cleared successfully",
  "readings_deleted": 1234,
  "alerts_deleted": 45
}
```

---

## Database Schema

### Table: `readings`
```sql
CREATE TABLE readings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  temperature REAL NOT NULL,
  timestamp TEXT NOT NULL,  -- ISO 8601 format
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

### Table: `alerts`
```sql
CREATE TABLE alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  reading_id INTEGER,
  temperature REAL,
  alert_type TEXT,  -- 'warning' | 'critical'
  threshold_exceeded REAL,
  timestamp TEXT,
  FOREIGN KEY (reading_id) REFERENCES readings(id)
);
```

---

## Initial Data Seeding

On first run, seed the database with 48 hours of synthetic data:
- Generate readings every 10 minutes
- Use realistic diurnal pattern:
  - Cooler at night: 18-24°C (00:00-06:00)
  - Morning warmup: 24-32°C (06:00-12:00)
  - Peak heat: 32-42°C (12:00-16:00)
  - Evening cooldown: 28-22°C (16:00-00:00)
- Add random variation: ±2-4°C
- Create alerts for readings exceeding thresholds

---

## CORS Configuration

The backend should allow requests from:
```
http://localhost:5173  (Vite dev server)
http://localhost:3000  (Common React port)
```

---

## Timezone

All timestamps should be in UTC, but display in SAST (UTC+2) on the frontend.

---

## Error Responses

**400 Bad Request**
```json
{
  "error": "Invalid temperature value",
  "details": "Temperature must be between -50 and 100"
}
```

**500 Internal Server Error**
```json
{
  "error": "Database error",
  "details": "Could not save reading"
}
```

---

## Frontend Fallback

The frontend automatically falls back to mock data if any endpoint fails, ensuring the UI remains functional during backend development.

A banner displays: "⚠ Backend unavailable — displaying demo data"
