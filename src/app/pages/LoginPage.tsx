import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Sprout, Mail, Lock, AlertCircle } from 'lucide-react';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ 
        backgroundColor: 'var(--agriflow-bg)',
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(232, 73, 122, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(232, 73, 122, 0.08) 0%, transparent 50%)'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ 
              backgroundColor: 'var(--agriflow-pink)',
              boxShadow: '0 10px 40px rgba(232, 73, 122, 0.3)'
            }}
          >
            <Sprout className="w-8 h-8 text-white" />
          </motion.div>
          
          <h1 
            className="text-3xl mb-2"
            style={{ 
              fontFamily: 'var(--font-ui)',
              fontWeight: 700,
              color: 'white'
            }}
          >
            AgriFlow Intelligence
          </h1>
          
          <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            Sign in to your monitoring dashboard
          </p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="p-8 rounded-2xl"
          style={{ 
            backgroundColor: 'var(--agriflow-surface)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
          }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 p-4 rounded-lg"
                style={{ 
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)'
                }}
              >
                <AlertCircle className="w-5 h-5" style={{ color: 'var(--agriflow-critical)' }} />
                <span style={{ color: 'var(--agriflow-critical)', fontSize: '0.875rem' }}>
                  {error}
                </span>
              </motion.div>
            )}

            <div>
              <label 
                htmlFor="email" 
                className="block mb-2"
                style={{ 
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                Email Address
              </label>
              <div className="relative">
                <Mail 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'rgba(255, 255, 255, 0.4)' }}
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@agriflow.com"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-lg transition-all"
                  style={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--agriflow-pink)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
              </div>
            </div>

            <div>
              <label 
                htmlFor="password" 
                className="block mb-2"
                style={{ 
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                Password
              </label>
              <div className="relative">
                <Lock 
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" 
                  style={{ color: 'rgba(255, 255, 255, 0.4)' }}
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-4 py-3 rounded-lg transition-all"
                  style={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    outline: 'none'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--agriflow-pink)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(232, 73, 122, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-lg font-semibold transition-all"
              style={{ 
                backgroundColor: isLoading ? 'rgba(232, 73, 122, 0.5)' : 'var(--agriflow-pink)',
                color: 'white',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 20px rgba(232, 73, 122, 0.3)'
              }}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </motion.button>
          </form>

          {/* Demo Credentials */}
          <div 
            className="mt-6 p-4 rounded-lg"
            style={{ 
              backgroundColor: 'rgba(232, 73, 122, 0.1)',
              border: '1px solid rgba(232, 73, 122, 0.2)'
            }}
          >
            <p 
              className="text-xs mb-2"
              style={{ 
                color: 'rgba(255, 255, 255, 0.7)',
                fontWeight: 600
              }}
            >
              Demo Credentials:
            </p>
            <div className="text-xs space-y-1" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              <div>• farmer@agriflow.com (any password)</div>
              <div>• admin@agriflow.com (any password)</div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8 text-sm"
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          © 2026 AgriFlow Intelligence. Empowering South African Farmers.
        </motion.p>
      </motion.div>
    </div>
  );
}