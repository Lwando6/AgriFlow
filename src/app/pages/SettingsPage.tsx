import { motion } from 'motion/react';
import { Settings as SettingsIcon, Bell, Database, Shield, Globe } from 'lucide-react';

export function SettingsPage() {
  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 
          className="text-2xl mb-6"
          style={{ 
            color: 'white',
            fontWeight: 700,
            fontFamily: 'var(--font-ui)'
          }}
        >
          System Settings
        </h2>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(232, 73, 122, 0.2)' }}
              >
                <Bell className="w-6 h-6" style={{ color: 'var(--agriflow-pink)' }} />
              </div>
              <div>
                <h3 
                  className="text-lg"
                  style={{ 
                    color: 'white',
                    fontWeight: 600
                  }}
                >
                  Notification Settings
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
                  Configure alert notifications and email preferences
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)' }}
              >
                <Database className="w-6 h-6" style={{ color: 'var(--agriflow-safe)' }} />
              </div>
              <div>
                <h3 
                  className="text-lg"
                  style={{ 
                    color: 'white',
                    fontWeight: 600
                  }}
                >
                  Data Management
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
                  Manage data retention and backup settings
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(234, 179, 8, 0.2)' }}
              >
                <Shield className="w-6 h-6" style={{ color: 'var(--agriflow-warning)' }} />
              </div>
              <div>
                <h3 
                  className="text-lg"
                  style={{ 
                    color: 'white',
                    fontWeight: 600
                  }}
                >
                  Security & Privacy
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
                  Configure security settings and user permissions
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'rgba(96, 165, 250, 0.2)' }}
              >
                <Globe className="w-6 h-6" style={{ color: '#60A5FA' }} />
              </div>
              <div>
                <h3 
                  className="text-lg"
                  style={{ 
                    color: 'white',
                    fontWeight: 600
                  }}
                >
                  API Configuration
                </h3>
                <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
                  Manage API endpoints and integration settings
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
