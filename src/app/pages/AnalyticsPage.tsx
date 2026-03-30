import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

export function AnalyticsPage() {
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
          Analytics & Reports
        </h2>

        <div className="grid grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-xl text-center"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <BarChart3 className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--agriflow-pink)' }} />
            <h3 
              className="text-lg mb-2"
              style={{ 
                color: 'white',
                fontWeight: 600
              }}
            >
              Historical Analysis
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
              View historical temperature trends and patterns
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-xl text-center"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <TrendingUp className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--agriflow-safe)' }} />
            <h3 
              className="text-lg mb-2"
              style={{ 
                color: 'white',
                fontWeight: 600
              }}
            >
              Performance Reports
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
              Generate detailed performance reports
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="p-8 rounded-xl text-center"
            style={{ 
              backgroundColor: 'var(--agriflow-surface)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <Calendar className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--agriflow-warning)' }} />
            <h3 
              className="text-lg mb-2"
              style={{ 
                color: 'white',
                fontWeight: 600
              }}
            >
              Seasonal Insights
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.875rem' }}>
              Compare seasonal temperature variations
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 p-12 rounded-xl text-center"
          style={{ 
            backgroundColor: 'var(--agriflow-surface)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
        >
          <p 
            className="text-lg"
            style={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              fontWeight: 500
            }}
          >
            Advanced analytics features coming soon...
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
