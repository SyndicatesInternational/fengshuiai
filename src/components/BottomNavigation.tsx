import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Crown, Info, User } from 'lucide-react';

const navItems = [
  { path: '/home', icon: Home, labelKey: 'nav_home' },
  { path: '/membership', icon: Crown, labelKey: 'nav_membership' },
  { path: '/about', icon: Info, labelKey: 'nav_about' },
  { path: '/profile', icon: User, labelKey: 'nav_profile' },
];

export const BottomNavigation = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-lg 
                 border-t border-border px-4 py-2 z-50 safe-area-inset-bottom"
    >
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <motion.button
              key={item.path}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate(item.path)}
              className={`nav-item ${isActive ? 'nav-item-active' : 'text-muted-foreground'}`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
              <span className={`text-xs ${isActive ? 'font-medium text-primary' : ''}`}>
                {t(item.labelKey)}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
};
