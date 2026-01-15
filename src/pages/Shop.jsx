import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Filter, X } from 'lucide-react';
import Container from '../components/ui/Container';
import ProductCard from '../components/ui/ProductCard';
import SearchBar from '../components/ui/SearchBar';
import Pagination from '../components/ui/Pagination';
import Button from '../components/ui/Button';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import useCartStore from '../stores/useCartStore';

function Shop() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const addItem = useCartStore((state) => state.addItem);
  const getItemQuantity = useCartStore((state) => state.getItemQuantity);
  const isInCart = useCartStore((state) => state.isInCart);

  const { 
    products, 
    pagination, 
    isLoading, 
    error, 
    fetchProducts 
  } = useProducts();

  const { 
    categories, 
    fetchCategories, 
    isLoading: categoriesLoading 
  } = useCategories();

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories(); // Fetch all categories
  }, []);

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts({
      page: currentPage,
      size: 12,
      query: searchQuery,
      categoryId: selectedCategory,
    });
  }, [currentPage, searchQuery, selectedCategory]);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(0);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
    setCurrentPage(0);
    setShowMobileFilters(false);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setCurrentPage(0);
  };

  const CategorySidebar = ({ className = '' }) => (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-text">{t('categories')}</h3>
        {selectedCategory && (
          <button
            onClick={clearFilters}
            className="text-xs text-primary hover:underline"
          >
            {t('clearAll')}
          </button>
        )}
      </div>
      
      <div className="space-y-1">
        <button
          onClick={() => handleCategorySelect(null)}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
            !selectedCategory
              ? 'bg-primary/10 text-primary font-medium'
              : 'text-text hover:bg-muted/10'
          }`}
        >
          {t('allCategories')}
        </button>
        
        {categoriesLoading ? (
          <div className="space-y-2 px-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-8 bg-muted/20 rounded animate-pulse" />
            ))}
          </div>
        ) : (
          categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-text hover:bg-muted/10'
              }`}
            >
              {category.name}
            </button>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-8">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">{t('shop')}</h1>
          <p className="text-muted">{t('shopSubtitle')}</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar
            value={searchQuery}
            onSearch={handleSearch}
            placeholder={t('searchProducts')}
            className="flex-1"
          />
          
          {/* Mobile filter toggle */}
          <Button
            variant="outline"
            className="sm:hidden flex items-center gap-2"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <Filter className="h-4 w-4" />
            {t('filters')}
            {selectedCategory && (
              <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full">1</span>
            )}
          </Button>
        </div>

        {/* Mobile Filters Drawer */}
        {showMobileFilters && (
          <div className="sm:hidden mb-6 p-4 bg-surface rounded-lg border border-muted/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text">{t('filters')}</h3>
              <button onClick={() => setShowMobileFilters(false)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>
            <CategorySidebar />
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden sm:block w-64 flex-shrink-0">
            <div className="sticky top-4 p-4 bg-surface rounded-lg border border-muted/20">
              <CategorySidebar />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results info */}
            <div className="mb-4 text-sm text-muted">
              {!isLoading && (
                <>
                  {pagination.totalElements} {t('productsFound')}
                  {selectedCategory && (
                    <span className="ml-2">
                      • {t('filterActive')}
                      <button
                        onClick={clearFilters}
                        className="ml-1 text-primary hover:underline"
                      >
                        {t('clear')}
                      </button>
                    </span>
                  )}
                </>
              )}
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

            {/* Loading state */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <ProductCard key={i} isLoading />
                ))}
              </div>
            )}

            {/* Products */}
            {!isLoading && !error && products.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    id={product.id}
                    title={product.name}
                    price={product.price}
                    category={product.category}
                    stock={product.stock}
                    isInCart={isInCart(product.id)}
                    cartQuantity={getItemQuantity(product.id)}
                    onAddToCart={() => addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      category: product.category,
                      stock: product.stock,
                    })}
                  />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!isLoading && !error && products.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted mb-4">{t('noProductsFound')}</p>
                <Button variant="outline" onClick={clearFilters}>
                  {t('clearFilters')}
                </Button>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && pagination.totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  pageNumber={pagination.pageNumber}
                  totalPages={pagination.totalPages}
                  totalElements={pagination.totalElements}
                  first={pagination.first}
                  last={pagination.last}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Shop;
