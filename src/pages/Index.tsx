import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

const Index = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex justify-end p-4">
        <LanguageToggle />
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm"
        >
          {/* Animated logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1 }}
            className="w-28 h-28 mx-auto mb-8 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-zen-gold-light 
                          rounded-full animate-pulse opacity-30" />
            <div className="absolute inset-2 bg-gradient-to-br from-primary to-zen-gold-light 
                          rounded-full flex items-center justify-center shadow-soft">
              <motion.span 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="text-4xl"
              >
                ☯
              </motion.span>
            </div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0"
            >
              <Compass className="w-6 h-6 text-primary absolute -top-1 left-1/2 -translate-x-1/2" />
            </motion.div>
          </motion.div>

          <h1 className="font-serif text-4xl text-foreground mb-3">
            {t('app_name')}
          </h1>
          <p className="text-muted-foreground mb-8">
            Harmonize your space with AI-powered Feng Shui analysis
          </p>

          {/* Features */}
          <div className="flex justify-center gap-6 mb-10">
            {['智慧', '和谐', '繁荣'].map((char, i) => (
              <motion.div
                key={char}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-1">
                  <span className="text-lg">{char}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/signup')}
              className="zen-button-primary w-full flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {t('signup')}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/login')}
              className="w-full py-3 rounded-xl border border-border text-foreground font-medium
                       hover:bg-muted transition-colors"
            >
              {t('login')}
            </motion.button>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-xs text-muted-foreground">
        © 2024 FengShui AI
      </footer>
    </div>
  );
};

export default Index;
