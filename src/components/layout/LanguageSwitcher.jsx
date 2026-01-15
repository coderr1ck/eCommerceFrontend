import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-1 px-2 py-1 text-text hover:text-primary transition-colors duration-200"
      title={t('switchLang')}
    >
      <Globe size={18} />
      <span className="text-sm font-medium">{t('language')}</span>
    </button>
  );
}

export default LanguageSwitcher;
