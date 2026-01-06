import { Link } from "react-router-dom";

const ProductCard =({item})=>{
    // console.log(item);
    return(
      <Link to={"/product/"+item?.id}>
        <div className="group w-full flex-col overflow-hidden bg-white relative flex max-w-60 max-h-[22rem]  border border-gray-100 shadow-lg">
            <div className="relative flex h-80 w-full overflow-hidden" >
              <img className="absolute top-0 right-0 h-full w-full object-cover object-top " src={ item?.thumbnail } alt="product image" />
              <div className="absolute bottom-0 mb-4 flex w-full justify-center space-x-4">
              </div>
        
              <div className="absolute -right-16 bottom-0 mr-2 mb-4 space-y-2 transition-all duration-300 group-hover:right-0">
                <button className="flex h-10 w-10 items-center justify-center bg-gray-900 text-white transition hover:bg-gray-700">
                  <i className="uil uil-heart text-xl "></i>
                </button>
                <button className="flex h-10 w-10 items-center justify-center bg-gray-900 text-white transition hover:bg-gray-700">
                  <i className="uil uil-shopping-cart-alt text-xl "></i>
                </button>
              </div>
            </div>
            <div className="mt-4 ">
              <div>
                <h5 className="pl-6 pr-3 tracking-tight text-gray-500 overflow-clip h-7">{ item?.title }</h5>
              </div>
              <div className="mb-5 pl-6">
                <p>
                  <span className="text-sm font-bold text-gray-900 pr-1">Rs. { item?.price}</span>
                  <span className="text-xs text-gray-400 line-through pr-1">Rs. { item?.price} </span> 
                  <span className="text-sm text-red-600">({ item?.price } % off)</span>
                </p>
              </div>
            </div>
          </div>  
          </Link>
    );
}

export default ProductCard;