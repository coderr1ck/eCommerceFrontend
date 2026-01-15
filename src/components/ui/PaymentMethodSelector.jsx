import { useTranslation } from 'react-i18next';
import { CreditCard, Banknote } from 'lucide-react';

/**
 * Reusable Payment Method Selector component
 * Used in Payment page
 */
function PaymentMethodSelector({ 
  isOnlinePayment, 
  onSelect, 
  disabled = false,
  className = '' 
}) {
  const { t } = useTranslation();

  return (
    <div className={`bg-surface rounded-lg border border-muted/20 p-6 ${className}`}>
      <h2 className="font-semibold text-text text-lg mb-4">{t('selectPaymentMethod')}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Offline Payment */}
        <button
          type="button"
          onClick={() => onSelect(false)}
          disabled={disabled}
          className={`p-4 rounded-lg border-2 transition-all ${
            !isOnlinePayment
              ? 'border-primary bg-primary/5'
              : 'border-muted/20 hover:border-muted/40'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Banknote className={`h-8 w-8 mx-auto mb-2 ${!isOnlinePayment ? 'text-primary' : 'text-muted'}`} />
          <p className={`font-medium ${!isOnlinePayment ? 'text-primary' : 'text-text'}`}>
            {t('offlinePayment')}
          </p>
          <p className="text-xs text-muted mt-1">{t('offlinePaymentDesc')}</p>
        </button>

        {/* Online Payment */}
        <button
          type="button"
          onClick={() => onSelect(true)}
          disabled={disabled}
          className={`p-4 rounded-lg border-2 transition-all ${
            isOnlinePayment
              ? 'border-primary bg-primary/5'
              : 'border-muted/20 hover:border-muted/40'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <CreditCard className={`h-8 w-8 mx-auto mb-2 ${isOnlinePayment ? 'text-primary' : 'text-muted'}`} />
          <p className={`font-medium ${isOnlinePayment ? 'text-primary' : 'text-text'}`}>
            {t('onlinePayment')}
          </p>
          <p className="text-xs text-muted mt-1">{t('onlinePaymentDesc')}</p>
        </button>
      </div>
    </div>
  );
}

export default PaymentMethodSelector;
