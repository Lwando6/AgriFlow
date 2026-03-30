import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, User, LogOut, ChevronDown, Download } from 'lucide-react';

export function TopBar() {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header 
      className="h-16 flex items-center justify-between px-6 border-b"
      style={{ 
        backgroundColor: 'var(--agriflow-surface)',
        borderColor: 'rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Page Title - Dynamic based on route */}
      <div>
        <h1 
          className="text-xl"
          style={{ 
            color: 'white',
            fontWeight: 600,
            fontFamily: 'var(--font-ui)'
          }}
        >
          Temperature Monitoring
        </h1>
        <p 
          className="text-sm"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Real-time crop temperature analysis
        </p>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-lg transition-all"
          style={{ 
            backgroundColor: 'rgba(0, 0, 0, 0.2)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'rgba(255, 255, 255, 0.7)',
            cursor: 'pointer'
          }}
        >
          <Bell className="w-5 h-5" />
          <span 
            className="absolute top-1 right-1 w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--agriflow-critical)' }}
          />
        </motion.button>

        {/* User Menu */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-3 px-4 py-2 rounded-lg transition-all"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer'
            }}
          >
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: 'var(--agriflow-pink)' }}
            >
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="text-left">
              <div 
                className="text-sm"
                style={{ 
                  color: 'white',
                  fontWeight: 600,
                  lineHeight: 1.2
                }}
              >
                {user?.name}
              </div>
              <div 
                className="text-xs"
                style={{ 
                  color: 'rgba(255, 255, 255, 0.6)',
                  lineHeight: 1.2
                }}
              >
                {user?.role}
              </div>
            </div>
            <ChevronDown 
              className="w-4 h-4"
              style={{ 
                color: 'rgba(255, 255, 255, 0.6)',
                transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s'
              }}
            />
          </motion.button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-56 rounded-lg overflow-hidden shadow-xl z-50"
                style={{ 
                  backgroundColor: 'var(--agriflow-surface)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="p-4 border-b" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
                  <div 
                    className="text-sm mb-1"
                    style={{ 
                      color: 'white',
                      fontWeight: 600
                    }}
                  >
                    {user?.name}
                  </div>
                  <div 
                    className="text-xs"
                    style={{ color: 'rgba(255, 255, 255, 0.6)' }}
                  >
                    {user?.email}
                  </div>
                  <div 
                    className="text-xs mt-1 px-2 py-1 rounded inline-block"
                    style={{ 
                      backgroundColor: 'rgba(232, 73, 122, 0.2)',
                      color: 'var(--agriflow-pink)'
                    }}
                  >
                    {user?.farm}
                  </div>
                </div>

                <div className="p-2">
                  <motion.button
                    whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left"
                    style={{ 
                      border: 'none',
                      cursor: 'pointer',
                      backgroundColor: 'transparent'
                    }}
                  >
                    <LogOut className="w-4 h-4" style={{ color: 'var(--agriflow-critical)' }} />
                    <span 
                      className="text-sm"
                      style={{ 
                        color: 'var(--agriflow-critical)',
                        fontWeight: 500
                      }}
                    >
                      Sign Out
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
