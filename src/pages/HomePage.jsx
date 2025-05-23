// import BannerComponent from '../components/homePage/BannerComponent.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductCardShimmer from '../components/product/ProductCardShimmer.jsx';
import { useEffect, useState } from "react";
import IconPanel from "../components/homePage/ServiceIconsPanel.jsx";
import ImageGrid from "../components/homePage/ImageGrid.jsx";
import HeroSection from "../components/homePage/HeroSection.jsx";
import CategoryCard from "../components/homePage/CategoryCard.jsx";
import productApi from '../services/productApi.js';

const HomePage=()=>{
    const [products,setProduct] = useState([]);
    const  get_data = async () =>{
        console.log(products);
        const res = await productApi.get('products?limit=20');
        console.log(res?.data);
        setProduct(res?.data?.products);
    } 
    useEffect(()=>{
       get_data();  
       console.log(products);
    },[])
    return(
        <main className=" grid place-items-center pb-[4rem] " >
            <HeroSection/>
            <CategoryCard/>
            {/* <BannerComponent/> */}
        <section className="gap-y-8 w-full max-w-screen-xl grid grid-cols-2 row-span-auto place-items-center py-16 md:gap-x-8 md:px-20 md:grid-cols-3  lg:grid-cols-4 ">
            <h1 className="col-span-full text-xl md:text-[38px] font-semibold font-[Jost]">OUR TRENDY <span className="font-bold">PRODUCTS</span></h1>
            { Array.isArray(products) && products.length > 0 ? products.map((prod)=>{
                return <ProductCard  key={prod.id} item={prod}/>
            }) : new Array(8).fill("").map((tab,idx)=>{
                return <ProductCardShimmer key={idx} />
            })
        }
        </section>
        <section className="flex flex-col justify-center items-center">
            <h1 className="pt-10 text-[38px] font-semibold font-[Jost] ">#Shopping Made Easy</h1>
            <ImageGrid/>
            <IconPanel/>
        </section>
        </main>
    );
}

export default HomePage;