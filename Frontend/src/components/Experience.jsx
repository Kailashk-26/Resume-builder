import { Briefcase, Plus, Sparkles, Trash2 } from 'lucide-react'
import React from 'react'
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import api from '../configs/api';

const Experience = ({data,onChange}) => {
    const addExp=()=>{
        const newExp={
            company:'',
            position:'',
            start_date:'',
            end_date:'',
            description:'',
            is_current:false,
        };
        onChange([...data,newExp])
    }
    const removeExp=(index)=>{
        const updatedExp=data.filter((_,i)=>i!==index);
        onChange(updatedExp)
    }
    const updateExp=(index,field,value)=>{
        const updatedExp=[...data];
        updatedExp[index]={...updatedExp[index],[field]:value}
        onChange(updatedExp)
    }
    
    const {token}=useSelector(state=>state.auth)
    const [isGenerating,setIsGenerating]=useState(false)
    const aiEnhance=async(i)=>{
        setIsGenerating(true)
        const experience=data[i];
        const prompt=`enhance my job description "${experience.description}" for the  ${experience.position} position at this ${experience.company} company`
        try{
            const {data}=await api.post('/api/ai/enhance-job-desc',{userContent:prompt},{headers:{Authorization:token}})
            updateExp(i,"description",data.enhanceContent)
            
            // setResumeData(prev=>({...prev,professional_summary:response.data.enhanceContent}))
        }catch(err){
            toast.error(err?.response?.data?.message||err.message)
        }
        finally{
            setIsGenerating(false)
        }
    }
  return (
    <div className='space-y-6'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900 '>Experience</h3>
                <p className='text-sm text-gray-500'>Work Experience</p>
            </div>
            <button onClick={addExp} className='flex items-center gap-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue -200 transition-colors disabled:opacity-50'>
                <Plus className='size-4'/>
            </button>
        </div>
        {data.length===0 ? (
            <div className='text-center py-8 text-gray-500'>
                <Briefcase className='w-12 h-12 mx-auto mb-3 text-gray-300 '/>
                <p>No work experience</p>
                <p className='text-sm'>Click '+' to get started</p>
            </div>
        ):(
            <div className='space-y-4'>
                {data.map((experience,index)=>(
                    <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                        <div className='flex justify-between items-start'>
                            <h4>Experience {index+1}</h4>
                            <button onClick={()=>removeExp(index)} className='text-red-500 hover:text-red-700 transition-colors'><Trash2 className='size-5'/></button>
                        </div>
                        <div className='grid md:grid-cols-2 gap-3'>
                            <input value={experience.company || ""} onChange={(e)=>updateExp(index,"company",e.target.value)} type='text' placeholder='Company' className='px-3 py-2 text-sm rounded-lg'/>
                            <input value={experience.position || ""} onChange={(e)=>updateExp(index,"position",e.target.value)} type='text' placeholder='Title' className='px-3 py-2 text-sm rounded-lg'/>
                            <input value={experience.start_date || ""} onChange={(e)=>updateExp(index,"start_date",e.target.value)} type='month'  className='px-3 py-2 text-sm rounded-lg'/>
                            <input value={experience.end_date || ""} onChange={(e)=>updateExp(index,"end_date",e.target.value)} disabled={experience.is_current} type='month'  className='px-3 py-2 text-sm rounded-lg disabled:bg-gray-100'/>
                        </div>
                        <label className='flex items-center gap-2'>
                            <input onChange={(e)=>{updateExp(index,'is_current',e.target.checked)}} type='checkbox' checked={experience.is_current || false} className='h-4 w-4 rounded border-gray-300 accent-blue-600 focus:ring-blue-500'/>
                            <span className='text-sm text-gray-700 '>Currently working</span>
                        </label>
                        <div className='space-y-2'>
                            <div className='flex items-center justify-between'>
                                <label className='text-sm font-medium text-gray-700'>Job description</label>
                                <button disabled={isGenerating|| !experience.position || !experience.company} onClick={()=>aiEnhance(index)} className='px-2 py-2 bg-purple-200 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                                <Sparkles className='w-3 h-3'/>
                                </button>
                            </div>
                            <textarea rows={7} onChange={(e)=>updateExp(index,"description",e.target.value)} value={experience.description||""} name='' className='w-full px-3 py-2 rounded-lg resize-none' placeholder='Job Description...'/>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default Experience