import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import productApi from "../services/productApi";
import ProductSkeleton from "../components/product/ProductDetailSkeleton";

const Thumbnail = ({ src, isActive, onClick }) => (
  <button
    onClick={() => onClick(src)}
    className={`border rounded-lg overflow-hidden transition-shadow duration-200 
      ${isActive ? 'shadow-lg border-blue-500' : 'border-gray-200 hover:shadow-md'}`}
  >
    <img className="w-full h-16 sm:h-20 object-cover" src={src} alt="Product thumbnail" />
  </button>
);

const Badge = ({ children }) => (
  <span className="inline-block bg-gray-200 text-gray-800 text-xs sm:text-sm px-2 py-1 rounded-full mr-2 mb-2">
    {children}
  </span>
);

const Rating = ({ value, count }) => {
  const stars = [];
  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  for (let i = 0; i < fullStars; i++) stars.push(<FaStar key={`star-full-${i}`} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400" />);
  if (hasHalf) stars.push(<FaStarHalfAlt key="star-half" className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400" />);
  for (let i = 0; i < emptyStars; i++) stars.push(<FaRegStar key={`star-empty-${i}`} className="w-4 sm:w-5 h-4 sm:h-5 text-yellow-400" />);

  return (
    <div className="flex items-center text-sm sm:text-base">
      <div className="flex">{stars}</div>
      <span className="ml-2 text-xs sm:text-sm text-gray-600">({count} reviews)</span>
    </div>
  );
};

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [prodQty, setProdQty] = useState(1);
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    async function fetchProduct() {
      try {
        const { data, status } = await productApi.get(`/products/${id}`);
        if (status === 200) {
            console.log(data);
          setProduct(data);
          setMainImage(data.images[0] || data.thumbnail);
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
      }
    }
    fetchProduct();
  }, [id]);
  
  const discountedPrice = Math.round(
    product?.price - (product?.price * product?.discountPercentage) / 100
  );

  if (!product) return <ProductSkeleton/>;


  return (
    <main className="w-full  max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8 py-6 font-poppins ">
      <nav className="text-xs sm:text-sm text-gray-500 mb-4">
        {product?.category && `${product?.category} >`} {product?.brand && `${product?.brand} >`} {' '}
        <span className="text-gray-700 font-medium">{product?.title}</span>  
      </nav>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {/* Image Gallery */}
        <section className="space-y-4 max-w-md mx-auto sm:mx-0">
          <div className="relative w-full pb-[100%] bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={mainImage}
              alt={product?.title}
              className="absolute inset-0 min-h-md min-w-md w-full h-full max-h-md max-w-md object-contain"
            />
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {product?.images.map((img, i) => (
              <Thumbnail
                key={i}
                src={img}
                isActive={img === mainImage}
                onClick={setMainImage}
              />
            ))}
          </div>
        </section>

        {/* Product Info */}
        <aside className="space-y-6 max-w-xl mx-auto sm:mx-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
            {product?.title}
          </h1>

          <Rating value={product?.rating} count={product?.rating.count} />

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            {product?.description}
          </p>

          <div className="space-y-1">
            <div className="flex items-baseline space-x-2 sm:space-x-3">
              <span className="text-2xl sm:text-3xl font-semibold text-gray-900">
                Rs. {discountedPrice}
              </span>
              <span className="text-base sm:text-lg text-gray-500 line-through">
                Rs. {product?.price}
              </span>
              <span className="text-xs sm:text-sm text-green-600">
                -{product?.discountPercentage}%
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">inclusive of all taxes</p>
          </div>

          <p className="text-sm sm:text-base">
            <span className="font-semibold">Availability:</span>{' '}
            <span
              className={`font-medium ${
                product?.availabilityStatus === 'In Stock' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {product?.availabilityStatus}
            </span>
          </p>

          <div className="flex items-center space-x-2 sm:space-x-4 max-w-xs">
            <button
              onClick={() => setProdQty(q => Math.max(1, q - 1))}
              className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center bg-gray-200 rounded-l-lg hover:bg-gray-300"
            >
              -
            </button>
            <div className="w-10 sm:w-12 h-8 sm:h-10 flex items-center justify-center bg-gray-100 text-sm sm:text-base">
              {prodQty}
            </div>
            <button
              onClick={() => setProdQty(q => q + 1)}
              className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center bg-gray-200 rounded-r-lg hover:bg-gray-300"
            >
              +
            </button>
          </div>

          <button
            className="w-full py-2 sm:py-3 bg-blue-600 text-sm sm:text-base text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() =>
              post_data_api("api/cart/addItem", {
                product_id: id,
                product_qty: prodQty,
              })
            }
          >
            Add to Cart
          </button>

          {/* Tabbed Section */}
        </aside>

        <aside className="md:col-span-2 bg-white shadow-md rounded-lg p-4 sm:p-6">    
          <div className="mt-6">
            <div className="flex border-b">
              <button
                className={`py-2 px-4 -mb-px font-semibold border-b-2 transition-colors ${
                  activeTab === 'details' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600'
                }`}
                onClick={() => setActiveTab('details')}
              >
                Details
              </button>
              <button
                className={`ml-4 py-2 px-4 -mb-px font-semibold border-b-2 transition-colors ${
                  activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600'
                }`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews
              </button>
            </div>
            <div className="pt-4">
              {activeTab === 'details' && (
                <div className="space-y-2 text-sm sm:text-base text-gray-600 flex md:flex-row flex-col justify-between">
                <div>
                  <p><span className="font-semibold">SKU:</span> {product?.sku}</p>
                  <p><span className="font-semibold">Dimensions:</span> {product?.dimensions.width}×{product?.dimensions.height}×{product?.dimensions.depth} mm</p>
                  <p><span className="font-semibold">Weight:</span> {product?.weight} g</p>
                  <p><span className="font-semibold">Shipping:</span> {product?.shippingInformation}</p>
                  <p><span className="font-semibold">Return:</span> {product?.returnPolicy}</p>
                  <p><span className="font-semibold">Warranty:</span> {product?.warrantyInformation}</p>
                </div>
                <div className="mt-4 flex flex-col space-x-4 items-start">
                    <img src={product?.meta.qrCode} alt="QR Code" className="w-16 sm:w-20 h-16 sm:h-20" />
                    <div className="mt-2 sm:mt-0 text-xs sm:text-sm text-gray-500">Barcode: {product?.meta.barcode}</div>
                  </div>
                </div>
              )}
            {activeTab === 'reviews' && (
                <div className="space-y-4">
                    {product?.reviews.length > 0 ? (
                    product?.reviews.map((rev, idx) => (
                        <div key={idx} className="border p-4 rounded-lg shadow-sm bg-white">
                        <div className="flex items-center justify-between mb-1">
                            <div>
                            <span className="font-semibold">{rev.reviewerName}</span>
                            <p className="text-sm text-gray-500">{new Date(rev.date).toLocaleDateString()}</p>
                            </div>
                            <Rating value={rev.rating} count={0} />
                        </div>
                        <p className="text-gray-700">{rev.comment}</p>
                        </div>
                    ))
                    ) : (
                    <p className="text-gray-600">No reviews yet.</p>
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
