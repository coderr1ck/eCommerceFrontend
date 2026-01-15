import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, ShoppingCart, User, Leaf } from 'lucide-react';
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
    <nav className="bg-surface shadow-sm sticky top-0 z-50">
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
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="text-primary" size={28} />
            <span className="text-xl font-bold text-text">{t('brand')}</span>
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
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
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
