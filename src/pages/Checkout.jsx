import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShoppingBag, User, Phone, Loader2 } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import useCartStore from '../stores/useCartStore';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import { generateObjectId } from '../utils/generateId';

function Checkout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { items, getTotal, getItemCount } = useCartStore();

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const total = getTotal();
  const itemCount = getItemCount();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    }
  }, [isAuthenticated, authLoading, navigate]);

  // Redirect to cart if empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = t('nameRequired');
    } else if (formData.customerName.trim().length < 2) {
      newErrors.customerName = t('nameMinLength');
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = t('phoneRequired');
    } else if (!/^[6-9]\d{9}$/.test(formData.customerPhone.trim())) {
      newErrors.customerPhone = t('phoneInvalid');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (name) => (value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const orderId = generateObjectId();
      
      const orderPayload = {
        orderId,
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const orderResponse = await createOrder(orderPayload);
      
      // Navigate to payment page with order data
      navigate(`/payment/${orderId}`, { 
        state: { order: orderResponse } 
      });
    } catch (error) {
      console.error('Order creation failed:', error);
      setSubmitError(error.response?.data?.message || t('orderCreationFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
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
          onClick={() => navigate('/cart')}
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToCart')}
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">{t('checkout')}</h1>
          <p className="text-muted">{t('checkoutSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-6">{t('customerInfo')}</h2>

              {submitError && (
                <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg text-error text-sm">
                  {submitError}
                </div>
              )}

              <div className="space-y-4">
                <Input
                  label={t('customerName')}
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange('customerName')}
                  placeholder={t('namePlaceholder')}
                  error={errors.customerName}
                  icon={User}
                  disabled={isSubmitting}
                />

                <Input
                  label={t('customerPhone')}
                  name="customerPhone"
                  value={formData.customerPhone}
                  onChange={handleInputChange('customerPhone')}
                  placeholder={t('phonePlaceholder')}
                  error={errors.customerPhone}
                  icon={Phone}
                  disabled={isSubmitting}
                  maxLength={10}
                />
              </div>

              <Button
                type="submit"
                className="w-full mt-6"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    {t('placingOrder')}
                  </>
                ) : (
                  t('placeOrder')
                )}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-muted/20 p-6 sticky top-24">
              <h2 className="font-semibold text-text text-lg mb-4">{t('orderSummary')}</h2>

              {/* Items List */}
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

              <div className="border-t border-muted/20 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">{t('itemsCount')}</span>
                  <span className="text-text">{itemCount}</span>
                </div>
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
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Checkout;
