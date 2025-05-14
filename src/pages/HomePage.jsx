// import BannerComponent from '../components/homePage/BannerComponent.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import { useEffect, useState } from "react";
import IconPanel from "../components/homePage/ServiceIconsPanel.jsx";
import ImageGrid from "../components/homePage/ImageGrid.jsx";
import HeroSection from "../components/homePage/HeroSection.jsx";
import CategoryCard from "../components/homePage/CategoryCard.jsx";
import api from '../services/api.js';

const HomePage=()=>{
    const [products,setProduct] = useState([]);
    const  get_data = async () =>{
        console.log(products);
        const res = await api.get('products');
        await setProduct(res?.data);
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
        <section className="md:px-20 gap-y-8 h-max w-screen max-w-screen-xl grid lg:grid-cols-4 grid-rows-auto md:grid-cols-2  place-items-center py-16 ">
            <h1 className="col-span-4 text-[38px] font-semibold font-[Jost]">OUR TRENDY <span className="font-bold">PRODUCTS</span></h1>
            { Array.isArray(products) && products.length > 0 ? products.map((prod)=>{
                return <ProductCard  key={prod.id} item={prod}/>
            }) : <h1>Loading..</h1>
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