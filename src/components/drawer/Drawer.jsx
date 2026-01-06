import React from 'react'
// import { useDrawer } from '../context/DrawerContex'
import Button from '../shared/Button';
import { IoHomeOutline } from "react-icons/io5";
import { Boxes, ClipboardList, PackagePlus, Grid2X2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaRegUser } from 'react-icons/fa';
import ReactDOM from 'react-dom'

const Drawer = ({isOpen,toggleDrawer}) => {
    
    // const {logout} = useContext(AuthContext);
  return (
    <>
    {/* // this is drawer backdrop component */}
    {isOpen && <div className="fixed inset-0 bg-black/20 " onClick={toggleDrawer}>
    </div>}
    {/* this is drawer that always remains in your screen and just transitions from left to right */}
    <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 flex flex-col w-full h-full justify-between">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button
              onClick={toggleDrawer}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          <div className='flex flex-col gap-4 pt-4 flex-1 text-md'>
            <Link to={"/"} className="flex items-center gap-2 py-2 text-gray-700 hover:bg-gray-100 px-2 rounded">
              <IoHomeOutline size={24}/> 
              <div>Home</div>
            </Link>
            <Link to={"/admin/dashboard"} className="flex items-center gap-2 py-2 text-gray-700 hover:bg-gray-100 px-2 rounded">
              <Grid2X2/>
              <div>Dashboard</div>
            </Link>
            <Link to={"/admin/products"} className="flex items-center gap-2 py-2 text-gray-700 hover:bg-gray-100 px-2 rounded">
              <Boxes/>
              <div>My Products</div>
            </Link>
            <Link to={"/admin/addproduct"} className="flex items-center gap-2 py-2 text-gray-700 hover:bg-gray-100 px-2 rounded">
              <PackagePlus/>
              <div>Add New Product</div>
            </Link>
            <Link to={"/admin/orders"} className="flex items-center gap-2 py-2 text-gray-700 hover:bg-gray-100 px-2 rounded">
              <ClipboardList />
              <div>Orders</div>
            </Link>           

          </div>
          <div>
          <Button isActive={true} text={"Logout"} style={"w-7/8 self-center bg-emerald-300 p-2 rounded-md"} onClick={()=>{}}/></div>
        </div>
    </div>
    </>)
}

export default Drawer