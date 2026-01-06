import React, { useState, useEffect } from 'react';

const PaymentPage = () => {
  const [orderDetails, setOrderDetails] = useState({
    orderId: 'ord_3i380750360',
    totalItems: 10,
    amount: 200,
    currency: 'INR',
    shippingAddress: '123 Main Street, Bhopal, MP 462001'
  });

  const [loading, setLoading] = useState(false);

  // Load Razorpay script dynamically
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = async () => {
    // Validate Razorpay script is loaded
    if (!window.Razorpay) {
      alert('Payment gateway is not loaded. Please refresh the page and try again.');
      return;
    }

    // Validate Razorpay key is configured
    const RAZORPAY_KEY = 'YOUR_RAZORPAY_KEY_ID'; // Replace with your actual key
    // if (!RAZORPAY_KEY || RAZORPAY_KEY === 'YOUR_RAZORPAY_KEY_ID') {
    //   alert('Payment gateway is not configured. Please contact support.');
    //   console.error('Razorpay Key ID is not configured');
    //   return;
    // }

    setLoading(true);

    try {
      // Step 1: Create order on your backend (simulated here)
      // In production, call your backend API to create a Razorpay order
      const orderData = {
        amount: orderDetails.amount * 100, // Razorpay expects amount in paise
        currency: orderDetails.currency,
        receipt: orderDetails.orderId,
      };

      // Simulating backend response - Replace with actual API call
      const razorpayOrder = {
        id: 'order_' + Math.random().toString(36).substr(2, 9),
        amount: orderData.amount,
        currency: orderData.currency
      };

      // Step 2: Configure Razorpay options
      const options = {
        key: RAZORPAY_KEY,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Your Store Name',
        description: `Payment for Order ${orderDetails.orderId}`,
        image: 'https://your-logo-url.com/logo.png', // Optional: Your logo
        order_id: razorpayOrder.id,
        handler: function (response) {
          // Payment successful
          console.log('Payment Successful:', response);
          
          // You'll receive:
          // response.razorpay_payment_id
          // response.razorpay_order_id
          // response.razorpay_signature
          
          // Send these details to your backend for verification
          verifyPayment(response);
        },
        prefill: {
          name: 'Customer Name',
          email: 'customer@example.com',
          contact: '9999999999'
        },
        notes: {
          address: orderDetails.shippingAddress
        },
        theme: {
          color: '#3B82F6' // Blue color matching your button
        },
        modal: {
          ondismiss: function() {
            setLoading(false);
            alert('Payment cancelled');
          }
        }
      };

      // Step 3: Open Razorpay checkout
      try {
        const rzp = new window.Razorpay(options);
        rzp.open();
        // rzp.on('payment.failed', function (response) {
            // setLoading(false);
            // alert('Payment failed: ' + response.error.description);
            // console.error('Payment Error:', response.error);
          // });
      } catch (err) {
        console.error("Failed to initialize Razorpay checkout:", err);
        alert("Unable to start payment. Please refresh and try again.");
        setLoading(false);
      }



    } catch (error) {
      setLoading(false);
      console.error('Error initiating payment:', error);
      alert('Error initiating payment. Please try again.');
    }
  };

  const verifyPayment = async (paymentResponse) => {
    // Send payment details to your backend for verification
    try {
      // Replace with your actual backend API endpoint
      const response = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          razorpay_order_id: paymentResponse.razorpay_order_id,
          razorpay_payment_id: paymentResponse.razorpay_payment_id,
          razorpay_signature: paymentResponse.razorpay_signature,
          orderId: orderDetails.orderId
        })
      });

      const data = await response.json();
      
      if (data.success) {
        alert('Payment verified successfully!');
        // Redirect to success page or update order status
        // window.location.href = '/payment-success';
      } else {
        alert('Payment verification failed!');
      }
    } catch (error) {
      console.error('Verification error:', error);
      alert('Error verifying payment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex items-center bg-stone-200 min-h-screen font-poppins dark:bg-gray-700 py-8 lg:py-12">
      <div className="justify-center flex-1 px-4 py-6 mx-auto max-w-7xl lg:py-8 md:px-6">
        <div className="p-6 md:p-8 lg:p-12 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg">
          <h2 className="mb-6 md:mb-8 lg:mb-10 text-3xl md:text-4xl lg:text-5xl font-bold dark:text-gray-400">
            Payment Details
          </h2>
          <div className="flex flex-wrap -mx-4">
            {/* Order Information Section */}
            <div className="w-full px-4 mb-8 md:w-8/12 lg:w-8/12 md:mb-0">
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 md:p-8 lg:p-10 h-full">
                <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-gray-800 dark:text-gray-300 border-b pb-4 dark:border-gray-700">
                  Order Information
                </h3>
                <div className="space-y-4 lg:space-y-6">
                  <div className="flex justify-between items-center py-3 lg:py-4 border-b border-gray-200 dark:border-gray-700">
                    <span className="font-medium text-gray-600 dark:text-gray-400 text-base lg:text-lg">Order Number:</span>
                    <span className="text-gray-900 dark:text-gray-200 font-semibold text-base lg:text-lg">{orderDetails.orderId}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 lg:py-4 border-b border-gray-200 dark:border-gray-700">
                    <span className="font-medium text-gray-600 dark:text-gray-400 text-base lg:text-lg">Total Items:</span>
                    <span className="text-gray-900 dark:text-gray-200 font-semibold text-base lg:text-lg">{orderDetails.totalItems}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 lg:py-4 border-b border-gray-200 dark:border-gray-700">
                    <span className="font-medium text-gray-600 dark:text-gray-400 text-base lg:text-lg">Total Amount:</span>
                    <span className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-gray-100">₹{orderDetails.amount}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 lg:py-4 border-b border-gray-200 dark:border-gray-700">
                    <span className="font-medium text-gray-600 dark:text-gray-400 text-base lg:text-lg">Currency:</span>
                    <span className="text-gray-900 dark:text-gray-200 font-semibold text-base lg:text-lg">{orderDetails.currency}</span>
                  </div>
                  <div className="flex justify-between items-start py-3 lg:py-4">
                    <span className="font-medium text-gray-600 dark:text-gray-400 text-base lg:text-lg">Shipping Address:</span>
                    <span className="text-right text-gray-900 dark:text-gray-200 font-semibold text-base lg:text-lg max-w-sm">{orderDetails.shippingAddress}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary Section */}
            <div className="w-full px-4 md:w-4/12 lg:w-4/12">
              <div className="p-6 md:p-8 lg:p-10 border border-blue-100 dark:bg-gray-900 dark:border-gray-900 bg-blue-50 rounded-lg shadow-md">
                <h2 className="mb-6 md:mb-8 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 dark:text-gray-400">
                  Payment Summary
                </h2>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-300 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-gray-400 text-base lg:text-lg">
                    Total Items
                  </span>
                  <span className="text-xl lg:text-2xl font-bold text-gray-700 dark:text-gray-400">
                    {orderDetails.totalItems}
                  </span>
                </div>
                
                <div className="flex items-center justify-between pb-4 mb-6 lg:mb-8">
                  <span className="text-gray-700 dark:text-gray-400 text-base lg:text-lg">
                    Order Total
                  </span>
                  <span className="text-xl lg:text-2xl font-bold text-gray-700 dark:text-gray-400">
                    ₹{orderDetails.amount}.00
                  </span>
                </div>
              
                <div className="flex items-center justify-between">
                  <button 
                    onClick={handlePayment}
                    disabled={loading}
                    className="block w-full py-4 lg:py-5 text-base lg:text-lg font-bold text-center text-gray-100 uppercase bg-blue-500 rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing...
                      </span>
                    ) : 'Pay Now'}
                  </button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-xs lg:text-sm text-gray-500 dark:text-gray-400">
                    🔒 Secured by Razorpay
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentPage;