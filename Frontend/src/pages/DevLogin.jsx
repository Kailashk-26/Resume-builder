import { Code2Icon } from 'lucide-react'
import React, { useState } from 'react'

const DevLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle login logic here
    // Didn't created any backend for this
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="flex flex-col justify-center w-full max-w-80 rounded-xl px-6 py-8 border border-slate-700 bg-slate-900 text-white text-sm">
        <h2 className="text-2xl font-semibold flex gap-2"><span className='text-indigo-400 '><Code2Icon/></span>Sign In</h2>
        <p className="text-slate-300 mt-1">Devloper SignIn</p>
        <form className="mt-8" onSubmit={handleSubmit}>
          <label htmlFor="email" className="block mb-1 font-medium text-slate-300">Email address</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="Email" 
            className="w-full p-2 mb-3 bg-slate-900 border border-slate-700 rounded-md focus:outline-none focus:ring-1 transition focus:ring-indigo-500 focus:border-indigo-500"
          />

          <label htmlFor="password" className="block mb-1 font-medium text-slate-300">Password</label>
          <input 
            type="password" 
            id="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            placeholder="Password" 
            className="w-full p-2 mb-2 bg-slate-900 border border-slate-700 rounded-md focus:outline-none focus:ring-1 transition focus:ring-indigo-500 focus:border-indigo-500"
          />
          <div className="text-right">
            <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot password?</a>
          </div>
          <button 
            type="submit" 
            className="w-full mt-10 px-4 py-2.5 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}

export default DevLogin