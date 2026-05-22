import { useEffect, useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  X, 
  Home, 
  ShoppingBag, 
  ShoppingCart,
  Package, 
  CreditCard, 
  Settings,
  LogOut,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import useCartStore  from '../../stores/useCartStore';

function Drawer({ isOpen, onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, role, isAuthenticated, logout } = useAuth();
  const itemCount = useCartStore((state) => state.getItemCount());

  const handleEscape = useCallback((e) => {
    if (e.key === 'Escape' && onClose) {
      onClose();
    }
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleEscape]);

  const handleNavClick = () => {
    onClose();
  };

  const handleLogout = async () => {
    await logout();
    onClose();
    navigate('/');
  };

  // Navigation items based on role
  const userNavItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/shop', icon: ShoppingBag, label: t('shop') },
    { to: '/cart', icon: ShoppingCart, label: t('cart'), badge: itemCount > 0 ? itemCount : null , requireAuth:true},
    { to: '/orders', icon: Package, label: t('myOrders'), requireAuth: true },
  ];

  const adminNavItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/shop', icon: ShoppingBag, label: t('shop') },
    { to: '/cart', icon: ShoppingCart, label: t('cart'), badge: itemCount > 0 ? itemCount : null },
    { to: '/admin/products', icon: Settings, label: t('manageProducts') },
    { to: '/orders', icon: Package, label: t('orders') }
  ];

  const navItems = role === 'ADMIN' ? adminNavItems : userNavItems;

  const NavItem = ({ to, icon: Icon, label, requireAuth, badge }) => {
    if (requireAuth && !isAuthenticated) {
      return null;
    }

    return (
      <NavLink
        to={to}
        onClick={handleNavClick}
        className={({ isActive }) =>
          `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            isActive
              ? 'bg-primary/10 text-primary font-medium'
              : 'text-text hover:bg-muted/10'
          }`
        }
      >
        <div className="relative">
          <Icon className="h-5 w-5" />
          {badge && (
            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
              {badge > 99 ? '99+' : badge}
            </span>
          )}
        </div>
        <span>{label}</span>
      </NavLink>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={handleBackdropClick}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-background z-50 shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-muted/20">
          <h2 className="text-lg font-semibold text-primary">{t('brand')}</h2>
          <button
            onClick={onClose}
            className="p-2 text-muted hover:text-text rounded-lg hover:bg-muted/10 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User info */}
        {isAuthenticated && (
          <div className="px-4 py-4 border-b border-muted/20">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-text">{user?.user || t('user')}</p>
                <p className="text-xs text-muted capitalize">{role?.toLowerCase()}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="px-3 py-4 flex-1">
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 px-3 py-4 border-t border-muted/20">
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-error hover:bg-error/10 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>{t('logout')}</span>
            </button>
          ) : (
            <NavLink
              to="/login"
              onClick={handleNavClick}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-primary hover:bg-primary/10 transition-colors"
            >
              <User className="h-5 w-5" />
              <span>{t('login')}</span>
            </NavLink>
          )}
        </div>
      </div>
    </>
  );
}

export default Drawer;
