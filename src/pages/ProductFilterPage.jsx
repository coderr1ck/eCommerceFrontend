import React from 'react'
// import FilterHead from './filterSubComponents/FilterHead';
// import FilterHead2 from './filterSubComponents/FilterHead2';
import ProductCard from '../components/product/ProductCard';
import { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
// import { get_data_api } from '../utils/helper';

const ProductFilterPage = () => {
    const {search} = useParams();
    const [items, setItems] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [category ,setCategory] = useState([]);
    const [categoryVal ,setCategoryVal] = useState([]);
    const [price,setPrice] = useState(null);
    const [sortBy,setsortBy] = useState(null);

    const  get_data = async (currentPage,categoryVal) =>{
        // const data =await get_data_api("api/products/?page="+currentPage+"&search="+search+"&price="+price+"&sort="+sortBy+"&category="+categoryVal); 
        // alert(data?.results);
        // await setTotalPages(Math.ceil(data?.count / 20));
        // await setItems(data?.results);

    } 
    const  get_Category_data = async () =>{
      const dataCat =await get_data_api("api/productCategory/?search="+search);
      console.log("DATA ___:",dataCat?.results);
      await setCategory(dataCat?.results);
    } 

    const handlePageChange = (page) => {
      setCurrentPage(page);
    };

    console.log(items,search,currentPage);

    useEffect(()=>{
        get_data(currentPage,categoryVal);
        console.log("State variables:");
    },[categoryVal,currentPage,price,sortBy])

    useEffect(()=>{
      setCategoryVal([]);
      setPrice(null);
      setsortBy(null);
  },[search])

    useEffect(()=>{
      get_Category_data();
    },[search])

  return (
<main className="relative">
  {console.log("Search Keyword:",search)}
  {/* <FilterHead searchKeyword={search}/> */}
  {/* <FilterHead2/> */}
  <section class="px-6 hidden md:block sticky top-0 z-10"  key={2}>
        <div class="flex flex-row h-12  bg-base-300 items-center justify-between  pt-2 px-6">
        <header class="footer-title">FILTERS</header> 
            <div class="dropdown dropdown-bottom dropdown-end">
                <div tabindex="0" role="button" class="  px-6 py-1 border-2 border-slate-500">Sort By : <b>Product Price</b> </div>
                    <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow bg-base-100  w-52">
                        <li><button onClick={()=>setsortBy(1)}>High to Low</button></li>
                        <li><button onClick={()=>setsortBy(0)}>Low to High</button></li>
                    </ul>
                </div>
            </div>
</section>
{console.log("Sort Balue : "+sortBy)}
<section class="h-max w-screen grid grid-cols-2 lg:grid-cols-5 grid-rows-1  md:gap-5  lg:py-2 lg:px-6 "  key={3}>

        <section class="hidden md:flex flex-col bg-base-300 w-full max-w-64  items-start justify-start "  key={4}>
    
        <div class="divider mt-0 p-0 mb-2 h-1 sticky top-14"></div>
        <div class="flex flex-col h-fit  bg-base-300  px-8 self-start w-full"  key={6}>
          <header class="footer-title pt-4">CATEGORIES</header>
          <form action="">
          <ul class="py-4">
              {category ? category.map((obj)=>{
                return <li><input checked={categoryVal.includes(obj?.product_type)} type="checkbox" onChange={()=>setCategoryVal(!categoryVal.includes(obj?.product_type) ? [obj?.product_type,...categoryVal] : categoryVal.filter(a=>a!==obj?.product_type))} class="mr-2"/>{obj?.product_type}</li>
              }):<></>}
              
          </ul>
        </form> 
        </div>
        {console.log(categoryVal)}
        {/* <!-- price --> */}
        <div class="divider m-1 p-0 h-0 bg-base-300" ></div> 
        <div class="flex flex-col h-fit  bg-base-300 sticky top-14 py-8 px-8  w-full"  key={5}>
          <header class="footer-title pt-4">PRICE</header>
          <ul  class="flex flex-col py-4 items-center justify-center w-full">
            <input className='w-full' type="range" min="0" max="15000" value={price? price : 15000} class="range range-xs range-accent"  onChange={(e)=>setPrice(e.target.value)}/>
            <ul class="flex justify-between w-full text-xs">
              <li>0</li>
              <li>{price?price:15000}</li>
            </ul>
      
          </ul>
        </div>
         


        </section>

        <section class=" w-full flex flex-wrap  md:row-start-1 md:col-start-2 col-end-6  lg:flex-cols-5  lg:flex-rows-5  gap-5"  key={8}> 
              { items ? items.map((prod)=>{
              return (<ProductCard  key={prod.id} item={prod}/>);
              }):<><h1>Loading...</h1></>}
      
  
        </section>



  {/* <!-- pagination tabs --> */}
    {totalPages>1 ? <section class="hidden md:flex items-center justify-center row-end-auto col-start-1 col-end-6 bg-base-300 w-full h-20 " >
    <div class="join">
      <button disabled={currentPage===1} onClick={()=>handlePageChange(currentPage-1)} class="join-item btn disabled:pointer-events-none">«</button>
      <button disabled={currentPage===1} onClick={()=>handlePageChange(1)} class="join-item btn">1</button>
      <button disabled={currentPage===2} onClick={()=>handlePageChange(2)} class="join-item btn">2</button>
      {totalPages>3 ? 
      <>
        <button class="join-item btn">...</button>
        <button disabled={currentPage===totalPages} onClick={()=>handlePageChange(totalPages)} class="join-item btn">{totalPages}</button>
      </>:<></>}
      <button disabled={currentPage===totalPages} onClick={()=>handlePageChange(currentPage+1)} class="join-item btn">»</button>
    </div>

    </section>:<></>}

</section>

</main>
   
  );
}


export default ProductFilterPage;