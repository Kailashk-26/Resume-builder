import { FilePenLineIcon, PencilIcon, Plus, PlusIcon, TrashIcon, Upload } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { dummyResumeData } from '../assets/assets'

const Dashboard = () => {
  const [allResumes,setAllResumes]=useState([])
  const loadAllResumes=()=>{
    setAllResumes(dummyResumeData)
  }
  useEffect(()=>{
    loadAllResumes()
  },[])
  const colors = [
    "#9333ea",  // Purple
    "#2563eb",  // Blue
    "#16a34a",  // Green
    "#e11d48",  // Rose
    "#d97706"   // Amber
  ];
  return (
    <div>
      <div className='max-w-7xl mx-auto px-4 py-8'>
        <p className='font-medium text-2xl mb-6 bg-gradient-to-r from-indigo-400 to-indigo-500 text-transparent bg-clip-text hidden md:block'>Welcome John Doe</p>
        <div className='flex gap-4'>
          <button className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group-hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <Plus className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full'/>
            <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>Create Resume</p>
          </button>
          <button className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group-hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <Upload className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full'/>
            <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>Upload Resume</p>
          </button>
        </div>
        <hr className='border-slate-400 my-6 w-full sm:w-[305px]'/>
        <div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>
          {allResumes.map((resume,index)=>{
            const baseColor=colors[index % colors.length]
            return(
              <button className='relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer' style={{background:`linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,borderColor:baseColor+'40'}} key={index}>
                  <FilePenLineIcon className='size-7 group-hover:scale-2.5 transition-all' style={{color:baseColor}}/>
                  <p className='text-sm group-hover:scale-1.5 transition-all px-2 text-center' style={{color:baseColor}}>{resume.title}</p>
                  <p className='absolute bottom-1 text-[11px] text-slate-400 transition-all duration-300 px-2 text-center' style={{color:baseColor+'90'}}>Updated on {new Date(resume.updatedAt).toLocaleDateString()}</p>
                  <div className='absolute top-1 right-1 md:opacity-0 md:group-hover:opacity-100 flex items-center gap-1'>
                    <TrashIcon className='size-7 p-1.5 hover:bg-white/50 transition-colors text-slate-700 '/>
                    <PencilIcon className='size-7 p-1.5 hover:bg-white/50 transition-colors text-slate-700 '/>
                  </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
