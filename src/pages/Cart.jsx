import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, AlertCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import useCartStore from '../stores/useCartStore';
import { useAuth } from '../context/AuthContext';

function Cart() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [stockError, setStockError] = useState(null);
  const { 
    items, 
    removeItem, 
    incrementQuantity, 
    decrementQuantity, 
    clearCart,
    getTotal,
    getItemCount 
  } = useCartStore();

  const handleIncrement = (itemId) => {
    const result = incrementQuantity(itemId);
    if (!result.success && result.message === 'exceedsStock') {
      setStockError({ itemId, stock: result.availableStock });
      setTimeout(() => setStockError(null), 3000);
    }
  };

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: '/checkout' } });
    }
  };

  const total = getTotal();
  const itemCount = getItemCount();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background py-16">
        <Container>
          <div className="text-center">
            <ShoppingBag className="h-24 w-24 text-muted mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-text mb-2">{t('cartEmpty')}</h1>
            <p className="text-muted mb-8">{t('cartEmptyMessage')}</p>
            <Button onClick={() => navigate('/shop')}>
              {t('continueShopping')}
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        {/* Back button */}
        <Button
          variant="ghost"
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate('/shop')}
        >
          <ArrowLeft className="h-4 w-4" />
          {t('continueShopping')}
        </Button>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">{t('cart')}</h1>
            <p className="text-muted">
              {itemCount} {itemCount === 1 ? t('item') : t('items')}
            </p>
          </div>
          <Button variant="outline" onClick={clearCart} className="text-error hover:bg-error/10">
            {t('clearCart')}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-surface rounded-lg border border-muted/20 p-4 flex gap-4"
              >
                {/* Product Image Placeholder */}
                <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                  <ShoppingBag className="h-8 w-8 text-muted" />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium text-text truncate">{item.name}</h3>
                      {item.category && (
                        <span className="text-xs text-muted">{item.category}</span>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors"
                      title={t('remove')}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decrementQuantity(item.id)}
                        className="p-1 rounded-md border border-muted/30 hover:bg-muted/10 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => handleIncrement(item.id)}
                        disabled={item.stock && item.quantity >= item.stock}
                        className={`p-1 rounded-md border border-muted/30 transition-colors ${
                          item.stock && item.quantity >= item.stock
                            ? 'opacity-50 cursor-not-allowed'
                            : 'hover:bg-muted/10'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-bold text-text">
                        ₹{((item.price || 0) * item.quantity).toLocaleString('en-IN')}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-muted">
                          ₹{(item.price || 0).toLocaleString('en-IN')} {t('each')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Stock warning */}
                  {stockError?.itemId === item.id && (
                    <div className="flex items-center gap-2 mt-2 text-warning text-xs">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{t('maxStockReached', { stock: stockError.stock })}</span>
                    </div>
                  )}

                  {/* Show stock info */}
                  {item.stock && item.quantity >= item.stock && !stockError && (
                    <p className="text-xs text-warning mt-2">{t('maxInCart')}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-muted/20 p-6 sticky top-24">
              <h2 className="font-semibold text-text text-lg mb-4">{t('orderSummary')}</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">{t('subtotal')}</span>
                  <span className="text-text">₹{total.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">{t('shipping')}</span>
                  <span className="text-success">{t('free')}</span>
                </div>
                <div className="border-t border-muted/20 pt-3">
                  <div className="flex justify-between font-semibold">
                    <span className="text-text">{t('total')}</span>
                    <span className="text-primary text-lg">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <Button className="w-full" size="lg" onClick={handleCheckout}>
                {t('proceedToCheckout')}
              </Button>

              <p className="text-xs text-muted text-center mt-4">
                {t('taxIncluded')}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Cart;
