import { FilePenLineIcon, PencilIcon, Plus, PlusIcon, TrashIcon, Upload, UploadIcon, XIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { dummyResumeData } from '../assets/assets'
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [allResumes,setAllResumes]=useState([]);
  const [showCreateResume,setShowCreateResume]=useState(false);
  const [showUploadResume,setShowUploadResume]=useState(false);
  const [title,setTitle]=useState('');
  const [resume,setResume]=useState(null);
  const [editResumeId,setEditResumeId]=useState(null);
  const navigate=useNavigate()

  const loadAllResumes=()=>{
    setAllResumes(dummyResumeData)
  }
  const createResume=async(e)=>{
    e.preventDefault()
    setShowCreateResume(false)
    navigate(`/app/builder/res123`)
  }
  const uploadResume=async(e)=>{
    e.preventDefault()
    setShowUploadResume(false)
    navigate(`/app/builder/res123`)
  }
  const editTitle=async(e)=>{
    e.preventDefault()
  }
  const deleteTitle=async(resumeId)=>{
    const confirm=window.confirm('are you sure you want to delete it')
    if (confirm) {
      setAllResumes(prev=>prev.filter(resume=>resume._id!==resumeId))
    }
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
          <button onClick={()=>setShowCreateResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group-hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <Plus className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full'/>
            <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>Create Resume</p>
          </button>
          <button onClick={()=>setShowUploadResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group-hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
            <Upload className='size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full'/>
            <p className='text-sm group-hover:text-indigo-600 transition-all duration-300'>Upload Resume</p>
          </button>
        </div>
        <hr className='border-slate-400 my-6 w-full sm:w-[305px]'/>
        <div className='grid grid-cols-2 sm:flex flex-wrap gap-4'>
          {allResumes.map((resume,index)=>{
            const baseColor=colors[index % colors.length]
            return(
              <button onClick={()=>navigate(`/app/builder/${resume._id}`)} className='relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer' style={{background:`linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,borderColor:baseColor+'40'}} key={index}>
                  <FilePenLineIcon className='size-7 group-hover:scale-2.5 transition-all' style={{color:baseColor}}/>
                  <p className='text-sm group-hover:scale-1.5 transition-all px-2 text-center' style={{color:baseColor}}>{resume.title}</p>
                  <p className='absolute bottom-1 text-[11px] text-slate-400 transition-all duration-300 px-2 text-center' style={{color:baseColor+'90'}}>Updated on {new Date(resume.updatedAt).toLocaleDateString()}</p>
                  <div onClick={(e)=>e.stopPropagation()} className='absolute top-1 right-1 md:opacity-0 md:group-hover:opacity-100 flex items-center gap-1'>
                    <TrashIcon onClick={()=>deleteTitle(resume._id)} className='size-7 p-1.5 hover:bg-white/50 transition-colors text-slate-700 '/>
                    <PencilIcon onClick={()=>{setEditResumeId(resume._id);setTitle(resume.title)}} className='size-7 p-1.5 hover:bg-white/50 transition-colors text-slate-700 '/>
                  </div>
              </button>
            )
          })}
        </div>
        {showCreateResume && (
          <form onSubmit={createResume} onClick={()=>setShowCreateResume(false)} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-5 flex items-center justify-center'>
            <div onClick={e=>e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Create a Resume</h2>
              <input onChange={(e)=>setTitle(e.target.value)} value={title} type='text' placeholder='Resume title' className='w-full px-4 py-2 mb-2 border-indigo-600 focus:ring-indigo-600 transition-colors' required/>
              <button className='w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors'>Create Resume</button>
              <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setShowCreateResume(false); setTitle('')}}/>
            </div>
          </form>
        )}
        {showUploadResume && (
          <form onSubmit={uploadResume} onClick={()=>setShowUploadResume(false)} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-5 flex items-center justify-center'>
            <div onClick={e=>e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Upload Resume</h2>
              <input onChange={(e)=>setTitle(e.target.value)} value={title} type='text' placeholder='Resume title' className='w-full px-4 py-2 mb-2 border-indigo-600 focus:ring-indigo-600 transition-colors' required/>
              <div>
                <label htmlFor='resume-input' className='block text-sm text-slate-700'>
                  Select Resume file
                  <div className='flex flex-col items-center justify-center gap-2 border text-slate-400 border-slate-400 border-dashed rounded-md p-4 py-10 my-4 hover:border-indigo-500 hover:text-indigo-700 cursor-pointer transition-colors'>
                    {resume ? (
                      <p className='text-green-700'>{resume.name}</p>
                    ):(
                      <>
                        <UploadIcon className='size-14 stroke-1'/>
                        <p>Upload Resume</p>
                      </>
                    )}
                  </div>
                </label>
                <input type='file' id='resume-input' accept='.pdf' hidden required onChange={(e)=>setResume(e.target.files[0])}/>
              </div>
              <button className='w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors'>Upload Resume</button>
              <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setShowUploadResume(false); setTitle('')}}/>
            </div>
          </form>
        )}
        {editResumeId && (
          <form onSubmit={editTitle} onClick={()=>setEditResumeId('')} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-5 flex items-center justify-center'>
            <div onClick={e=>e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
              <h2 className='text-xl font-bold mb-4'>Edit Resume Title</h2>
              <input onChange={(e)=>setTitle(e.target.value)} value={title} type='text' placeholder='Resume title' className='w-full px-4 py-2 mb-2 border-indigo-600 focus:ring-indigo-600 transition-colors' required/>
              <button className='w-full py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors'>Update</button>
              <XIcon className='absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors' onClick={()=>{setEditResumeId(''); setTitle('')}}/>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Dashboard
