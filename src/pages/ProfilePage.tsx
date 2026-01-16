import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BottomNavigation } from '@/components/BottomNavigation';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useAppStore } from '@/stores/appStore';
import { 
  User, 
  Mail, 
  Edit2, 
  LogOut, 
  Trash2, 
  ChevronRight,
  History,
  Sparkles,
  Crown,
  AlertTriangle
} from 'lucide-react';

export const ProfilePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, logout, analysisHistory } = useAppStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDeleteAccount = () => {
    // In production, this would call an API
    logout();
    navigate('/');
  };

  const membershipLabel = {
    free: 'Free',
    monthly: 'Monthly',
    quarterly: 'Quarterly',
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-zen-charcoal to-foreground text-background p-6 pb-16">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-serif text-2xl">{t('my_profile')}</h1>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="px-4 -mt-10 max-w-md mx-auto">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="zen-card relative mb-6"
        >
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted 
                       flex items-center justify-center"
          >
            <Edit2 className="w-4 h-4 text-muted-foreground" />
          </motion.button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-zen-gold-light
                          flex items-center justify-center text-primary-foreground text-xl font-semibold">
              {user?.username?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{user?.username || 'User'}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {user?.email || 'user@example.com'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="zen-card text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-secondary/20 rounded-full 
                          flex items-center justify-center">
              <History className="w-5 h-5 text-secondary" />
            </div>
            <p className="text-xl font-bold text-foreground">{analysisHistory.length}</p>
            <p className="text-xs text-muted-foreground">Analyses</p>
          </div>
          <div className="zen-card text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-primary/20 rounded-full 
                          flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <p className="text-xl font-bold text-foreground">{user?.coins || 0}</p>
            <p className="text-xs text-muted-foreground">Coins</p>
          </div>
          <div className="zen-card text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-accent rounded-full 
                          flex items-center justify-center">
              <Crown className="w-5 h-5 text-accent-foreground" />
            </div>
            <p className="text-sm font-bold text-foreground">
              {membershipLabel[user?.membership || 'free']}
            </p>
            <p className="text-xs text-muted-foreground">Plan</p>
          </div>
        </motion.div>

        {/* Menu items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <button
            onClick={() => {/* Open edit modal */}}
            className="w-full zen-card flex items-center justify-between hover:border-primary transition-colors"
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-primary" />
              <span className="text-foreground">{t('edit_profile')}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button
            onClick={() => navigate('/membership')}
            className="w-full zen-card flex items-center justify-between hover:border-primary transition-colors"
          >
            <div className="flex items-center gap-3">
              <Crown className="w-5 h-5 text-primary" />
              <span className="text-foreground">{t('nav_membership')}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </motion.div>

        {/* Danger zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 space-y-3"
        >
          <h3 className="text-sm text-muted-foreground uppercase tracking-wide">Account</h3>
          
          <button
            onClick={handleLogout}
            className="w-full zen-card flex items-center gap-3 hover:border-primary transition-colors"
          >
            <LogOut className="w-5 h-5 text-muted-foreground" />
            <span className="text-foreground">{t('logout')}</span>
          </button>

          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full zen-card flex items-center gap-3 hover:border-destructive transition-colors"
          >
            <Trash2 className="w-5 h-5 text-destructive" />
            <span className="text-destructive">{t('delete_account')}</span>
          </button>
        </motion.div>

        {/* Delete confirmation modal */}
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowDeleteConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl p-6 max-w-sm w-full shadow-elevated"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-destructive/10 rounded-full 
                            flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <h3 className="font-serif text-xl text-center text-foreground mb-2">
                Delete Account?
              </h3>
              <p className="text-center text-muted-foreground text-sm mb-6">
                This action cannot be undone. All your data, analyses, and coins will be permanently deleted.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-3 rounded-xl bg-muted text-foreground font-medium"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground font-medium"
                >
                  {t('delete')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};
