import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { BottomNavigation } from '@/components/BottomNavigation';
import { useAppStore } from '@/stores/appStore';
import { Crown, Sparkles, Check, CreditCard, Clock, ChevronRight } from 'lucide-react';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: '',
    features: ['5 AI questions/month', 'Basic analysis', 'Limited history'],
    popular: false,
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$9.99',
    period: '/month',
    features: ['Unlimited AI questions', 'Full analysis', 'Unlimited history', 'Priority support'],
    popular: true,
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '$24.99',
    period: '/3 months',
    features: ['Everything in Monthly', '17% savings', 'Exclusive content', 'VIP support'],
    popular: false,
  },
];

const coinPackages = [
  { coins: 10, price: '$4.99' },
  { coins: 25, price: '$9.99' },
  { coins: 50, price: '$17.99' },
  { coins: 100, price: '$29.99' },
];

export const MembershipPage = () => {
  const { t } = useTranslation();
  const { user } = useAppStore();

  const currentPlan = plans.find(p => p.id === user?.membership) || plans[0];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-primary to-zen-gold-light text-primary-foreground p-6 pb-12">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-8 h-8" />
            <h1 className="font-serif text-2xl">{t('nav_membership')}</h1>
          </div>
          
          <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <p className="text-sm opacity-80">{t('current_plan')}</p>
            <p className="text-xl font-semibold">{currentPlan.name}</p>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-6 max-w-md mx-auto">
        {/* Coins balance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="zen-card mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t('coins')}</p>
                <p className="text-2xl font-bold text-foreground">{user?.coins || 0}</p>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium"
            >
              {t('buy_coins')}
            </motion.button>
          </div>
        </motion.div>

        {/* Subscription plans */}
        <h2 className="font-serif text-lg text-foreground mb-4">{t('upgrade_plan')}</h2>
        <div className="space-y-3 mb-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`zen-card relative overflow-hidden
                ${plan.popular ? 'border-primary shadow-soft' : ''}
                ${plan.id === user?.membership ? 'bg-primary/5' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground 
                              px-3 py-1 text-xs font-medium rounded-bl-xl">
                  Popular
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                </div>
                
                {plan.id === user?.membership ? (
                  <div className="px-3 py-1.5 bg-secondary/20 text-secondary rounded-full text-sm">
                    Current
                  </div>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium"
                  >
                    Select
                  </motion.button>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-border">
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-secondary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coin packages */}
        <h2 className="font-serif text-lg text-foreground mb-4">{t('buy_coins')}</h2>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {coinPackages.map((pkg, index) => (
            <motion.button
              key={pkg.coins}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileTap={{ scale: 0.95 }}
              className="zen-card text-center hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-center gap-1 mb-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-xl font-bold text-foreground">{pkg.coins}</span>
              </div>
              <span className="text-sm text-muted-foreground">{pkg.price}</span>
            </motion.button>
          ))}
        </div>

        {/* Transaction history */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-lg text-foreground">{t('transaction_history')}</h2>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="zen-card">
          <div className="flex items-center gap-4 py-3 border-b border-border last:border-0">
            <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-secondary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Monthly Subscription</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Jan 15, 2024
              </p>
            </div>
            <span className="text-sm font-medium text-foreground">-$9.99</span>
          </div>
          <div className="flex items-center gap-4 py-3">
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">10 Coins Pack</p>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Jan 10, 2024
              </p>
            </div>
            <span className="text-sm font-medium text-foreground">-$4.99</span>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};
