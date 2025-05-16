import { AiFillProduct } from "react-icons/ai";

export const ProductCardShimmer = ()=>{
  return (
  <div  className="aspect-square w-full bg-white border border-gray-200 rounded-md flex items-center justify-center md:m-2 flex-col">
      <AiFillProduct size={120} className="text-gray-200 animate-pulse"/>
  </div>)
}

export default ProductCardShimmer;