import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Home, AlertCircle } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--agriflow-bg)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
          style={{ backgroundColor: 'rgba(232, 73, 122, 0.2)' }}
        >
          <AlertCircle className="w-10 h-10" style={{ color: 'var(--agriflow-pink)' }} />
        </motion.div>

        <h1 
          className="text-6xl mb-4"
          style={{ 
            color: 'white',
            fontWeight: 700,
            fontFamily: 'var(--font-mono)'
          }}
        >
          404
        </h1>

        <h2 
          className="text-2xl mb-4"
          style={{ 
            color: 'white',
            fontWeight: 600
          }}
        >
          Page Not Found
        </h2>

        <p 
          className="mb-8"
          style={{ 
            color: 'rgba(255, 255, 255, 0.6)',
            maxWidth: '400px'
          }}
        >
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link to="/dashboard" style={{ textDecoration: 'none' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg"
            style={{ 
              backgroundColor: 'var(--agriflow-pink)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            <Home className="w-5 h-5" />
            Back to Dashboard
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}
