import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import Button from './Button';
import FallbackImage from './FallbackImage';

function ProductCardSkeleton() {
  return (
    <div className="bg-surface rounded-xl border border-border/50 overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-100" />
      <div className="p-5">
        <div className="h-3 w-16 bg-gray-200 rounded-full mb-3" />
        <div className="h-5 w-3/4 bg-gray-200 rounded mb-2" />
        <div className="h-6 w-1/3 bg-gray-200 rounded mb-4" />
        <div className="h-10 w-full bg-gray-200 rounded-lg" />
      </div>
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
      className="group bg-surface rounded-xl border border-border/50 overflow-hidden hover:shadow-soft hover:border-primary/20 transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={handleCardClick}
    >
      <div className="aspect-square overflow-hidden bg-surface relative flex items-center justify-center border-b border-border/30">
        {imageError || !image ? (
          <FallbackImage className="w-full h-full bg-surface flex flex-col items-center justify-center text-muted" />
        ) : (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}
        
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isOutOfStock && (
            <span className="bg-error/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-sm">
              {t('outOfStock')}
            </span>
          )}
          {!isOutOfStock && stock <= 5 && (
            <span className="bg-warning/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-sm">
              {t('lowStock', { count: stock })}
            </span>
          )}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-auto">
          {category && (
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-muted mb-2">
              {category}
            </span>
          )}
          
          <h3 className="text-text font-medium text-base mb-1 line-clamp-2 leading-snug group-hover:text-primary transition-colors" title={title}>
            {title}
          </h3>
          
          <p className="text-text font-bold text-lg mb-4">₹{price?.toLocaleString('en-IN')}</p>
        </div>
        
        <Button 
          variant={showAdded ? 'secondary' : isOutOfStock || !canAddMore ? 'outline' : 'primary'} 
          size="sm" 
          className="w-full mt-auto font-semibold py-2.5 rounded-lg shadow-sm"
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
