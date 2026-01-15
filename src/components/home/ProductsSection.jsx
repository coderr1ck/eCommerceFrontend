import { useTranslation } from 'react-i18next';
import Container from '../ui/Container';
import Button from '../ui/Button';
import ProductCard from '../ui/ProductCard';
import { useProducts } from '../../hooks/useProducts';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../../stores/useCartStore';

function ProductsSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { products, isLoading, error, refetch } = useProducts({});
  const addItem = useCartStore((state) => state.addItem);
  const getItemQuantity = useCartStore((state) => state.getItemQuantity);
  const isInCart = useCartStore((state) => state.isInCart);

  const handleAddToCart = (product) => {
    return addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock,
    });
  };

  const handleProductClick = (productId) => {
    console.log('Navigate to product:', productId);
  };

  return (
    <section className="py-16">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-text mb-3">
            {t('ourProducts')}
          </h2>
          <p className="text-muted">{t('productsSubtitle')}</p>
        </div>

        {error && (
          <div className="text-center text-error mb-8">
            <p>{error}</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={refetch}>
              {t('retry')}
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {isLoading ? (
            [...Array(4)].map((_, index) => (
              <ProductCard key={index} isLoading />
            ))
          ) : (
            products?.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.name}
                price={product.price}
                category={product.category}
                stock={product.stock}
                isInCart={isInCart(product.id)}
                cartQuantity={getItemQuantity(product.id)}
                onAddToCart={() => handleAddToCart(product)}
                onClick={handleProductClick}
              />
            ))
          )}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" onClick={()=>navigate("/shop")}>
            {t('viewMore')}
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default ProductsSection;
