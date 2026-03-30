import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Settings, 
  Sprout,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-72 flex flex-col"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        borderRight: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Logo */}
      <div className="p-6 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'var(--agriflow-pink)' }}
          >
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <div 
              className="font-bold"
              style={{ 
                fontSize: '1.125rem',
                color: 'white',
                fontFamily: 'var(--font-ui)'
              }}
            >
              AgriFlow
            </div>
            <div 
              className="text-xs"
              style={{ color: 'rgba(255, 255, 255, 0.6)' }}
            >
              Intelligence Platform
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                style={{ textDecoration: 'none' }}
              >
                <motion.div
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer"
                  style={{ 
                    backgroundColor: isActive ? 'rgba(232, 73, 122, 0.15)' : 'transparent',
                    color: isActive ? 'var(--agriflow-pink)' : 'rgba(255, 255, 255, 0.7)',
                    border: isActive ? '1px solid rgba(232, 73, 122, 0.3)' : '1px solid transparent'
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-indicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r"
                      style={{ backgroundColor: 'var(--agriflow-pink)' }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  <Icon className="w-5 h-5" />
                  <span 
                    className="flex-1"
                    style={{ 
                      fontWeight: isActive ? 600 : 500,
                      fontSize: '0.9375rem'
                    }}
                  >
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer Info */}
      <div 
        className="p-4 m-4 rounded-xl"
        style={{ 
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--agriflow-safe)' }}
          />
          <span 
            className="text-xs"
            style={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 600
            }}
          >
            System Status
          </span>
        </div>
        <p 
          className="text-xs"
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          All sensors operational
        </p>
      </div>
    </motion.aside>
  );
}