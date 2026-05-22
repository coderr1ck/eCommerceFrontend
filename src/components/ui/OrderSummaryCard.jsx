import { useTranslation } from 'react-i18next';
import { ShoppingBag } from 'lucide-react';

/**
 * Reusable Order Summary Card component
 * Used in Checkout and Payment pages
 */
function OrderSummaryCard({ 
  items = [], 
  total = 0, 
  itemCount = 0,
  orderTotal,
  paidAmount,
  orderId,
  showItems = true,
  className = '',
  children
}) {
  const { t } = useTranslation();

  const remainingAmount = (orderTotal || 0) - (paidAmount || 0);
  const displayTotal = orderTotal ?? total;

  return (
    <div className={`bg-surface rounded-lg border border-muted/20 p-6 ${className}`}>
      <h2 className="font-semibold text-text text-lg mb-4">{t('orderSummary')}</h2>

      {/* Order ID if provided */}
      {orderId && (
        <div className="flex justify-between mb-3">
          <span className="text-muted">{t('orderId')}</span>
          <span className="text-text font-mono text-sm">{orderId}</span>
        </div>
      )}

      {/* Items List */}
      {showItems && items.length > 0 && (
        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                <ShoppingBag className="h-5 w-5 text-muted" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text truncate">{item.name}</p>
                <p className="text-xs text-muted">
                  {item.quantity} × ₹{(item.price || 0).toLocaleString('en-IN')}
                </p>
              </div>
              <p className="text-sm font-medium text-text">
                ₹{((item.price || 0) * item.quantity).toLocaleString('en-IN')}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className={`space-y-3 ${showItems && items.length > 0 ? 'border-t border-muted/20 pt-4' : ''}`}>
        {/* Item count */}
        {itemCount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-muted">{t('itemsCount')}</span>
            <span className="text-text">{itemCount}</span>
          </div>
        )}

        {/* Subtotal / Order Total */}
        <div className="flex justify-between text-sm">
          <span className="text-muted">{orderTotal !== undefined ? t('orderTotal') : t('subtotal')}</span>
          <span className="text-text font-semibold">₹{displayTotal.toLocaleString('en-IN')}</span>
        </div>

        {/* Shipping (only for cart checkout) */}
        {orderTotal === undefined && (
          <div className="flex justify-between text-sm">
            <span className="text-muted">{t('shipping')}</span>
            <span className="text-success">{t('free')}</span>
          </div>
        )}

        {/* Paid amount if exists */}
        {paidAmount > 0 && (
          <>
            <div className="flex justify-between text-sm">
              <span className="text-muted">{t('paidAmount')}</span>
              <span className="text-success">₹{paidAmount.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-t border-muted/20 pt-3">
              <span className="text-muted">{t('remainingAmount')}</span>
              <span className="text-primary font-semibold">
                ₹{remainingAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </>
        )}

        {/* Final Total */}
        {orderTotal === undefined && (
          <div className="border-t border-muted/20 pt-3 mb-6">
            <div className="flex justify-between font-semibold">
              <span className="text-text">{t('total')}</span>
              <span className="text-primary text-lg">₹{displayTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

export default OrderSummaryCard;
