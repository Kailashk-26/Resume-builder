import React, { useEffect, useState } from 'react'
import {Lock, Mail, User2Icon} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import api from '../configs/api'
import { useDispatch } from 'react-redux'
import { login } from '../app/features/authSlice'
import toast from 'react-hot-toast'

const Login = () => {
    const dispatch=useDispatch()
    const [searchParams, setSearchParams] = useSearchParams() 
    const urlState = searchParams.get('state')
    const [state, setState] = useState(urlState || "login")

    useEffect(() => {
      const s = searchParams.get('state') || 'login'
      setState(s)
    }, [searchParams])

    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    })

    const handleSubmit = async (e) => {
      e.preventDefault()
      try{
        const {data}= await api.post(`/api/users/${urlState}`, formData)
        dispatch(login(data));
        localStorage.setItem('token',data.token)
        toast.success(data.message)
      }catch(err){
        toast.error(err?.response?.data?.message||err.message)
      }

    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-300'>
        <form onSubmit={handleSubmit} className="w-[350px] text-center border border-gray-300/60 rounded-2xl px-8 bg-white">
          <h1 className="text-gray-900 text-3xl mt-10 font-medium">{state === "login" ? "Login" : "Sign up"}</h1>
          <p className="text-gray-500 text-sm mt-2">Please {state === "login" ? "login" : "sign up"} to continue</p>
          {state !== "login" && (
              <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
                  <User2Icon size={16} color='#818cf8'/>
                  <input type="text" name="name" placeholder="Name" className="border-none outline-none ring-0" value={formData.name} onChange={handleChange} required />
              </div>
          )}
          <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <Mail size={13} color='#818cf8'/>
              <input type="email" name="email" placeholder="Email id" className="border-none outline-none ring-0" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <Lock size={13} color='#818cf8'/>
              <input type="password" name="password" placeholder="Password" className="border-none outline-none ring-0" value={formData.password} onChange={handleChange} required />
          </div>
          <div className="mt-4 text-left text-indigo-500">
              <button className="text-sm" type="reset">Forget password?</button>
          </div>
          <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-indigo-600 hover:opacity-90 transition-opacity">
              {state === "login" ? "Login" : "Sign up"}
          </button>
          <p onClick={() => {
               const next = state === "login" ? "reg" : "login"
               setState(next)                
               setSearchParams({ state: next })
             }}
             className="text-gray-500 text-sm mt-3 mb-11">
            {state === "login" ? "Don't have an account?" : "Already have an account?"}
            <span className="text-indigo-500 hover:underline cursor-pointer">click here</span>
          </p>
      </form>
    </div>
      
  )
}

export default Login
