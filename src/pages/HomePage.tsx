import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from '@/components/BottomNavigation';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useAppStore } from '@/stores/appStore';
import { Compass, History, Sparkles, ChevronRight } from 'lucide-react';

export const HomePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, analysisHistory } = useAppStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-lg z-40 border-b border-border/50">
        <div className="flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 flex items-center justify-center"
            >
              <span className="text-xl">☯</span>
            </motion.div>
            <h1 className="font-serif text-xl text-primary">{t('app_name')}</h1>
          </div>
          <LanguageToggle />
        </div>
      </header>

      <main className="px-4 py-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md mx-auto"
        >
          {/* Welcome section */}
          <motion.div variants={itemVariants} className="mb-8">
            <h2 className="font-serif text-2xl text-foreground mb-1">
              {t('welcome_back')}, {user?.username || 'Guest'} 👋
            </h2>
            <p className="text-muted-foreground text-sm">
              Discover the energy of your space
            </p>
          </motion.div>

          {/* Main CTA Button */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 12px 40px -12px hsl(43 74% 49% / 0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/analysis')}
              className="w-full bg-gradient-to-r from-primary to-zen-gold-light text-primary-foreground
                         rounded-2xl p-6 shadow-soft relative overflow-hidden group"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                    <Compass className="w-8 h-8" />
                  </div>
                  <div className="text-left">
                    <span className="block text-lg font-semibold">{t('start_analysis')}</span>
                    <span className="text-sm opacity-80">Analyze your property</span>
                  </div>
                </div>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.div>
              </div>
            </motion.button>
          </motion.div>

          {/* Coins indicator */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="zen-card flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('coins_remaining')}</p>
                  <p className="text-xl font-semibold text-foreground">{user?.coins || 0}</p>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/membership')}
                className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium
                           hover:bg-primary/20 transition-colors"
              >
                {t('buy_coins')}
              </motion.button>
            </div>
          </motion.div>

          {/* Previous analyses */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-serif text-lg text-foreground">{t('previous_analyses')}</h3>
            </div>

            {analysisHistory.length > 0 ? (
              <div className="space-y-3">
                {analysisHistory.slice(0, 5).map((analysis, index) => (
                  <motion.div
                    key={analysis.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => navigate(`/analysis/result/${analysis.id}`)}
                    className="zen-card flex items-center gap-4 cursor-pointer hover:shadow-elevated transition-shadow"
                  >
                    <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center overflow-hidden">
                      {analysis.roomPhotos[0]?.photo ? (
                        <img 
                          src={analysis.roomPhotos[0].photo} 
                          alt="Analysis" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Compass className="w-6 h-6 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        Analysis #{analysis.id.slice(0, 6)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(analysis.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="zen-card text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Compass className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-1">{t('no_analyses_yet')}</p>
                <p className="text-sm text-muted-foreground/70">{t('start_first_analysis')}</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      </main>

      <BottomNavigation />
    </div>
  );
};
