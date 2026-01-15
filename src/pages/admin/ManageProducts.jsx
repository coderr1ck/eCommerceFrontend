import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, Pencil, Trash2, FolderPlus } from 'lucide-react';
import Container from '../../components/ui/Container';
import Table from '../../components/ui/Table';
import SearchBar from '../../components/ui/SearchBar';
import Pagination from '../../components/ui/Pagination';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Input from '../../components/ui/Input';
import { useProducts } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useCategories';
import { useAuth } from '../../context/AuthContext';

function ManageProducts() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  // Modal states
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);

  // Form states
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    stock: '',
  });
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { 
    products, 
    pagination, 
    isLoading, 
    error, 
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct 
  } = useProducts();

  const { 
    categories, 
    fetchCategories,
    createCategory 
  } = useCategories();

  // Redirect if not admin
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else if (role !== 'ADMIN') {
      navigate('/');
    }
  }, [isAuthenticated, role, navigate]);

  // Fetch data on mount
  useEffect(() => {
    if (isAuthenticated && role === 'ADMIN') {
      fetchProducts({ page: currentPage, size: 10, query: searchQuery });
      fetchCategories({ size: 50 });
    }
  }, [currentPage, searchQuery, isAuthenticated, role,showCategoryModal,showProductModal]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(0);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Product Modal handlers
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      description: '',
      price: '',
      categoryId: '',
      stock: '',
    });
    setFormErrors({});
    setShowProductModal(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    // Find categoryId by matching category name
    const matchedCategory = categories.find(cat => cat.name === product.category);
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      categoryId: matchedCategory?.id || '',
      stock: product.stock?.toString() || '',
    });
    setFormErrors({});
    setShowProductModal(true);
  };

  const openDeleteProduct = (product) => {
    setDeletingProduct(product);
    setShowDeleteDialog(true);
  };

  const validateProductForm = () => {
    const errors = {};
    if (!productForm.name.trim()) errors.name = t('nameRequired');
    if (!productForm.categoryId) errors.categoryId = t('categoryRequired');
    if (productForm.price && isNaN(parseFloat(productForm.price))) {
      errors.price = t('invalidPrice');
    }
    if (productForm.stock && isNaN(parseInt(productForm.stock))) {
      errors.stock = t('invalidStock');
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!validateProductForm()) return;

    try {
      setIsSubmitting(true);
      const data = {
        name: productForm.name.trim(),
        description: productForm.description.trim(),
        price: productForm.price ? parseFloat(productForm.price) : 0,
        categoryId: productForm.categoryId,
        stock: productForm.stock ? parseInt(productForm.stock) : 0,
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, data);
      } else {
        await createProduct(data);
      }

      setShowProductModal(false);
      fetchProducts({ page: currentPage, size: 10, query: searchQuery });
    } catch (err) {
      console.error('Product save error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      setIsSubmitting(true);
      await deleteProduct(deletingProduct.id);
      setShowDeleteDialog(false);
      setDeletingProduct(null);
      fetchProducts({ page: currentPage, size: 10, query: searchQuery });
    } catch (err) {
      console.error('Delete error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Category Modal handlers
  const openAddCategory = () => {
    setCategoryForm({ name: '', description: '' });
    setFormErrors({});
    setShowCategoryModal(true);
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      setFormErrors({ name: t('nameRequired') });
      return;
    }

    try {
      setIsSubmitting(true);
      await createCategory({
        name: categoryForm.name.trim(),
        description: categoryForm.description.trim(),
      });
      setShowCategoryModal(false);
      fetchCategories({ size: 100 });
    } catch (err) {
      console.error('Category save error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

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
              openEditProduct(row);
            }}
            className="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
            title={t('edit')}
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              openDeleteProduct(row);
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

  if (!isAuthenticated || role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">{t('manageProducts')}</h1>
            <p className="text-muted">{t('manageProductsSubtitle')}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={openAddCategory} className="flex items-center gap-2">
              <FolderPlus className="h-4 w-4" />
              {t('addCategory')}
            </Button>
            <Button onClick={openAddProduct} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              {t('addProduct')}
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onSearch={handleSearch}
            placeholder={t('searchProducts')}
            className="max-w-md"
          />
        </div>

        {/* Error state */}
        {error && (
          <div className="text-center py-12">
            <p className="text-error mb-4">{error}</p>
            <Button onClick={() => fetchProducts({ page: currentPage })}>
              {t('retry')}
            </Button>
          </div>
        )}

        {/* Products Table */}
        {!error && (
          <div className="bg-surface rounded-lg border border-muted/20 overflow-hidden">
            <Table
              columns={columns}
              data={products}
              isLoading={isLoading}
              emptyMessage={t('noProductsFound')}
            />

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

        {/* Add/Edit Product Modal */}
        <Modal
          isOpen={showProductModal}
          onClose={() => setShowProductModal(false)}
          title={editingProduct ? t('editProduct') : t('addProduct')}
          size="md"
        >
          <form onSubmit={handleProductSubmit}>
            <Input
              label={t('productName')}
              value={productForm.name}
              onChange={(val) => setProductForm({ ...productForm, name: val })}
              error={formErrors.name}
              required
              disabled={isSubmitting}
            />

            <div className="mb-4">
              <label className="block text-sm font-medium text-text mb-1">
                {t('category')} <span className="text-error">*</span>
              </label>
              <select
                value={productForm.categoryId}
                onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                className="w-full px-3 py-2 border border-muted/30 rounded-lg bg-background text-text focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                disabled={isSubmitting}
              >
                <option value="">{t('selectCategory')}</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {formErrors.categoryId && (
                <p className="mt-1 text-sm text-error">{formErrors.categoryId}</p>
              )}
            </div>

            <Input
              label={t('description')}
              value={productForm.description}
              onChange={(val) => setProductForm({ ...productForm, description: val })}
              disabled={isSubmitting}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label={t('price')}
                type="number"
                value={productForm.price}
                onChange={(val) => setProductForm({ ...productForm, price: val })}
                error={formErrors.price}
                disabled={isSubmitting}
              />
              <Input
                label={t('stock')}
                type="number"
                value={productForm.stock}
                onChange={(val) => setProductForm({ ...productForm, stock: val })}
                error={formErrors.stock}
                disabled={isSubmitting}
              />
            </div>

            <div className="flex gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowProductModal(false)}
                disabled={isSubmitting}
              >
                {t('cancel')}
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? t('saving') : editingProduct ? t('update') : t('create')}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Add Category Modal */}
        <Modal
          isOpen={showCategoryModal}
          onClose={() => setShowCategoryModal(false)}
          title={t('addCategory')}
          size="sm"
        >
          <form onSubmit={handleCategorySubmit}>
            <Input
              label={t('categoryName')}
              value={categoryForm.name}
              onChange={(val) => setCategoryForm({ ...categoryForm, name: val })}
              error={formErrors.name}
              required
              disabled={isSubmitting}
            />

            <Input
              label={t('description')}
              value={categoryForm.description}
              onChange={(val) => setCategoryForm({ ...categoryForm, description: val })}
              disabled={isSubmitting}
            />

            <div className="flex gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setShowCategoryModal(false)}
                disabled={isSubmitting}
              >
                {t('cancel')}
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? t('saving') : t('create')}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <ConfirmDialog
          isOpen={showDeleteDialog}
          onClose={() => {
            setShowDeleteDialog(false);
            setDeletingProduct(null);
          }}
          onConfirm={handleDeleteConfirm}
          title={t('deleteProduct')}
          message={t('deleteProductMessage', { name: deletingProduct?.name })}
          isLoading={isSubmitting}
        />
      </Container>
    </div>
  );
}

export default ManageProducts;
