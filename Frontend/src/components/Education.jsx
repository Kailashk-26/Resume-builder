import { Book, Plus, Sparkles, Trash2 } from 'lucide-react';
import React from 'react'

const Education = ({data,onChange}) => {
    const addEdu=()=>{
        const newEdu={
            institution:'',
            degree:'',
            field:'',
            graduation_date:'',
            gpa:'',
        };
        onChange([...data,newEdu])
    }
    const removeEdu=(index)=>{
        const updatedEdu=data.filter((_,i)=>i!==index);
        onChange(updatedEdu)
    }
    const updateEdu=(index,field,value)=>{
        const updatedEdu=[...data];
        updatedEdu[index]={...updatedEdu[index],[field]:value}
        onChange(updatedEdu)
    }
  return (
    <div className='space-y-6'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900 '>Education</h3>
                <p className='text-sm text-gray-500'>Fill Education details</p>
            </div>
            <button onClick={addEdu} className='flex items-center gap-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue -200 transition-colors disabled:opacity-50'>
                <Plus className='size-4'/>
            </button>
        </div>
        {data.length===0 ? (
            <div className='text-center py-8 text-gray-500'>
                <Book className='w-12 h-12 mx-auto mb-3 text-gray-300 '/>
                <p>Add Education</p>
                <p className='text-sm'>Click '+' to get started</p>
            </div>
        ):(
            <div className='space-y-4'>
                {data.map((education,index)=>(
                    <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                        <div className='flex justify-between items-start'>
                            <h4>Education {index+1}</h4>
                            <button onClick={()=>removeEdu(index)} className='text-red-500 hover:text-red-700 transition-colors'><Trash2 className='size-5'/></button>
                        </div>
                        <div className='space-y-2'>
                            <input value={education.institution || ""} onChange={(e)=>updateEdu(index,'institution',e.target.value)} type='text' className='px-3 py-2 text-sm rounded-lg w-full' placeholder='Institution*' required/>
                        </div>
                        <div className='grid md:grid-cols-2 gap-3'>
                            <input value={education.degree || ""} onChange={(e)=>updateEdu(index,"degree",e.target.value)} type='text' placeholder='Course*' className='px-3 py-2 text-sm rounded-lg' required/>
                            <input value={education.field || ""} onChange={(e)=>updateEdu(index,"field",e.target.value)} type='text' placeholder='Field' className='px-3 py-2 text-sm rounded-lg'/>
                            <input value={education.graduation_date || ""} onChange={(e)=>updateEdu(index,"graduation_date",e.target.value)} type='month'  className='px-3 py-2 text-sm rounded-lg' required/>
                            <input value={education.gpa || ""} onChange={(e)=>updateEdu(index,"gpa",e.target.value)} type='text'  className='px-3 py-2 text-sm rounded-lg' placeholder='Grade' />
                        </div>
                    </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default Education