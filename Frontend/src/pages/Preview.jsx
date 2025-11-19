import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader';
import ResPreview from '../components/ResPreview';
import { ArrowLeftIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../configs/api';

const Preview = () => {
  const {resumeId}=useParams()
  const [resumData,setResumeData]=useState(null);
  const [isLoading,setIsLoading]=useState(true);

  const loadResume=async()=>{
    try{
      const {data}=await api.get('/api/resumes/public/'+resumeId)
      setResumeData(data.resume)
    }catch(err){
      toast.error(err?.response?.data?.message||err.message)
    }
    finally{
      setIsLoading(false)
    }
  }
  useEffect(()=>{
    loadResume()
  },[resumeId])
  return resumData ? (
    <div className='bg-slate-100'>
      <div className='max-w-3xl mx-auto py-10'>
        <ResPreview data={resumData} template={resumData.template} accentColor={resumData.accent_color} classes='py-4 bg-white'/>
      </div>
    </div>
  ):(
    <div>
      {isLoading ? <Loader/> : (
        <div className='flex flex-col items-center justify-center h-screen'>
          <p className='text-center text-6xl font-medium text-slate-400'>Not Found 404</p>
          <a href='/' className='mt-6 bg-indigo-600 flex items-center transition-colors px-3 py-2 rounded-full'>
            <ArrowLeftIcon className='mr-2 size-4'/>
            Back to Home
          </a>
        </div>
      )}
    </div>
  )
}

export default Preview
