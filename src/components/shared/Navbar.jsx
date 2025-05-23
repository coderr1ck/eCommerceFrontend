import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegBell } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { LuCircleUserRound } from "react-icons/lu";
import { MdLogin } from "react-icons/md";
import Button from "./Button";
import { AuthContext } from "../../context/AuthContextProvider";

// import DaisyDropdown from "../ui/DaisyDropdown";

const NAV_CONFIG = {
  logo_txt:"Clothify",
  nav_tabs:[
    {
      tab_text:'HOME',
      nav_path:'/',
      tab_dropdown:''
    },
    {
      tab_text:'MEN',
      nav_path:'/search/men',
      tab_dropdown:''
    },
    {
      tab_text:'WOMEN',
      nav_path:'/search/women',
      tab_dropdown:''
    },
    {
      tab_text:'KIDS',
      nav_path:'/search/kids',
      tab_dropdown:''
    },
  ]
}

const Navbar = () => {
  // this we will be getting from auth context.
    const {isAuthenticated,loading} = useContext(AuthContext);
    console.log(useContext(AuthContext));
    const [searchTxt,setSearchTxt] = useState("");
    const navigate = useNavigate();

    return (
    <>
    <div className="flex shadow-md sticky top-0 z-40 w-full px-5 bg-emerald-300 cursor-pointer place-content-between items-center pr-6 py-8 h-10 md:px-10 md:w-full md:h-[4.5rem]">
      
      <div className="flex-none lg:hidden">
        <label htmlFor="my-drawer-3" aria-label="open sidebar" className="btn btn-square btn-ghost">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </label>
      </div>

      <h1 className="text-2xl font-semibold font-Poppins md:text-3xl md:font-bold">{NAV_CONFIG?.logo_txt}</h1>
      <div className="flex-none hidden lg:block">
        <ul className="hidden md:flex gap-10 text-md font-Poppins font-medium">
          {NAV_CONFIG?.nav_tabs?.map((tab,index)=>{
            return <button key={index} onClick={()=>navigate(tab?.nav_path)} className="px-2 font-semibold text-md hover:bg-white hover:rounded ">{tab?.tab_text}</button> 
          })}
          <li className="flex place-items-center bg-white ml-20 px-2 py-2 rounded-md ">
              <input name="q" onChange={(e)=>{setSearchTxt(e.target.value)}} onKeyDown={(e)=>{if(e.key === 'Enter' && searchTxt) navigate(`/search/${searchTxt}`)}} value={searchTxt} className=" h-6  border-white focus:border-white sm:text-sm w-64 focus:outline-none focus:ring-0"  type="text" placeholder="Search for products"/>
              <button disabled={!searchTxt} onClick={()=>navigate(`/search/${searchTxt}`)}  type="submit" className="hover:opacity-80 px-2 bg-emerald-300 rounded">
              <CiSearch size={16} className="m-1"/>
              </button>
          </li> 
        </ul>
      </div>


      <div className="flex gap-2 font-Poppins text-md md:text-xl items-center ">
        <Link to={'/login'}><Button isActive={!loading && !isAuthenticated}  style={"hidden md:flex hover:bg-white px-2 py-1 text-black rounded-md"}  icon={<MdLogin />} text={'Login'} ></Button></Link>
        <Link to={'/notifications'}><Button isActive={!loading && isAuthenticated} style={"hidden md:flex hover:bg-white p-2 text-black rounded-full"} icon={<FaRegBell />} text={''}></Button></Link>
        <Link to={'/cart'}><Button isActive={!loading && isAuthenticated}  style={"hidden md:flex hover:bg-white p-2 text-black rounded-full"}  icon={<MdOutlineShoppingCart size={22}/>} text={''}></Button></Link>
        <Link to={'/profile'}><Button isActive={!loading && isAuthenticated}  style={"hidden md:flex hover:bg-white p-2 text-black rounded-full"}  icon={<LuCircleUserRound size={22}/>} text={''}></Button></Link>
        {/* //logout logic on profile page */}
      </div>
    </div>
    </>
    );
}

export default Navbar;