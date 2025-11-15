import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate= useNavigate()
    const {user}=useSelector(state=>state.auth)
    
  return (
        <section className="flex flex-col items-center h-screen bg-black text-white text-sm">
        
        <div className="flex items-center mt-32 gap-2 border border-slate-600 text-gray-50 rounded-full px-4 py-2">
            <div className="size-2.5 bg-indigo-500 rounded-full"></div>
            <span>AI Implemented</span>
        </div>
        <h1 className="text-center text-3xl leading-[68px] md:text-6xl md:leading-[70px] mt-4 font-semibold max-w-4xl">
            Resume Modifier and Builder
        </h1>
        <p className="text-center text-l md:text-base max-w-lg mt-2">
            Use this to edit and build resume as per the job description using AI
        </p>
        <div className="flex items-center gap-4 mt-8">
            <button onClick={user?()=>navigate('/app'):()=>navigate('/app/?state=login')} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95 rounded-lg px-7 h-11">
                Edit Resume
            </button>
            <button onClick={()=>navigate('/devlogin')} className="border border-slate-400 active:scale-95 hover:bg-white/10 transition rounded-lg px-8 h-11">
                Dev Login
            </button>
        </div>
        </section>

  )
}

export default Hero
