import {useEffect, useState} from 'react'
import { CiImageOn } from "react-icons/ci";
import imagesApi from "../../services/imagesApi";

export const SquareImageContainer = (imgSrc)=>{
  return (<img className='aspect-square object-cover ' src={`${imgSrc}`}/>)
}

export const ImageShimmerCard = ()=>{
  return (
  <div className="aspect-square rounded-md  bg-base-300 flex items-center justify-center md:m-2">
    <CiImageOn size={24} className='text-gray-500 animate-pulse'/>
  </div>)
}
   
const ImageGrid = () => {
  const [images,setImages] = useState(null);
    const  get_data = async () =>{
        console.log(images);
        const res = await imagesApi.get('products');
        setImages(res?.data);
    } 
    useEffect(()=>{
       get_data();
       console.log(images);
    },[])
  return (
    <section className="bg-white h-auto w-screen max-w-screen-xl grid gap-2 p-6 py-8 items-center justify-evenly grid-rows-4 grid-cols-3 md:px-16 md:grid-rows-3 md:grid-cols-4 lg:px-24 lg:grid-rows-2 lg:grid-cols-6">
         {Array.isArray(images) && images.length > 0 ? images.slice(8).map((img)=>{
                return  SquareImageContainer(img?.image)
            }) : new Array(12).fill("").map((tab,idx)=>{
                return <ImageShimmerCard key={idx}/>
            })
          }
    </section>
  )
}



export default ImageGrid