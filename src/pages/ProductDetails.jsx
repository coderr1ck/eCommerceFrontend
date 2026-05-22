import { useParams, useNavigate,useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { AlertCircle, ArrowLeft } from 'lucide-react';
import FallbackImage from '../components/ui/FallbackImage';
import Rating from '../components/ui/Rating';
import { getProductById } from "../services/api";
import useCartStore from "../stores/useCartStore";
import { useAuth } from "../context/AuthContext";
import Button from "../components/ui/Button";

const Thumbnail = ({ src, isActive, onClick }) => (
  <button
    onClick={() => onClick(src)}
    className={`relative border rounded-lg overflow-hidden transition-all duration-200 aspect-square bg-surface flex items-center justify-center
      ${isActive ? 'shadow-md border-primary ring-2 ring-primary/20' : 'border-border hover:shadow-sm'}`}
  >
    <img className="w-full h-full object-contain p-1" src={src} alt="Product thumbnail" />
  </button>
);

// Shimmer UI Component
const ProductSkeleton = () => (
  <main className="w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
    <div className="h-4 bg-muted/20 rounded w-1/3 mb-6"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
      <div className="space-y-4">
        <div className="w-full pb-[100%] bg-muted/20 rounded-xl"></div>
        <div className="grid grid-cols-4 gap-3">
          {[1,2,3,4].map(i => <div key={i} className="aspect-square bg-muted/20 rounded-lg"></div>)}
        </div>
      </div>
      <div className="space-y-6">
        <div className="h-10 bg-muted/20 rounded w-3/4"></div>
        <div className="h-6 bg-muted/20 rounded w-1/4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-muted/20 rounded w-full"></div>
          <div className="h-4 bg-muted/20 rounded w-5/6"></div>
          <div className="h-4 bg-muted/20 rounded w-4/6"></div>
        </div>
        <div className="h-12 bg-muted/20 rounded w-1/3"></div>
        <div className="h-12 bg-muted/20 rounded w-full"></div>
      </div>
    </div>
  </main>
);



const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  // States
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [imageError, setImageError] = useState(false);
  const [prodQty, setProdQty] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  
  // API States
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    let isMounted = true;

    async function fetchProduct() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getProductById(id);
        
        if (isMounted) {
          setProduct(data);
          const imageUrls = data.images?.map(img => img.url) || [];
          if (data.primaryImageUrl && !imageUrls.includes(data.primaryImageUrl)) {
              imageUrls.unshift(data.primaryImageUrl);
          }
          const primaryImg = imageUrls[0] || "";
          setMainImage(primaryImg);
          setImageError(!primaryImg); // Immediately show fallback if no images
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || "Failed to load product details.");
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    
    if (id) {
      fetchProduct();
    }
    
    return () => { isMounted = false; };
  }, [id]);

  if (isLoading) return <ProductSkeleton />;

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4">
        <AlertCircle className="w-12 h-12 text-error mb-4" />
        <h2 className="text-2xl font-bold text-text mb-2">Oops! Something went wrong</h2>
        <p className="text-muted mb-6">{error}</p>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>
    );
  }

  if (!product) return <div className="text-center py-20 text-muted">Product not found.</div>;

  // Safe calculated fields
  const discount = product.discountPercentage || 0;
  const discountedPrice = product.price ? Math.round(product.price - (product.price * discount) / 100) : 0;
  const stock = product.stock || 0;
  const isOutOfStock = stock <= 0;
  const imageUrls = product.images?.map(img => img.url) || (product.primaryImageUrl ? [product.primaryImageUrl] : []);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }

    if (isOutOfStock) return;
    
    addItem({
      id: product.id,
      name: product.name || product.title,
      price: product.price,
      category: product.category,
      stock: stock,
      primaryImageUrl: mainImage
    }, prodQty);
    
    // Reset quantity after adding
    setProdQty(1);
  };

  return (
    <main className="w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-sm font-medium text-muted hover:text-primary transition-colors mb-4 group w-fit"
      >
        <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>
      
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs sm:text-sm text-muted bg-surface/50 px-4 py-2 rounded-full border border-border/50 w-fit overflow-hidden mb-8">
        <button onClick={() => navigate('/')} className="hover:text-primary transition-colors shrink-0">Home</button>
        <span className="opacity-50 shrink-0">/</span>
        <button onClick={() => navigate('/shop')} className="hover:text-primary transition-colors shrink-0">Shop</button>
        {product.category && (
          <>
            <span className="opacity-50 shrink-0">/</span>
            <span className="capitalize shrink-0">{product.category}</span>
          </>
        )}
        <span className="opacity-50 shrink-0">/</span>
        <span className="text-text font-medium truncate max-w-[120px] sm:max-w-[200px]">
          {product.name || product.title}
        </span>  
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Image Gallery */}
        <section className="space-y-4 max-w-md md:max-w-none mx-auto w-full">
          <div className="relative w-full aspect-square bg-surface rounded-xl overflow-hidden border border-border/50 flex items-center justify-center">
            {imageError ? (
              <FallbackImage />
            ) : (
              <img
                src={mainImage}
                alt={product.name || product.title}
                className="w-full h-full object-contain p-4 sm:p-6"
                onError={() => setImageError(true)}
              />
            )}
            
            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
                {isOutOfStock && (
                <span className="bg-error/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-sm">
                    Out of Stock
                </span>
                )}
                {discount > 0 && !isOutOfStock && (
                <span className="bg-success/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-sm">
                    {discount}% OFF
                </span>
                )}
            </div>
          </div>
          
          {/* Thumbnails */}
          {imageUrls.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {imageUrls.map((img, i) => (
                <Thumbnail
                    key={i}
                    src={img}
                    isActive={img === mainImage}
                    onClick={(src) => {
                      setMainImage(src);
                      setImageError(false); // Reset error state when switching images
                    }}
                />
                ))}
            </div>
          )}
        </section>

        {/* Product Info */}
        <aside className="space-y-6 max-w-xl mx-auto md:mx-0 w-full flex flex-col">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text mb-3 leading-tight">
                {product.name || product.title}
            </h1>
            <Rating value={product.rating || 4.5} count={product.reviews?.length || 128} />
          </div>

          <div className="space-y-1 py-4 border-y border-border/50">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold text-text">
                ₹{discountedPrice?.toLocaleString('en-IN')}
              </span>
              {discount > 0 && (
                  <span className="text-lg text-muted line-through font-medium">
                    ₹{product.price?.toLocaleString('en-IN')}
                  </span>
              )}
            </div>
            <p className="text-xs text-muted">Inclusive of all taxes</p>
          </div>

          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <p className="text-sm">
                <span className="font-semibold text-text">Availability:</span>{' '}
                <span className={`font-bold ${isOutOfStock ? 'text-error' : 'text-success'}`}>
                {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                </span>
                {!isOutOfStock && <span className="text-muted ml-2">({stock} units left)</span>}
            </p>

            <div className="flex items-center space-x-4">
                {/* Quantity Selector */}
                <div className="flex items-center bg-surface border border-border/60 rounded-full overflow-hidden shadow-sm h-12 w-32">
                  <button
                      onClick={() => setProdQty(q => Math.max(1, q - 1))}
                      disabled={isOutOfStock || prodQty <= 1}
                      className="flex-1 h-full flex items-center justify-center hover:bg-surface-hover text-text transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-medium"
                  >
                      -
                  </button>
                  <div className="w-10 h-full flex items-center justify-center bg-background text-text text-sm font-semibold border-x border-border/60">
                      {prodQty}
                  </div>
                  <button
                      onClick={() => setProdQty(q => (!isOutOfStock && q < stock ? q + 1 : q))}
                      disabled={isOutOfStock || prodQty >= stock}
                      className="flex-1 h-full flex items-center justify-center hover:bg-surface-hover text-text transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-medium"
                  >
                      +
                  </button>
                </div>

                <Button
                  variant="primary"
                  className="flex-1 h-12 text-base font-semibold rounded-full shadow-md hover:shadow-lg transition-all"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                >
                  {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                </Button>
            </div>
          </div>
        </aside>

        {/* Tabbed Section */}
        <aside className="md:col-span-2 bg-surface shadow-sm border border-border/50 rounded-xl p-5 sm:p-8 mt-4">    
          <div>
            <div className="flex gap-2 sm:gap-4 border-b border-border/30 pb-4 mb-6">
              <button
                className={`py-2 px-6 rounded-full font-semibold text-sm sm:text-base transition-all ${
                  activeTab === 'details' ? 'bg-primary text-white shadow-md' : 'bg-surface hover:bg-surface-hover text-muted border border-border/50'
                }`}
                onClick={() => setActiveTab('details')}
              >
                Product Details
              </button>
              <button
                className={`py-2 px-6 rounded-full font-semibold text-sm sm:text-base transition-all ${
                  activeTab === 'reviews' ? 'bg-primary text-white shadow-md' : 'bg-surface hover:bg-surface-hover text-muted border border-border/50'
                }`}
                onClick={() => setActiveTab('reviews')}
              >
                Customer Reviews
              </button>
            </div>
            
            <div className="pt-2">
              {activeTab === 'details' && (
                <div className="space-y-4 text-sm sm:text-base text-muted">
                  <div className="space-y-2">
                    <p><span className="font-semibold text-text">SKU:</span> {product.sku || `PRD-${id.substring(0,6).toUpperCase()}`}</p>
                    <p><span className="font-semibold text-text">Category:</span> <span className="capitalize">{product.category || 'General'}</span></p>
                    {product.dimensions && <p><span className="font-semibold text-text">Dimensions:</span> {product.dimensions.width}×{product.dimensions.height}×{product.dimensions.depth} mm</p>}
                    {product.weight > 0 && <p><span className="font-semibold text-text">Weight:</span> {product.weight} g</p>}
                    <p><span className="font-semibold text-text">Shipping:</span> {product.shippingInformation || 'Standard Shipping'}</p>
                    <p><span className="font-semibold text-text">Return Policy:</span> {product.returnPolicy || '30 days return'}</p>
                    <p><span className="font-semibold text-text">Warranty:</span> {product.warrantyInformation || '1 year warranty'}</p>
                  </div>
                </div>
              )}
            {activeTab === 'reviews' && (
                <div className="space-y-4">
                    {product.reviews?.length > 0 ? (
                    product.reviews.map((rev, idx) => (
                        <div key={idx} className="border border-border/60 p-4 sm:p-5 rounded-xl shadow-sm bg-background/50">
                        <div className="flex items-center justify-between mb-2">
                            <div>
                            <span className="font-semibold text-text">{rev.reviewerName}</span>
                            <p className="text-xs sm:text-sm text-muted">{new Date(rev.date).toLocaleDateString()}</p>
                            </div>
                            <Rating value={rev.rating} count={0} />
                        </div>
                        <p className="text-sm sm:text-base text-text">{rev.comment}</p>
                        </div>
                    ))
                    ) : (
                    <div className="text-center py-8">
                        <p className="text-muted">No reviews yet for this product.</p>
                    </div>
                    )}
                </div>
                )}
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
};

export default ProductDetailsPage;
