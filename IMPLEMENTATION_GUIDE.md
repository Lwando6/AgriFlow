# AgriFlow Intelligence - Professional Dashboard

## Overview

AgriFlow Intelligence is a professional-grade agricultural temperature monitoring platform designed for commercial farmers in South Africa. The application features a comprehensive authentication system, multi-page dashboard, real-time monitoring, AI-powered insights, and a modern dark-themed UI.

## 🚀 New Features

### Authentication System
- **Professional Login Page** with animated UI
- **User Context** for session management
- **Protected Routes** ensuring secure access
- **Demo Credentials**:
  - `farmer@agriflow.com` (Farm Manager)
  - `admin@agriflow.com` (Administrator)
  - Use any password for demo access

### Multi-Page Dashboard
- **Dashboard** - Real-time monitoring with comprehensive overview
- **Analytics** - Historical analysis and reporting (coming soon)
- **Settings** - System configuration and preferences
- **404 Page** - Custom error page

### Enhanced UI/UX
- **Sidebar Navigation** with active state indicators
- **Top Bar** with user profile menu and notifications
- **Quick Stats Cards** showing key metrics at a glance
- **Smooth Animations** using Motion (Framer Motion)
- **Toast Notifications** for user feedback
- **Loading States** for better user experience
- **Responsive Design** adapting to all screen sizes

### Improved Components
- **TemperatureHero** - Enhanced with smooth number transitions and live indicator
- **LiveChart** - Rounded corners and improved visual consistency
- **All Cards** - Unified rounded-xl style for professional look

## 📁 Project Structure

```
/src/app/
├── components/          # Reusable UI components
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── TopBar.tsx      # Top navigation bar
│   ├── TemperatureHero.tsx
│   ├── LiveChart.tsx
│   ├── AlertsPanel.tsx
│   ├── InsightsPanel.tsx
│   └── ...
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication state management
├── pages/              # Page components
│   ├── LoginPage.tsx   # Authentication page
│   ├── DashboardPage.tsx # Main dashboard
│   ├── AnalyticsPage.tsx # Analytics & reports
│   ├── SettingsPage.tsx  # Settings
│   └── NotFoundPage.tsx  # 404 error page
├── layouts/            # Layout wrappers
│   ├── AuthLayout.tsx     # Wrapper for auth pages
│   └── DashboardLayout.tsx # Wrapper for dashboard pages
├── hooks/              # Custom React hooks
│   └── useTemperature.ts
├── utils/              # Utility functions
├── config/             # Configuration files
├── routes.tsx          # React Router configuration
└── App.tsx             # Main app entry point
```

## 🎨 Design System

### Colors
- **Primary**: #E8497A (Pink) - Brand color
- **Background**: #1E2130 (Dark Navy)
- **Surface**: #2A2F45 (Card backgrounds)
- **Safe**: #22C55E (Green)
- **Warning**: #EAB308 (Yellow)
- **Critical**: #EF4444 (Red)

### Typography
- **UI Font**: DM Sans (400, 500, 600, 700)
- **Monospace**: Space Mono (400, 700)

### Border Radius
- Cards and major sections: `rounded-xl` (12px)
- Buttons and inputs: `rounded-lg` (8px)

## 🔐 Authentication Flow

1. User lands on `/` (Login page)
2. Enters credentials (demo accounts work with any password)
3. AuthContext validates and stores user session
4. Redirected to `/dashboard`
5. All dashboard routes are protected
6. User can logout from profile menu

## 🛣️ Routes

- `/` - Login page
- `/dashboard` - Main dashboard
- `/dashboard/analytics` - Analytics page
- `/dashboard/settings` - Settings page
- `*` - 404 page

## 🔧 Key Technologies

- **React Router 7** - Navigation and routing
- **Motion (Framer Motion)** - Smooth animations
- **Recharts** - Data visualization
- **Sonner** - Toast notifications
- **Lucide React** - Icon library
- **date-fns** - Date formatting
- **Tailwind CSS v4** - Styling

## 📊 Dashboard Features

### Quick Stats
- **Current Temperature** with trend indicator
- **Today's Average** temperature
- **Active Alerts** count
- **Data Points** collected

### Live Monitoring
- Real-time temperature chart
- Threshold reference lines
- Time range filtering (LIVE/TODAY/7 DAYS)
- Color-coded status indicators

### Control Panel
- **Sensor Simulator** for testing
- **Threshold Settings** for alerts
- **Export CSV** functionality
- **Reset Data** option

### AI Insights
- Rule-based crop management recommendations
- Temperature trend analysis
- Automated alerts

## 🚦 Data Flow

1. **useTemperature Hook** manages all data fetching
2. **Automatic Fallback** to mock data when backend unavailable
3. **Polling Intervals**:
   - Readings: Every 2 seconds (live mode)
   - Alerts: Every 5 seconds
   - Stats: Every 10 seconds
   - Insights: Every 30 seconds

## 🎯 User Experience Improvements

### Visual Feedback
- Button hover and tap animations
- Page transition animations
- Loading spinners
- Success/error toast notifications
- Live indicator dots

### Navigation
- Active route highlighting
- Smooth sidebar animations
- Breadcrumb-style page titles
- Profile dropdown menu

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Clear visual hierarchy

## 🔄 State Management

### AuthContext
- User authentication state
- Login/logout functions
- Session persistence with localStorage
- Protected route enforcement

### Local Component State
- Temperature data (via useTemperature hook)
- UI state (modals, dropdowns, etc.)
- Form inputs
- Threshold settings (persisted to localStorage)

## 📱 Responsive Design

The application is fully responsive:
- **Desktop**: Full 3-column layout
- **Tablet**: Adjusted grid columns
- **Mobile**: Stacked single column (recommended for dashboard use on desktop)

## 🔐 Security Notes

⚠️ **Demo Mode**: Current implementation uses client-side authentication for demonstration purposes. In production:
- Implement proper backend authentication
- Use secure JWT tokens
- Add refresh token mechanism
- Implement role-based access control (RBAC)
- Add HTTPS enforcement
- Implement rate limiting

## 🚀 Future Enhancements

- [ ] Complete Analytics page with historical data
- [ ] User management system
- [ ] Export reports in multiple formats
- [ ] Mobile companion app
- [ ] Multi-sensor support
- [ ] Weather integration
- [ ] Push notifications
- [ ] Data backup and restore
- [ ] Custom dashboard layouts
- [ ] Dark/light theme toggle

## 📝 Development

### Running the Application
```bash
npm install
npm run dev
```

### Building for Production
```bash
npm run build
```

## 🙏 Credits

Built for commercial farmers in South Africa with ❤️ by the AgriFlow Intelligence Team.

---

**Last Updated**: March 30, 2026
