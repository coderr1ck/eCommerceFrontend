import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CreditCard } from 'lucide-react';
import Container from '../components/ui/Container';
import Table from '../components/ui/Table';
import SearchBar from '../components/ui/SearchBar';
import Pagination from '../components/ui/Pagination';
import StatusBadge from '../components/ui/StatusBadge';
import Button from '../components/ui/Button';
import { useOrders } from '../hooks/useOrders';
import { useAuth } from '../context/AuthContext';

function Orders() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  const { 
    orders, 
    pagination, 
    isLoading, 
    error, 
    fetchOrders 
  } = useOrders();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Fetch orders when filters change
  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders({
        page: currentPage,
        size: 10,
        query: searchQuery,
      });
    }
  }, [currentPage, searchQuery, isAuthenticated]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(0);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleRowClick = (order) => {
    navigate(`/orders/${order.id}`);
  };

  const handlePayment = (order, e) => {
    e.stopPropagation();
    navigate(`/payment/${order.id}`, { state: { order } });
  };

  // Check if order needs payment (CREATED or PARTIAL_PAYMENT status)
  const needsPayment = (status) => {
    return status === 'CREATED' || status === 'PARTIAL_PAYMENT';
  };

  const columns = [
    {
      header: t('orderId'),
      accessor: 'id',
      render: (row) => (
        <span className="font-mono text-sm">
          {row.id.substring(0, 8)}...
        </span>
      ),
    },
    {
      header: t('status'),
      accessor: 'status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: t('total'),
      accessor: 'orderTotal',
      render: (row) => (
        <span className="font-medium">
          ₹{row.orderTotal?.toLocaleString('en-IN') || '0'}
        </span>
      ),
    },
    {
      header: t('actions'),
      render: (row) => (
        <div className="flex items-center gap-2">
          {needsPayment(row.status) && (
            <Button
              variant="primary"
              size="sm"
              onClick={(e) => handlePayment(row, e)}
              className="flex items-center gap-1"
            >
              <CreditCard className="h-3.5 w-3.5" />
              {t('pay')}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/orders/${row.id}`);
            }}
          >
            {t('viewDetails')}
          </Button>
        </div>
      ),
    },
  ];

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">{t('myOrders')}</h1>
          <p className="text-muted">{t('ordersSubtitle')}</p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onSearch={handleSearch}
            placeholder={t('searchOrders')}
            className="max-w-md"
          />
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-12">
            <p className="text-error mb-4">{error}</p>
            <Button onClick={() => fetchOrders({ page: currentPage })}>
              {t('retry')}
            </Button>
          </div>
        )}

        {/* Orders Table */}
        {!error && (
          <div className="bg-surface rounded-lg border border-muted/20 overflow-hidden">
            <Table
              columns={columns}
              data={orders}
              isLoading={isLoading}
              onRowClick={handleRowClick}
              emptyMessage={t('noOrdersFound')}
            />

            {/* Pagination */}
            {!isLoading && pagination.totalPages > 1 && (
              <Pagination
                pageNumber={pagination.pageNumber}
                totalPages={pagination.totalPages}
                totalElements={pagination.totalElements}
                first={pagination.first}
                last={pagination.last}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        )}
      </Container>
    </div>
  );
}

export default Orders;
