import { useTranslation } from 'react-i18next';
import { Pencil, Trash2 } from 'lucide-react';
import Table from '../ui/Table';
import Pagination from '../ui/Pagination';

export default function ProductTable({ 
  products, 
  isLoading, 
  pagination, 
  onPageChange, 
  onEdit, 
  onDelete 
}) {
  const { t } = useTranslation();

  const columns = [
    {
      header: t('name'),
      accessor: 'name',
      render: (row) => <span className="font-medium">{row.name}</span>,
    },
    {
      header: t('category'),
      accessor: 'category',
    },
    {
      header: t('price'),
      accessor: 'price',
      render: (row) => `₹${row.price?.toLocaleString('en-IN') || '0'}`,
    },
    {
      header: t('stock'),
      accessor: 'stock',
      render: (row) => (
        <span className={row.stock <= 0 ? 'text-error' : row.stock < 10 ? 'text-yellow-600' : 'text-success'}>
          {row.stock || 0}
        </span>
      ),
    },
    {
      header: t('actions'),
      render: (row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(row);
            }}
            className="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
            title={t('edit')}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(row);
            }}
            className="p-2 text-muted hover:text-error hover:bg-error/10 rounded-lg transition-colors"
            title={t('delete')}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-surface rounded-lg border border-muted/20 overflow-hidden">
      <Table
        columns={columns}
        data={products}
        isLoading={isLoading}
        emptyMessage={t('noProductsFound')}
      />

      {!isLoading && pagination?.totalPages > 1 && (
        <Pagination
          pageNumber={pagination.pageNumber}
          totalPages={pagination.totalPages}
          totalElements={pagination.totalElements}
          first={pagination.first}
          last={pagination.last}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}
