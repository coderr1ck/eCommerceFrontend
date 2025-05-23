import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Outlet } from 'react-router-dom'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import { ToastContainer } from 'react-toastify'

export function Clothify(){
   return (
    <>
     <Navbar/>
     <Outlet/>
     <Footer/>
    </>
  )
}

function App() {
  return (
     <Outlet/>
  )
}

export default App
