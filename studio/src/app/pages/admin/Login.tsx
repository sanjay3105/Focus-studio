import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft, Camera, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { auth } from '../../../lib/firebase';
import { useAuth } from '../../../context/AuthContext';

export default function Login() {
  const { user, loading, isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const fromPath =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/dashboard';

  useEffect(() => {
    if (!loading && user) {
      navigate(fromPath, { replace: true });
    }
  }, [user, loading, navigate, fromPath]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!auth || !isConfigured) {
      setError('Firebase authentication is not configured in environment variables.');
      return;
    }

    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate(fromPath, { replace: true });
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setError('Invalid email or password. Please check your credentials.');
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait a moment and try again.');
      } else {
        setError('Sign-in failed. Please verify your connection and credentials.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] dark:bg-[#1A1512] flex items-center justify-center p-6 transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md bg-white dark:bg-[#241D1A] rounded-3xl p-8 md:p-10 shadow-xl border border-[#E9E1D8] dark:border-[#3A302B]"
      >
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8]/60 dark:border-[#3A302B] rounded-2xl mb-5">
            <Camera className="text-[#B98235]" size={34} strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B98235] mb-2">
            Focus Studio Portal
          </p>
          <h1 className="text-3xl font-bold text-[#241D1A] dark:text-white mb-2 font-serif">
            Admin Sign In
          </h1>
          <p className="text-sm text-[#77716D] dark:text-[#D8CEC4]">
            Manage your wedding showcase, gallery, and client assets
          </p>
        </div>

        {!isConfigured && (
          <div className="mb-6 p-4 bg-[#F0E7DA] dark:bg-[#322925] border border-[#E8CFA8] dark:border-[#B98235]/40 text-[#241D1A] dark:text-[#E8CFA8] rounded-2xl text-xs flex items-start gap-3">
            <AlertCircle size={18} className="text-[#B98235] shrink-0 mt-0.5" />
            <span>
              Firebase environment keys (<code className="font-mono">VITE_FIREBASE_*</code>) are not set in this environment. Add them to enable sign-in.
            </span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 rounded-2xl text-sm text-center"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="admin-email" className="text-sm font-medium text-[#241D1A] dark:text-[#D8CEC4] block">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77716D]" size={18} />
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white pl-11 pr-4 py-3.5 rounded-xl focus:border-[#B98235] focus:outline-none transition-colors"
                placeholder="admin@focusstudio.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="admin-password" className="text-sm font-medium text-[#241D1A] dark:text-[#D8CEC4] block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#77716D]" size={18} />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#F8F5F0] dark:bg-[#1A1512] border border-[#E9E1D8] dark:border-[#3A302B] text-[#241D1A] dark:text-white pl-11 pr-11 py-3.5 rounded-xl focus:border-[#B98235] focus:outline-none transition-colors"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#77716D] hover:text-[#B98235] transition-colors p-1"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={submitting}
            className="w-full bg-[#B98235] hover:bg-[#98672A] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md cursor-pointer"
          >
            {submitting ? 'Signing in...' : 'Sign In to Dashboard'}
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#E9E1D8] dark:border-[#3A302B] text-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-[#77716D] dark:text-[#D8CEC4] hover:text-[#B98235] text-sm font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to Public Website
          </button>
        </div>
      </motion.div>
    </div>
  );
}
