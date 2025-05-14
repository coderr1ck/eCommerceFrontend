import React from 'react'
import { Link } from 'react-router-dom';
import img from '../../assets/banner1.png'
const HeroSection = () => {
    return (
      <section className="h-[600px] bg-gradient-to-b from-rose-200 via-pink-100 to-white w-full max-w-screen ">
        <div className="container mx-auto grid pl-4 md:px-10 pt-10 grid-rows-1 h-full justify-evenly grid-cols-4 lg:grid-cols-5 md:scale-[0.90]">
          {/* text */}
          <div className="col-span-2 flex flex-col justify-center w-full h-full lg:pl-24 lg:scale-[1.20] lg:col-span-3">
            <div className="font-semibold flex items-center uppercase text-gray-500">
              <div className="w-10 h-[2px] mr-3 bg-cyan-700 text-blue-500"></div>Hot Trend
            </div>
            <h1 className=" uppercase text-[55px] md:text-[80px] leading-[1.1] font-semibold mb-4 text-left text-pink-950">Fresh Fashion Finds<br />
            <span className="text-[40px] lg:text-[60px] font-light">new collection</span></h1>
            <Link to={'/category'} className='self-start uppercase font-semibold border-b-2 border-primary'>Discover More</Link>
          </div>

          <img className='col-span-2 object-cover w-full h-full lg:object-right' src={img} alt="x" />
        
        </div>
      </section>
    );
  };
  

export default HeroSection