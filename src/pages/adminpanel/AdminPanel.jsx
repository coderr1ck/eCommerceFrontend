import React from 'react'
import { useContext,useState } from 'react';
// import { AuthContext } from '../../context/AuthContextProvider';
import Drawer from '../../components/drawer/Drawer';
import { Menu } from 'lucide-react';

const AdminPanel = () => {
        // const {logout} = useContext(AuthContext);
        const[drawerOpen,setDrawerOpen] = useState(false);
        const toggleDrawer = () => setDrawerOpen(prev=>!prev);
  return (
    <div>
    <div className="flex shadow-md fixed top-0 z-40 w-full px-5 bg-emerald-300 cursor-pointer place-content-between items-center pr-6 py-8 h-10 md:px-10 md:w-full md:h-[4.5rem]">
        <div className='flex p-4 w-full'>
            <Menu onClick={toggleDrawer} className={`cursor-pointer ${ drawerOpen ? 'invisible' : 'visible'}`} size={28}/>
            <div className='md:text-xl font-semibold text-center flex-1'>Manage Products</div>
        </div>
        <Drawer isOpen={drawerOpen} toggleDrawer={toggleDrawer}/>
    </div>
    <div className='flex-1 min-h-screen p-10 bg-red-300'>content</div>
    </div>
  )
}

export default AdminPanel