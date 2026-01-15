import { useTranslation } from 'react-i18next';
import { CreditCard, Banknote } from 'lucide-react';

/**
 * Reusable Payment Info Panel component
 * Used in Payment page sidebar
 */
function PaymentInfoPanel({ className = '' }) {
  const { t } = useTranslation();

  return (
    <div className={`bg-surface rounded-lg border border-muted/20 p-6 ${className}`}>
      <h2 className="font-semibold text-text text-lg mb-4">{t('paymentInfo')}</h2>
      
      <div className="space-y-4 text-sm text-muted">
        <div className="flex items-start gap-3">
          <Banknote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text">{t('offlinePayment')}</p>
            <p>{t('offlinePaymentInfo')}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <CreditCard className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text">{t('onlinePayment')}</p>
            <p>{t('onlinePaymentInfo')}</p>
          </div>
        </div>

        <div className="border-t border-muted/20 pt-4">
          <p className="text-xs">{t('securePaymentNote')}</p>
        </div>
      </div>
    </div>
  );
}

export default PaymentInfoPanel;
