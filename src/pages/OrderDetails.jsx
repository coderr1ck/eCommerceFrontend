import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/ui/Container';
import Table from '../components/ui/Table';
import StatusBadge from '../components/ui/StatusBadge';
import Button from '../components/ui/Button';
import { useOrders } from '../hooks/useOrders';
import { useAuth } from '../context/AuthContext';

function OrderDetails() {
  const { t } = useTranslation();
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [order, setOrder] = useState(null);

  const { 
    orderItems, 
    isLoadingItems, 
    error, 
    fetchOrderItems,
    fetchOrders 
  } = useOrders();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Fetch order details and items
  useEffect(() => {
    if (isAuthenticated && orderId) {
      // Fetch order items
      fetchOrderItems(orderId);
      
      // Fetch order to get status and total
      // We'll search for this specific order
      fetchOrders({ query: orderId.substring(0, 8), size: 1 }).then((data) => {
        const foundOrder = data?.content?.find(o => o.id === orderId);
        if (foundOrder) {
          setOrder(foundOrder);
        }
      });
    }
  }, [orderId, isAuthenticated]);

  const columns = [
    {
      header: t('product'),
      accessor: 'product',
      render: (row) => (
        <span className="font-medium">{row.product}</span>
      ),
    },
    {
      header: t('quantity'),
      accessor: 'quantity',
      render: (row) => (
        <span className="text-center">{row.quantity}</span>
      ),
    },
    {
      header: t('itemTotal'),
      accessor: 'itemTotal',
      render: (row) => (
        <span className="font-medium">
          ₹{row.itemTotal?.toLocaleString('en-IN') || '0'}
        </span>
      ),
    },
  ];

  if (!isAuthenticated) {
    return null;
  }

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-text mb-2">{t('orderDetails')}</h1>
              <p className="text-muted font-mono text-sm">
                {t('orderId')}: {orderId}
              </p>
            </div>
            {order && (
              <div className="flex items-center gap-4">
                <StatusBadge status={order.status} />
                <div className="text-right">
                  <p className="text-sm text-muted">{t('total')}</p>
                  <p className="text-xl font-bold text-text">
                    ₹{order.orderTotal?.toLocaleString('en-IN') || '0'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-12">
            <p className="text-error mb-4">{error}</p>
            <Button onClick={() => fetchOrderItems(orderId)}>
              {t('retry')}
            </Button>
          </div>
        )}

        {/* Order Items */}
        {!error && (
          <div className="bg-surface rounded-lg border border-muted/20 overflow-hidden">
            <div className="px-6 py-4 border-b border-muted/20">
              <h2 className="font-semibold text-text">{t('orderItems')}</h2>
            </div>
            <Table
              columns={columns}
              data={orderItems}
              isLoading={isLoadingItems}
              emptyMessage={t('noItemsFound')}
            />
          </div>
        )}

        {/* Order Summary */}
        {order && !isLoadingItems && orderItems.length > 0 && (
          <div className="mt-6 bg-surface rounded-lg border border-muted/20 p-6">
            <h2 className="font-semibold text-text mb-4">{t('orderSummary')}</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">{t('itemsCount')}</span>
                <span className="text-text">{orderItems.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">{t('totalQuantity')}</span>
                <span className="text-text">
                  {orderItems.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
              <div className="border-t border-muted/20 pt-2 mt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-text">{t('grandTotal')}</span>
                  <span className="text-primary">
                    ₹{order.orderTotal?.toLocaleString('en-IN') || '0'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}

export default OrderDetails;
