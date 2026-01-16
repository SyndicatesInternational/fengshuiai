import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { BottomNavigation } from '@/components/BottomNavigation';
import { 
  Info, 
  MessageSquare, 
  FileText, 
  Shield, 
  ChevronDown,
  ExternalLink,
  Heart
} from 'lucide-react';

const sections = [
  {
    key: 'feedback',
    icon: MessageSquare,
    content: (
      <div className="space-y-4">
        <p className="text-muted-foreground text-sm">
          We'd love to hear from you! Share your thoughts, suggestions, or report any issues.
        </p>
        <textarea
          placeholder="Your feedback..."
          className="zen-input min-h-[120px] resize-none"
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="zen-button-primary w-full"
        >
          Submit Feedback
        </motion.button>
      </div>
    )
  },
  {
    key: 'terms_of_service',
    icon: FileText,
    content: (
      <div className="prose prose-sm text-muted-foreground">
        <p>
          By using FengShui AI, you agree to these terms. Our service provides feng shui analysis 
          for entertainment and informational purposes only. Results should not be considered 
          professional advice.
        </p>
        <p className="mt-4">
          Users retain ownership of their photos and data. We use your information solely to 
          provide our services and improve user experience.
        </p>
        <p className="mt-4">
          Subscription fees are non-refundable. You may cancel at any time, with access continuing 
          until the end of your billing period.
        </p>
      </div>
    )
  },
  {
    key: 'privacy_policy',
    icon: Shield,
    content: (
      <div className="prose prose-sm text-muted-foreground">
        <p>
          Your privacy is important to us. We collect location data and photos only when you 
          explicitly grant permission for analysis purposes.
        </p>
        <p className="mt-4">
          Data is encrypted and stored securely. We never sell your personal information to 
          third parties.
        </p>
        <p className="mt-4">
          You can request deletion of your account and all associated data at any time through 
          the Profile settings.
        </p>
      </div>
    )
  },
];

export const AboutPage = () => {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-gradient-to-br from-secondary to-zen-sage-light text-secondary-foreground p-6 pb-12">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Info className="w-8 h-8" />
            <h1 className="font-serif text-2xl">{t('about_us')}</h1>
          </div>
        </div>
      </header>

      <main className="px-4 -mt-6 max-w-md mx-auto">
        {/* App info card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="zen-card text-center mb-6"
        >
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-zen-gold-light
                          flex items-center justify-center shadow-soft">
            <span className="text-3xl">☯</span>
          </div>
          <h2 className="font-serif text-xl text-foreground mb-1">{t('app_name')}</h2>
          <p className="text-sm text-muted-foreground mb-4">Version 1.0.0</p>
          <p className="text-sm text-muted-foreground">
            Harmonize your living space with the ancient wisdom of Feng Shui, 
            powered by modern AI technology.
          </p>
        </motion.div>

        {/* Accordion sections */}
        <div className="space-y-3">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isOpen = openSection === section.key;
            
            return (
              <motion.div
                key={section.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="zen-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenSection(isOpen ? null : section.key)}
                  className="w-full flex items-center justify-between py-1"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">{t(section.key)}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t border-border mt-4">
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Links */}
        <div className="mt-8 space-y-3">
          <a
            href="#"
            className="zen-card flex items-center justify-between hover:border-primary transition-colors"
          >
            <span className="text-foreground">Visit Our Website</span>
            <ExternalLink className="w-5 h-5 text-muted-foreground" />
          </a>
          <a
            href="#"
            className="zen-card flex items-center justify-between hover:border-primary transition-colors"
          >
            <span className="text-foreground">Follow Us on Social Media</span>
            <ExternalLink className="w-5 h-5 text-muted-foreground" />
          </a>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-sm text-muted-foreground"
        >
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-destructive fill-destructive" /> for harmony
          </p>
          <p className="mt-2">© 2024 FengShui AI. All rights reserved.</p>
        </motion.div>
      </main>

      <BottomNavigation />
    </div>
  );
};
