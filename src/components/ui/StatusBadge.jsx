import { useTranslation } from 'react-i18next';

const statusConfig = {
  // Order statuses
  CREATED: {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'statusCreated',
  },
  PARTIAL_PAYMENT: {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    label: 'statusPartialPayment',
  },
  PAYMENT_COMPLETED: {
    color: 'bg-green-100 text-green-800 border-green-200',
    label: 'statusPaymentCompleted',
  },
  // Generic statuses
  PENDING: {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'statusPending',
  },
  SUCCESS: {
    color: 'bg-green-100 text-green-800 border-green-200',
    label: 'statusSuccess',
  },
  FAILED: {
    color: 'bg-red-100 text-red-800 border-red-200',
    label: 'statusFailed',
  },
  // Stock statuses
  IN_STOCK: {
    color: 'bg-green-100 text-green-800 border-green-200',
    label: 'inStock',
  },
  LOW_STOCK: {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'lowStock',
  },
  OUT_OF_STOCK: {
    color: 'bg-red-100 text-red-800 border-red-200',
    label: 'outOfStock',
  },
};

function StatusBadge({ status, customLabel }) {
  const { t } = useTranslation();
  
  const config = statusConfig[status] || {
    color: 'bg-gray-100 text-gray-800 border-gray-200',
    label: status,
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}
    >
      {customLabel || t(config.label, { defaultValue: status })}
    </span>
  );
}

export default StatusBadge;
