import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageOff, Check } from 'lucide-react';
import Button from './Button';

function ProductCardSkeleton() {
  return (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-200" />
      <div className="p-4">
        <div className="h-4 w-16 bg-gray-200 rounded mb-2" />
        <div className="h-5 w-full bg-gray-200 rounded mb-2" />
        <div className="h-6 w-20 bg-gray-200 rounded mb-3" />
        <div className="h-9 w-full bg-gray-200 rounded" />
      </div>
    </div>
  );
}

function FallbackImage() {
  return (
    <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-muted">
      <ImageOff size={48} strokeWidth={1.5} />
      <span className="text-sm mt-2">No Image</span>
    </div>
  );
}

function ProductCard({ 
  id,
  image, 
  title, 
  price, 
  category,
  stock = 0,
  isLoading = false,
  onAddToCart,
  onClick,
  isInCart = false,
  cartQuantity = 0,
}) {
  const { t } = useTranslation();
  const [imageError, setImageError] = useState(false);
  const [showAdded, setShowAdded] = useState(false);

  const isOutOfStock = stock <= 0;
  const canAddMore = !isOutOfStock && cartQuantity < stock;

  if (isLoading) {
    return <ProductCardSkeleton />;
  }

  const handleCardClick = () => {
    if (onClick) onClick(id);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart && canAddMore) {
      const result = onAddToCart(id);
      if (result?.success !== false) {
        setShowAdded(true);
        setTimeout(() => setShowAdded(false), 1500);
      }
    }
  };

  const getButtonContent = () => {
    if (showAdded) {
      return (
        <>
          <Check className="h-4 w-4 mr-1" />
          {t('addedToCart')}
        </>
      );
    }
    if (isOutOfStock) {
      return t('outOfStock');
    }
    if (!canAddMore) {
      return t('maxInCart');
    }
    return t('addToCart');
  };

  return (
    <div 
      className="bg-surface rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="aspect-square overflow-hidden bg-gray-100 relative">
        {imageError || !image ? (
          <FallbackImage />
        ) : (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="bg-error text-white px-3 py-1 rounded-full text-sm font-medium">
              {t('outOfStock')}
            </span>
          </div>
        )}
        {!isOutOfStock && stock <= 5 && (
          <div className="absolute top-2 right-2">
            <span className="bg-warning text-white px-2 py-0.5 rounded-full text-xs font-medium">
              {t('lowStock', { count: stock })}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        {category && (
          <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded mb-2">
            {category}
          </span>
        )}
        
        <h3 className="text-text font-medium text-lg mb-2 truncate" title={title}>
          {title}
        </h3>
        
        <p className="text-secondary font-bold text-xl mb-3">₹{price?.toLocaleString('en-IN')}</p>
        
        <Button 
          variant={showAdded ? 'secondary' : isOutOfStock || !canAddMore ? 'outline' : 'primary'} 
          size="sm" 
          className="w-full"
          onClick={handleAddToCart}
          disabled={isOutOfStock || !canAddMore}
        >
          {getButtonContent()}
        </Button>
      </div>
    </div>
  );
}

ProductCard.Skeleton = ProductCardSkeleton;

export default ProductCard;
