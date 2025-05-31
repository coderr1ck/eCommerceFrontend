const ProductSkeleton = () => {
  return (
    <div className="w-full animate-pulse  px-6 py-8 max-w-6xl mx-auto md:mx-44 space-y-10">

      {/* Top Section: Image + Info */}
      <div className="flex flex-col lg:flex-row gap-8 md:gap-16">
        {/* Image and Thumbnails */}
        <div className="w-full lg:w-1/3">
          <div className="w-full aspect-square bg-gray-300 rounded-lg" />
          <div className="flex gap-2 mt-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-16 h-16 bg-gray-300 rounded-lg" />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 space-y-4">
          <div className="h-12 w-3/4 bg-gray-300 rounded" /> {/* Title */}
          <div className="h-10 w-1/4 bg-gray-300 rounded" /> {/* Reviews */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-300 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-5/6" />
            <div className="h-4 bg-gray-300 rounded w-4/6" />
          </div>
          <div className="h-16 bg-gray-300 rounded w-2/4" /> {/* Price */}
          <div className="h-6 bg-gray-300 rounded w-1/3" /> {/* Availability */}

          {/* Quantity + Button */}
          <div className="flex items-center gap-4 mt-2">
            <div className="h-10 w-20 bg-gray-300 rounded" />
            <div className="h-10 w-10 bg-gray-300 rounded" />
            <div className="h-10 w-10 bg-gray-300 rounded" />
          </div>
          <div className="h-12 bg-gray-300 rounded-lg w-1/2 mt-4" /> {/* Add to Cart */}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b pb-2">
        <div className="h-10 w-28 bg-gray-300 rounded" />
        <div className="h-10 w-28 bg-gray-300 rounded" />
      </div>

      {/* Details Section */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="h-4 bg-gray-300 rounded w-3/4" />
        ))}
      </div>

     
    </div>
  );
};

export default ProductSkeleton;
