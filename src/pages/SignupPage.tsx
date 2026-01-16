import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useAppStore } from '@/stores/appStore';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle2 } from 'lucide-react';

export const SignupPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAppStore();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validatePassword = (password: string) => {
    const hasMinLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNumber = /\d/.test(password);
    return hasMinLength && hasUppercase && hasSpecialChar && hasNumber;
  };

  const passwordChecks = [
    { label: '8+ characters', valid: formData.password.length >= 8 },
    { label: '1 uppercase', valid: /[A-Z]/.test(formData.password) },
    { label: '1 special char', valid: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password) },
    { label: '1 number', valid: /\d/.test(formData.password) },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!formData.username) newErrors.username = 'Required';
    if (!formData.email) newErrors.email = 'Required';
    if (!validatePassword(formData.password)) newErrors.password = 'Invalid';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock signup
    login({
      id: '1',
      username: formData.username,
      email: formData.email,
      coins: 10,
      membership: 'free',
    });
    navigate('/home');
  };

  const handleVerifyEmail = () => {
    if (formData.email) {
      setEmailVerified(true);
    }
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
            {t('signup')}
          </h2>
          <p className="text-muted-foreground text-center mb-8 text-sm">
            Begin your feng shui journey
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={t('username')}
                  value={formData.username}
                  onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                  className="zen-input pl-12"
                />
              </div>
              {errors.username && <p className="text-destructive text-xs mt-1">{errors.username}</p>}
            </div>

            {/* Email with verify button */}
            <div>
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder={t('email')}
                    value={formData.email}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, email: e.target.value }));
                      setEmailVerified(false);
                    }}
                    className="zen-input pl-12"
                  />
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={handleVerifyEmail}
                  disabled={emailVerified}
                  className={`px-4 rounded-xl text-sm font-medium transition-colors whitespace-nowrap
                    ${emailVerified 
                      ? 'bg-secondary text-secondary-foreground' 
                      : 'bg-primary/10 text-primary hover:bg-primary/20'
                    }`}
                >
                  {emailVerified ? <CheckCircle2 className="w-5 h-5" /> : t('verify_email')}
                </motion.button>
              </div>
              {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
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
              
              {/* Password requirements */}
              <div className="flex flex-wrap gap-2 mt-2">
                {passwordChecks.map((check, i) => (
                  <span
                    key={i}
                    className={`text-xs px-2 py-1 rounded-full transition-colors
                      ${check.valid 
                        ? 'bg-secondary/20 text-secondary' 
                        : 'bg-muted text-muted-foreground'
                      }`}
                  >
                    {check.valid && '✓ '}{check.label}
                  </span>
                ))}
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="zen-button-primary w-full mt-6"
            >
              {t('signup')}
            </motion.button>
          </form>

          <p className="text-center mt-6 text-sm text-muted-foreground">
            {t('already_have_account')}{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              {t('login')}
            </Link>
          </p>
        </motion.div>
      </main>
    </div>
  );
};
