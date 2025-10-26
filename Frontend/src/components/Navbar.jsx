import {Link, useNavigate} from 'react-router-dom'
import React from 'react'

const Navbar = () => {
    const user={name:'john doe'}
    const navigate=useNavigate()

    const logoutUser=()=>{
        //logout function
        navigate('/')
    }
  return (
    <div className='shadow bg-white'>
        <nav className='flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-indigo-700 transition-all'>
            <Link to='/' className='text-2xl text-gray-600'>Resume<span className='text-blue-700'>.</span></Link>
            <div className='flex items-center gap-4 text-sm'>
            <p>Hi, {user?.name}</p>
            <button onClick={logoutUser} className='bg-indigo-600 text-white hover:bg-indigo-400 active:scale-95 transition-all px-7 py-1.5 rounded-full'>Logout</button>
        </div>
        </nav>
    </div>
  )
}

export default Navbar