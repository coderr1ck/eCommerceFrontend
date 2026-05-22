import { useTranslation } from 'react-i18next';
import { ShoppingBag, Mail, Phone } from 'lucide-react';
import Container from '../ui/Container';

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text text-text-light pt-12 pb-6">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="text-primary" size={24} />
              <span className="text-lg font-bold tracking-tight">{t('brand')}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('footerAboutText')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footerQuickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-primary transition-colors duration-200">
                  {t('footerHome')}
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-400 hover:text-primary transition-colors duration-200">
                  {t('footerProducts')}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-primary transition-colors duration-200">
                  {t('footerContact')}
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-400 hover:text-primary transition-colors duration-200">
                  {t('footerFAQ')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footerContactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail size={18} className="text-primary" />
                <span>{t('footerEmail')}</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone size={18} className="text-primary" />
                <span>{t('footerPhone')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          © {currentYear} {t('brand')}. {t('footerRights')}
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
