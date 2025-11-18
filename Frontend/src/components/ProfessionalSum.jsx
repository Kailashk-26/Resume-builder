import { Sparkles } from 'lucide-react'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import api from '../configs/api'

const ProfessionalSum = ({data,onChange,setResumeData}) => {
    const {token}=useSelector(state=>state.auth)
    const [isGenerating,setIsGenerating]=useState(false)
    const aiEnhance=async()=>{
        try{
            setIsGenerating(true)
            const prompt=`enhance my professional summary "${data}"`
            const response=await api.post('/api/ai/enhance-pro-sum',{userContent:prompt},{headers:{Authorization:token}})
            console.log(response)
            setResumeData(prev=>({...prev,professional_summary:response.data.enhanceContent}))
        }catch(err){
            toast.error(err?.response?.data?.message||err.message)
        }
        finally{
            setIsGenerating(false)
        }
    }
  return (
    <div className='space-y-4'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900 '>Professional summary</h3>
                <p className='text-sm text-gray-500'>Add summary</p>
            </div>
            <button disabled={isGenerating} onClick={()=>toast.promise(aiEnhance,{loading:'AI Enhancing..'})} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                <Sparkles className='size-4'/>
            </button>
        </div>
        <div className='mt-6 '>
            <textarea rows={7} onChange={(e)=>onChange(e.target.value)} value={data||""} name='' className='w-full p-3 mt-2 border text-shadow-sm border-gray-300 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none' placeholder='Summary...'/>
        </div>
    </div>
  )
}

export default ProfessionalSum