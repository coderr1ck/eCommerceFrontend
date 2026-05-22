import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, ShoppingCart, User, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useCartStore from '../../stores/useCartStore';
import Container from '../ui/Container';
import Button from '../ui/Button';
import LanguageSwitcher from './LanguageSwitcher';

function Navbar({ onMenuClick }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <nav className="bg-surface/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-border/50">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Left - Hamburger Menu */}
          <button
            onClick={onMenuClick}
            className="p-2 text-text hover:text-primary transition-colors duration-200"
            aria-label={t('menu')}
          >
            <Menu size={24} />
          </button>

          {/* Center - Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
              <ShoppingBag className="text-primary" size={24} />
            </div>
            <span className="text-xl font-bold text-text tracking-tight">{t('brand')}</span>
          </Link>

          {/* Right - Language Switcher + Auth Section */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            
            {/* Cart - always visible */}
            <button
              onClick={() => navigate('/cart')}
              className="p-2 text-text hover:text-primary transition-colors duration-200 relative"
              aria-label={t('cart')}
            >
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm transform scale-in animate-in">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <button
                className="p-2 text-text hover:text-primary transition-colors duration-200"
                aria-label={t('profile')}
                title={user?.user || user?.email}
              >
                <User size={22} />
              </button>
            ) : (
              <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
                {t('login')}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </nav>
  );
}

export default Navbar;
