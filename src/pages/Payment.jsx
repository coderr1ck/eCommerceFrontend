import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CreditCard, Banknote, Loader2, CheckCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { getOrders, initiatePayment, razorpayCallback } from '../services/api';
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
  const { user } = useAuth();
  const clearCart = useCartStore((state) => state.clearCart);

  // Get order data from navigation state (passed from Checkout)
  const orderFromState = location.state?.order;

  const [order, setOrder] = useState(orderFromState || null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(!orderFromState);
  const [orderError, setOrderError] = useState(null);

  const [isOnlinePayment, setIsOnlinePayment] = useState(true);

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentError, setPaymentError] = useState(null);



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
    } catch (error) {
      console.error('Failed to fetch order:', error);
      setOrderError(error.response?.data?.message || t('failedToLoadOrder'));
    } finally {
      setIsLoadingOrder(false);
    }
  }, [orderId, orderFromState, t]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentError(null);

    try {
      // 1. Prepare payload matching PaymentRequest from backend OpenAPI spec
      const paymentPayload = {
        orderId,
        paymentMode: isOnlinePayment ? 'ONLINE' : 'COD'
      };

      // 2. Initiate Payment (backend creates Razorpay Order if ONLINE)
      const response = await initiatePayment(paymentPayload);

      if (isOnlinePayment) {
        // 3. Handle Razorpay Modal Flow
        const scriptLoaded = await loadRazorpayScript();
        
        if (!scriptLoaded) {
          throw new Error(t('razorpayLoadFailed'));
        }

        // We use the Razorpay API Key from the response, fallback to env variable if not provided
        const rzpKey = response.key || response.rzp_key || import.meta.env.VITE_RAZORPAY_KEY_ID;

        const options = {
          key: rzpKey,
          amount: response.amount ? response.amount * 100 : (order?.orderTotal * 100), // Expected in paise
          currency: response.currency || 'INR',
          order_id: response.orderId, // backend returns the Razorpay order ID here
          name: 'Your E-Commerce Store',
          description: `Payment for Order ${orderId}`,
          prefill: {
            name: user?.username || '',
            email: user?.email || '',
          },
          handler: async function (razorpayResponse) {
            // 4. Payment successful on frontend -> verify securely on backend
            try {
              setIsProcessing(true);
              
              await razorpayCallback({
                orderId: razorpayResponse.razorpay_order_id, // Backend expects Razorpay Order ID here
                paymentId: razorpayResponse.razorpay_payment_id,
                signature: razorpayResponse.razorpay_signature,
              });
              
              // 5. Verification Success
              setPaymentSuccess(true);
              clearCart(); // ensure cart is definitely clear
              
              setTimeout(() => {
                navigate(`/orders/${orderId}`);
              }, 2000);
            } catch (callbackError) {
              console.error('Payment callback failed:', callbackError);
              setPaymentError("Payment verification failed. Please contact support.");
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
        // COD - Immediate Success
        setPaymentSuccess(true);
        clearCart();
        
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

  if (isLoadingOrder) {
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
        <Button
          variant="ghost"
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate('/orders')}
        >
          <ArrowLeft className="h-4 w-4" />
          {t('backToOrders')}
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">{t('payment')}</h1>
          <p className="text-muted">{t('paymentSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-4">{t('orderSummary')}</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">{t('orderId')}</span>
                  <span className="text-text font-mono text-sm">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">{t('orderTotal')}</span>
                  <span className="text-text font-semibold text-lg text-primary">
                    ₹{(order?.orderTotal || 0).toLocaleString('en-IN')}
                  </span>
                </div>
                {order?.paidAmount > 0 && (
                  <>
                    <div className="flex justify-between border-t border-muted/20 pt-3">
                      <span className="text-muted">{t('remainingAmount')}</span>
                      <span className="text-text font-semibold">
                        ₹{remainingAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-muted/20 p-6">
              <h2 className="font-semibold text-text text-lg mb-4">{t('selectPaymentMethod')}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-muted mt-1">Pay when you receive the order</p>
                </button>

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
                    Pay Online
                  </p>
                  <p className="text-xs text-muted mt-1">Secure via Razorpay</p>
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
                  {isOnlinePayment ? "Proceed to Pay" : "Confirm COD Order"}
                  {` - ₹${(order?.orderTotal || 0).toLocaleString('en-IN')}`}
                </>
              )}
            </Button>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg border border-muted/20 p-6 sticky top-24">
              <h2 className="font-semibold text-text text-lg mb-4">{t('paymentInfo')}</h2>
              
              <div className="space-y-4 text-sm text-muted">
                <div className="flex items-start gap-3">
                  <Banknote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-text">Cash on Delivery</p>
                    <p>Please keep exact change ready for the delivery partner.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CreditCard className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-text">Online Payment</p>
                    <p>We accept all major Credit Cards, Debit Cards, and UPI via Razorpay.</p>
                  </div>
                </div>

                <div className="border-t border-muted/20 pt-4">
                  <p className="text-xs">Your payment details are fully encrypted and securely processed.</p>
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
