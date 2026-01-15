import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CreditCard, Banknote, Loader2, CheckCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { getOrders, initiatePayment, razorpayCallback } from '../services/api';
import { generateObjectId } from '../utils/generateId';
import useCartStore from '../stores/useCartStore';

// Load Razorpay script dynamically
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

function Payment() {
  const { t } = useTranslation();
  const { orderId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading: authLoading, user } = useAuth();
  const clearCart = useCartStore((state) => state.clearCart);

  // Get order data from navigation state (passed from Checkout)
  const orderFromState = location.state?.order;

  const [order, setOrder] = useState(orderFromState || null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(!orderFromState);
  const [orderError, setOrderError] = useState(null);

  const [amount, setAmount] = useState(orderFromState?.orderTotal?.toString() || '');
  const [isOnlinePayment, setIsOnlinePayment] = useState(false);
  const [amountError, setAmountError] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login', { state: { from: `/payment/${orderId}` } });
    }
  }, [isAuthenticated, authLoading, navigate, orderId]);

  // Fetch order details only if not passed from Checkout
  const fetchOrder = useCallback(async () => {
    if (!orderId || orderFromState) return;
    
    setIsLoadingOrder(true);
    setOrderError(null);
    
    try {
      const response = await getOrders();
      // Find the specific order by orderId
      const orders = response.content || response || [];
      const orderData = Array.isArray(orders) 
        ? orders.find(o => o.id === orderId || o.orderId === orderId)
        : null;
      
      if (!orderData) {
        setOrderError(t('orderNotFound'));
        return;
      }
      
      setOrder(orderData);
      // Pre-fill amount with order total
      setAmount(orderData.orderTotal?.toString() || '');
    } catch (error) {
      console.error('Failed to fetch order:', error);
      setOrderError(error.response?.data?.message || t('failedToLoadOrder'));
    } finally {
      setIsLoadingOrder(false);
    }
  }, [orderId, orderFromState, t]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchOrder();
    }
  }, [isAuthenticated, fetchOrder]);

  const validateAmount = () => {
    const numAmount = parseFloat(amount);
    
    if (!amount || isNaN(numAmount)) {
      setAmountError(t('amountRequired'));
      return false;
    }
    
    if (numAmount <= 0) {
      setAmountError(t('amountInvalid'));
      return false;
    }

    setAmountError('');
    return true;
  };

  const handlePayment = async () => {
    if (!validateAmount()) return;

    setIsProcessing(true);
    setPaymentError(null);

    try {
      const paymentId = generateObjectId();
      const numAmount = parseFloat(amount);

      const paymentPayload = {
        orderId,
        paymentId,
        amount: numAmount,
        onlinePayment: isOnlinePayment,
      };

      const response = await initiatePayment(paymentPayload);

      if (isOnlinePayment) {
        // Handle Razorpay payment
        const scriptLoaded = await loadRazorpayScript();
        
        if (!scriptLoaded) {
          throw new Error(t('razorpayLoadFailed'));
        }

        const options = {
          key: response.rzp_key,
          amount: response.amount * 100, // Razorpay expects amount in paise
          currency: response.currency || 'INR',
          order_id: response.orderId,
          name: 'AgroShop',
          description: `Payment for Order ${orderId}`,
          prefill: {
            name: user?.username || '',
            email: user?.email || '',
          },
          handler: async function (razorpayResponse) {
            // Payment successful - call backend callback API
            try {
              await razorpayCallback({
                orderId: razorpayResponse.razorpay_order_id,
                paymentId: razorpayResponse.razorpay_payment_id,
                signature: razorpayResponse.razorpay_signature,
              });
              
              setPaymentSuccess(true);
              clearCart();
              
              // Redirect after showing success message
              setTimeout(() => {
                navigate(`/orders/${orderId}`);
              }, 2000);
            } catch (callbackError) {
              console.error('Payment callback failed:', callbackError);
              setPaymentError(t('paymentFailed'));
              setIsProcessing(false);
            }
          },
          modal: {
            ondismiss: function () {
              setIsProcessing(false);
            },
          },
          theme: {
            color: '#22c55e',
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.on('payment.failed', function (response) {
          setPaymentError(response.error.description || t('paymentFailed'));
          setIsProcessing(false);
        });
        razorpay.open();
      } else {
        // Offline payment - success immediately
        setPaymentSuccess(true);
        clearCart();
        
        // Redirect after showing success message
        setTimeout(() => {
          navigate(`/orders/${orderId}`);
        }, 2000);
      }
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentError(error.response?.data?.message || error.message || t('paymentFailed'));
      setIsProcessing(false);
    }
  };

  if (authLoading || isLoadingOrder) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (orderError) {
    return (
      <div className="min-h-screen bg-background py-16">
        <Container>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text mb-2">{t('error')}</h1>
            <p className="text-muted mb-8">{orderError}</p>
            <Button onClick={() => navigate('/orders')}>
              {t('backToOrders')}
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Container>
          <div className="text-center">
            <CheckCircle className="h-20 w-20 text-success mx-auto mb-6" />
            <h1 className="text-2xl font-bold text-text mb-2">{t('paymentSuccess')}</h1>
            <p className="text-muted mb-4">{t('redirecting')}</p>
            <Loader2 className="h-6 w-6 animate-spin text-primary mx-auto" />
          </div>
        </Container>
      </div>
    );
  }

  const remainingAmount = (order?.orderTotal || 0) - (order?.paidAmount || 0);

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        {/* Back button */}
        <Button
          variant="ghost"
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate('/orders')}
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToOrders')}
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">{t('payment')}</h1>
          <p className="text-muted">{t('paymentSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary Card */}
            <div className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-4">{t('orderSummary')}</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">{t('orderId')}</span>
                  <span className="text-text font-mono text-sm">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">{t('orderTotal')}</span>
                  <span className="text-text font-semibold">
                    ₹{(order?.orderTotal || 0).toLocaleString('en-IN')}
                  </span>
                </div>
                {order?.paidAmount > 0 && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted">{t('paidAmount')}</span>
                      <span className="text-success">
                        ₹{(order?.paidAmount || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-muted/20 pt-3">
                      <span className="text-muted">{t('remainingAmount')}</span>
                      <span className="text-primary font-semibold">
                        ₹{remainingAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Payment Amount */}
            <div className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-4">{t('paymentAmount')}</h2>
              
              <Input
                label={t('amountToPay')}
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e);
                  setAmountError('');
                }}
                placeholder={t('enterAmount')}
                error={amountError}
                disabled={isProcessing}
                min="1"
                step="0.01"
              />
              
              <p className="text-xs text-muted mt-2">
                {t('partialPaymentNote')}
              </p>
            </div>

            {/* Payment Method */}
            <div className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-4">{t('selectPaymentMethod')}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Offline Payment */}
                <button
                  type="button"
                  onClick={() => setIsOnlinePayment(false)}
                  disabled={isProcessing}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    !isOnlinePayment
                      ? 'border-primary bg-primary/5'
                      : 'border-muted/20 hover:border-muted/40'
                  } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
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
                  onClick={() => setIsOnlinePayment(true)}
                  disabled={isProcessing}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isOnlinePayment
                      ? 'border-primary bg-primary/5'
                      : 'border-muted/20 hover:border-muted/40'
                  } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <CreditCard className={`h-8 w-8 mx-auto mb-2 ${isOnlinePayment ? 'text-primary' : 'text-muted'}`} />
                  <p className={`font-medium ${isOnlinePayment ? 'text-primary' : 'text-text'}`}>
                    {t('onlinePayment')}
                  </p>
                  <p className="text-xs text-muted mt-1">{t('onlinePaymentDesc')}</p>
                </button>
              </div>
            </div>

            {paymentError && (
              <div className="p-4 bg-error/10 border border-error/20 rounded-lg text-error text-sm">
                {paymentError}
              </div>
            )}

            <Button
              onClick={handlePayment}
              className="w-full"
              size="lg"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  {t('processing')}
                </>
              ) : (
                <>
                  {isOnlinePayment ? t('payWithRazorpay') : t('confirmPayment')}
                  {amount && ` - ₹${parseFloat(amount).toLocaleString('en-IN')}`}
                </>
              )}
            </Button>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-muted/20 p-6 sticky top-24">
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
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Payment;
