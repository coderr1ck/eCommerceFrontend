import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ShoppingBag, Loader2, MapPin } from 'lucide-react';
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import useCartStore from '../stores/useCartStore';
import { useAuth } from '../context/AuthContext';
import { createOrder, getMyAddresses, createAddress, updateAddress, deleteAddress } from '../services/api';
import AddressList from '../components/checkout/AddressList';
import AddressForm from '../components/checkout/AddressForm';
import OrderSummaryCard from '../components/ui/OrderSummaryCard';

function Checkout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { items, getTotal, getItemCount, clearCart, isInitialized } = useCartStore();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isAddressLoading, setIsAddressLoading] = useState(true);
  
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const total = getTotal();
  const itemCount = getItemCount();



  // Redirect to cart if empty (unless we just placed an order)
  useEffect(() => {
    if (isInitialized && items.length === 0 && !isOrderPlaced) {
      navigate('/cart');
    }
  }, [items, isInitialized, navigate, isOrderPlaced]);

  // Fetch addresses on mount
  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      setIsAddressLoading(true);
      const data = await getMyAddresses();
      setAddresses(data);
      if (data.length > 0) {
        // Auto-select default or first address
        const defaultAddr = data.find(a => a.defaultAddress) || data[0];
        setSelectedAddressId(defaultAddr.id);
      } else {
        setShowAddressForm(true);
      }
    } catch (error) {
      console.error("Failed to fetch addresses:", error);
    } finally {
      setIsAddressLoading(false);
    }
  };

  const handleAddressSubmit = async (formData) => {
    setIsFormSubmitting(true);
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, formData);
      } else {
        const newAddr = await createAddress(formData);
        setSelectedAddressId(newAddr.id); // Auto select newly created address
      }
      await fetchAddresses(); // Refresh list
      setShowAddressForm(false);
      setEditingAddress(null);
    } catch (error) {
      console.error("Failed to save address:", error);
      alert("Failed to save address. Please try again.");
    } finally {
      setIsFormSubmitting(false);
    }
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        await deleteAddress(id);
        if (selectedAddressId === id) setSelectedAddressId(null);
        await fetchAddresses();
        if (addresses.length === 1) setShowAddressForm(true); // Re-open form if last address deleted
      } catch (error) {
        console.error("Failed to delete address:", error);
      }
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!selectedAddressId) {
      setSubmitError("Please select a delivery address.");
      return;
    }

    setIsPlacingOrder(true);

    try {
      // Generate a secure UUID for idempotency
      const idempotencyKey = crypto.randomUUID ? crypto.randomUUID() : 'uuid-fallback-' + Date.now();
      
      const orderPayload = {
        idempotencyKey,
        addressId: selectedAddressId
      };

      // The backend will automatically pull the cart items from the database!
      const orderResponse = await createOrder(orderPayload);
      
      setIsOrderPlaced(true);
      
      // Clear frontend cart only
      clearCart();
      
      // Navigate to success/payment page
      navigate(`/payment/${orderResponse.id || idempotencyKey}`, { 
        state: { order: orderResponse } 
      });
    } catch (error) {
      console.error('Order creation failed:', error);
      setSubmitError(error.response?.data?.message || t('orderCreationFailed'));
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (!isInitialized) {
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
          <p className="text-muted">Complete your order securely</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Section */}
          <div className="lg:col-span-2">
            <h2 className="font-semibold text-text text-xl mb-6 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Delivery Address
            </h2>

            {submitError && (
              <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg text-error text-sm">
                {submitError}
              </div>
            )}

            {isAddressLoading ? (
              <div className="flex justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="space-y-6">
                {!showAddressForm && addresses.length > 0 ? (
                  <AddressList 
                    addresses={addresses}
                    selectedAddressId={selectedAddressId}
                    onSelect={setSelectedAddressId}
                    onEdit={(addr) => { setEditingAddress(addr); setShowAddressForm(true); }}
                    onDelete={handleDeleteAddress}
                    onAddNew={() => { setEditingAddress(null); setShowAddressForm(true); }}
                  />
                ) : (
                  <AddressForm 
                    onSubmit={handleAddressSubmit}
                    onCancel={addresses.length > 0 ? () => { setShowAddressForm(false); setEditingAddress(null); } : undefined}
                    initialData={editingAddress}
                    isSubmitting={isFormSubmitting}
                  />
                )}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummaryCard
              items={items}
              total={total}
              itemCount={itemCount}
              showItems={true}
              className="sticky top-24"
            >
              <Button
                onClick={handleSubmitOrder}
                className="w-full"
                size="lg"
                disabled={isPlacingOrder || !selectedAddressId || showAddressForm}
              >
                {isPlacingOrder ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    {t('placingOrder')}
                  </>
                ) : (
                  t('placeOrder')
                )}
              </Button>
              {(!selectedAddressId || showAddressForm) && (
                <p className="text-xs text-center text-warning mt-2">
                  Please save and select an address to continue
                </p>
              )}
            </OrderSummaryCard>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Checkout;
