import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useAppStore } from '@/stores/appStore';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

export const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAppStore();
  
  const [formData, setFormData] = useState({
    emailOrUsername: '',
    password: '',
    stayLoggedIn: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!formData.emailOrUsername) newErrors.emailOrUsername = 'Required';
    if (!formData.password) newErrors.password = 'Required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock login
    login({
      id: '1',
      username: formData.emailOrUsername.includes('@') ? 'User' : formData.emailOrUsername,
      email: formData.emailOrUsername.includes('@') ? formData.emailOrUsername : 'user@example.com',
      coins: 10,
      membership: 'free',
    });
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4">
        <div className="w-10" />
        <h1 className="font-serif text-xl text-primary">{t('app_name')}</h1>
        <LanguageToggle />
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col justify-center px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-sm mx-auto w-full"
        >
          {/* Logo/Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-zen-gold-light
                       flex items-center justify-center shadow-soft"
          >
            <span className="text-3xl">☯</span>
          </motion.div>

          <h2 className="font-serif text-3xl text-center mb-2 text-foreground">
            {t('login')}
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            Welcome back to harmony
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email/Username */}
            <div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={`${t('email')} / ${t('username')}`}
                  value={formData.emailOrUsername}
                  onChange={(e) => setFormData(prev => ({ ...prev, emailOrUsername: e.target.value }))}
                  className="zen-input pl-12"
                />
              </div>
              {errors.emailOrUsername && <p className="text-destructive text-xs mt-1">{errors.emailOrUsername}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('password')}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  className="zen-input pl-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-destructive text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Stay logged in & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.stayLoggedIn}
                  onChange={(e) => setFormData(prev => ({ ...prev, stayLoggedIn: e.target.checked }))}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                />
                <span className="text-sm text-muted-foreground">{t('stay_logged_in')}</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                {t('forgot_password')}
              </Link>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="zen-button-primary w-full mt-6"
            >
              {t('login')}
            </motion.button>
          </form>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            {t('dont_have_account')}{' '}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              {t('signup')}
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
};
