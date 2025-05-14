import React from 'react'
import image from '../../assets/t1.jpg'; 
import image2 from '../../assets/t2.png'
import image3 from '../../assets/t3.png'
const CategoryCard = () => {
  return (
    <div className='max-w-screen-xl w-screen h-auto flex flex-col  md:flex-row justify-evenly items-center  md:p-10 md:py-10  md:h-80 md:gap-10 md:scale-[0.90]'  >
       <div style={{ backgroundImage:`url(${image3})` }} className='bg-cover bg-no-repeat bg-center h-full w-full border-2 bg-base-100 px-6 py-10 transition-all ease-in-out duration-100 cursor-pointer '>
        <h1 className='font-bold text-4xl pb-2 '>MEN </h1>
        <h6 className='text-md'>Spring 2024</h6>
      </div>
      <div style={{ backgroundImage:`url(${image})` }} className='bg-cover bg-center h-full w-full border-2 bg-base-100 px-6 py-10 transition-all ease-in-out duration-100 cursor-pointer'>
        <h1 className='font-bold text-4xl pb-2 '>WOMEN </h1>
        <h6 className='text-md'>Spring 2024</h6>
      </div>
      <div style={{ backgroundImage:`url(${image2})` }} className='bg-cover bg-no-repeat bg-center h-full w-full border-2 bg-base-100 px-6 py-10 transition-all ease-in-out duration-100 cursor-pointer'>
        <h1 className='font-bold text-4xl pb-2 '>KID </h1>
        <h6 className='text-md'>Spring 2024</h6>
      </div>
    </div>
  )
}

export default CategoryCard;