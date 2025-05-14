import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
// import { get_data_api,post_data_api } from "../utils/helper";


const ProductDetailsPage = () => {
    const {id} = useParams();
    const [prodQty,setProdQty] = useState(1);
    const [prodVar,setProdVar] = useState(null);
    const [productDetail,setProductDetail] = useState(null);
    // console.log(productDetail?.product_info);
    const  get_data_byID = async (id) =>{
        const data = await get_data_api('api/products/'+id);
        await setProductDetail({"product_info":data});
        await setProdVar(productDetail?.product_info?.product_variant[0]?.id);
    } 
    // {console.log(prodVar)}
    useEffect(()=>{
       get_data_byID(id);
    },[])
  return (
    <>
    <div className="grid place-items-center bg-base-200 scroll-m-0">
    <section className="grid place-items-center h-max w-full max-w-screen-xl">
    <div className="flex flex-col w-full border-opacity-50 ">
        <section className="overflow-hidden bg-base-200  font-poppins w-screen max-w-screen-xl">
                <div className="max-w-screen px-4 py-4  ">
                    {/* <!-- category div --> */}
                    <div className="grid h-20 items-center text-md md:text-xl font-semibold text-gray-500 ">{ productDetail?.product_info?.category?.category } / { productDetail?.product_info?.product_type?.product_type } / { productDetail?.product_info?.product_name }</div>
                    {/* <!-- category div ends --> */}

                    <div className="flex flex-wrap -mx-4">
                        <div className="w-full px-4 md:w-1/2">
                            <div className="sticky top-0 z-10 overflow-hidden ">
                                <div className="relative mb-6 lg:mb-10 lg:h-2/4 ">
                                    <img src={ productDetail?.product_info?.product_img1 } alt=""
                                        className="object-contain w-full h-[400px] "/>     
                                </div>
                                <div className="flex ">
                                    <div className="w-1/2 p-2 sm:w-1/4">
                                        <a href="#"
                                            className="block border border-blue-300 hover:border-blue-300">
                                            <img src={ productDetail?.product_info?.product_img2 } alt=""
                                                className="object-cover w-full lg:h-20"/>
                                        </a>
                                    </div>
                                    <div className="w-1/2 p-2 sm:w-1/4">
                                        <a href="#"
                                            className="block border border-transparent hover:border-blue-300">
                                            <img src={ productDetail?.product_info?.product_img3 } alt=""
                                                className="object-cover w-full lg:h-20"/>
                                        </a>
                                    </div>
                                    <div className="w-1/2 p-2 sm:w-1/4">
                                        <a href="#"
                                            className="block border border-transparent hover:border-blue-300">
                                        
                                            <img src={ productDetail?.product_info?.product_img4 } alt=""
                                            className="object-cover w-full lg:h-20"/>    
                                            
                                        </a>
                                    </div>
                                    <div className="w-1/2 p-2 sm:w-1/4">
                                        <a href="#"
                                            className="block border border-transparent hover:border-blue-300">
                                            <img src={ productDetail?.product_info?.product_img5 } alt=""
                                            className="object-cover w-full lg:h-20"/>    
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="max-w-screen py-4 md:py-0 px-6 md:w-1/2 ">
                            <div className="lg:pl-5">
                                <div className="mb-8 ">
                                    <h2 className="max-w-xl mt-2 mb-6 text-2xl font-bold  md:text-4xl">
                                        { productDetail?.product_info?.product_name }</h2>
                                    <div className="flex items-center mb-6">
                                        <ul className="flex mr-2">
                                            <li>
                                                <a href="#">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                        fill="currentColor"
                                                        className="w-4 mr-1 text-red-500  bi bi-star "
                                                        viewBox="0 0 16 16">
                                                        <path
                                                            d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.565.565 0 0 0-.163-.505L1.71 6.745l4.052-.576a.525.525 0 0 0 .393-.288L8 2.223l1.847 3.658a.525.525 0 0 0 .393.288l4.052.575-2.906 2.77a.565.565 0 0 0-.163.506l.694 3.957-3.686-1.894a.503.503 0 0 0-.461 0z" />
                                                    </svg>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                        fill="currentColor"
                                                        className="w-4 mr-1 text-red-500  bi bi-star "
                                                        viewBox="0 0 16 16">
                                                        <path
                                                            d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.565.565 0 0 0-.163-.505L1.71 6.745l4.052-.576a.525.525 0 0 0 .393-.288L8 2.223l1.847 3.658a.525.525 0 0 0 .393.288l4.052.575-2.906 2.77a.565.565 0 0 0-.163.506l.694 3.957-3.686-1.894a.503.503 0 0 0-.461 0z" />
                                                    </svg>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                        fill="currentColor"
                                                        className="w-4 mr-1 text-red-500  bi bi-star "
                                                        viewBox="0 0 16 16">
                                                        <path
                                                            d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.565.565 0 0 0-.163-.505L1.71 6.745l4.052-.576a.525.525 0 0 0 .393-.288L8 2.223l1.847 3.658a.525.525 0 0 0 .393.288l4.052.575-2.906 2.77a.565.565 0 0 0-.163.506l.694 3.957-3.686-1.894a.503.503 0 0 0-.461 0z" />
                                                    </svg>
                                                </a>
                                            </li>
                                            <li>
                                                <a href="#">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                        fill="currentColor"
                                                        className="w-4 mr-1 text-red-500 bi bi-star "
                                                        viewBox="0 0 16 16">
                                                        <path
                                                            d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.565.565 0 0 0-.163-.505L1.71 6.745l4.052-.576a.525.525 0 0 0 .393-.288L8 2.223l1.847 3.658a.525.525 0 0 0 .393.288l4.052.575-2.906 2.77a.565.565 0 0 0-.163.506l.694 3.957-3.686-1.894a.503.503 0 0 0-.461 0z" />
                                                    </svg>
                                                </a>
                                            </li>
                                        </ul>
                                        <p className="text-xs  ">(2 customer reviews)</p>
                                    </div>
                                    <p className="max-w-md mb-8 text-gray-700">
                                        { productDetail?.product_info?.product_desc }
                                    </p>
                                    <p className="inline-block mb-2 text-3xl md:text-4xl font-bold text-gray-700 ">
                                        <span>Rs. { productDetail?.product_info?.product_price }</span>
                                        <span className="text-base font-normal text-gray-500 line-through ">
                                            Rs.{ productDetail?.product_info?.product_original_price }</span>
                                        <span className="text-xl md:text-2xl text-orange-700" >({productDetail?.product_info?.product_discount}% OFF)</span>
                                    </p>
                                    <p className="text-violet-500 font-semibold  ">inclusive of all taxes</p>
                                </div>
                                <div className="flex items-center mb-8 w-full">
                                    <h2 className=" mr-6 text-xl font-bold ">
                                        Currently : <span className="text-green-600  ">7 in stock</span>
                                    </h2>    
                                </div>
                                <div className="flex items-center mb-8">
                                    <h2 className="w-16 text-xl font-bold ">
                                        Size:</h2>
                                    <div className="flex flex-wrap -mx-2 -mb-2">
                                        {productDetail?.product_info?.product_variant?.map((obj)=>{
                                            
                                            return <button onClick={()=>setProdVar(obj?.id)}
                                            className="py-1 mb-2 mr-2 border w-11 focus:border-blue-400 focus:text-blue-600 ">{obj?.product_size}
                                            </button>
                                        })}
                                        
            
                                    </div>
                                </div>
                                <div className="w-32 mb-8 ">
                                    <label htmlFor=""
                                        className="w-full text-xl font-semibold text-gray-700 ">Quantity</label>
                                    <div className="relative flex flex-row w-full h-10 mt-4 bg-transparent rounded-lg">
                                        
                                        <button onClick={()=>prodQty>1?setProdQty(prodQty-1):setProdQty(1)}
                                            className="w-20 h-full text-gray-600 bg-gray-300 rounded-l outline-none cursor-pointer  hover:text-gray-700  hover:bg-gray-400" >
                                            <span className="m-auto text-2xl font-thin">-</span>
                                        </button>
                                        <div 
                                            className="flex items-center justify-center w-full font-semibold text-center text-gray-700 placeholder-gray-700 bg-gray-300 outline-none  focus:outline-none text-md hover:text-black"
                                            >{prodQty}</div>
                                        <button onClick={()=>setProdQty(prodQty+1)}
                                            className="w-20 h-full text-gray-600 bg-gray-300 rounded-r outline-none cursor-pointer  hover:text-gray-700 hover:bg-gray-400">
                                            <span className="m-auto text-2xl font-thin">+</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center -mx-4 ">
                                    <div className="w-full px-4 mb-4 lg:w-1/2 lg:mb-0">
                                        <button
                                            className="flex items-center justify-center w-full p-4 text-blue-500 border border-blue-500 rounded-md   hover:bg-blue-600 hover:border-blue-600 hover:text-gray-100 " onClick={()=>post_data_api("api/cart/addItem",{
                                                product_id: id,
                                                variant_id : prodVar,
                                                product_qty:prodQty,
                                            })}>
                                            Add to Cart
                                        </button>
                                    </div>
                                    {/* <div className="w-full px-4 mb-4 lg:mb-0 lg:w-1/2">
                                        <button
                                            className="flex items-center justify-center w-full p-4 text-blue-500 border border-blue-500 rounded-md   hover:bg-blue-600 hover:border-blue-600 hover:text-gray-100 ">
                                            Add to wishlist
                                        </button>
                                    </div> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </section>
    </div>
</section>
</div>
</>
  );
}

export default ProductDetailsPage;