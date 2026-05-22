import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plus, FolderPlus } from 'lucide-react';
import Container from '../../components/ui/Container';
import SearchBar from '../../components/ui/SearchBar';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import ProductTable from '../../components/admin/ProductTable';
import ProductFormModal from '../../components/admin/ProductFormModal';
import CategoryFormModal from '../../components/admin/CategoryFormModal';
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
  } = useProducts({ 
    page: currentPage,
    size: 10,
    query: searchQuery,
    skipInit: !isAuthenticated || role !== 'ADMIN'
  });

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
      fetchCategories({ size: 50 });
    }
  }, [isAuthenticated, role, fetchCategories]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(0);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Product Modal handlers (now only for ADD)
  const openAddProduct = () => {
    setEditingProduct(null);
    setShowProductModal(true);
  };

  const openEditProduct = (product) => {
    navigate(`/admin/products/${product.id}/edit`);
  };

  const openDeleteProduct = (product) => {
    setDeletingProduct(product);
    setShowDeleteDialog(true);
  };

  const handleProductSave = async (data, id) => {
    try {
      setIsSubmitting(true);
      if (id) {
        await updateProduct(id, data);
      } else {
        await createProduct(data);
      }
      setShowProductModal(false);
      fetchProducts();
    } catch (err) {
      console.error('Product save error:', err);
      throw err; // pass to modal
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
      fetchProducts();
    } catch (err) {
      console.error('Delete error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Category Modal handlers
  const openAddCategory = () => {
    setShowCategoryModal(true);
  };

  const handleCategorySave = async (data) => {
    try {
      setIsSubmitting(true);
      await createCategory(data);
      setShowCategoryModal(false);
      fetchCategories({ size: 50 });
    } catch (err) {
      console.error('Category save error:', err);
      throw err; // pass to modal
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <ProductTable
            products={products}
            isLoading={isLoading}
            pagination={pagination}
            onPageChange={handlePageChange}
            onEdit={openEditProduct}
            onDelete={openDeleteProduct}
          />
        )}

        {/* Add/Edit Product Modal */}
        <ProductFormModal
          isOpen={showProductModal}
          onClose={() => setShowProductModal(false)}
          product={editingProduct}
          categories={categories}
          onSave={handleProductSave}
        />

        {/* Add Category Modal */}
        <CategoryFormModal
          isOpen={showCategoryModal}
          onClose={() => setShowCategoryModal(false)}
          onSave={handleCategorySave}
        />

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
