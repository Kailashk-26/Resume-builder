import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Layout = () => {
  return (
    <div>
      <div className='min-h-screen bg-indigo-50'>
        <Navbar/>
        <Outlet/>
      </div>
    </div>
  )
}

export default Layout
