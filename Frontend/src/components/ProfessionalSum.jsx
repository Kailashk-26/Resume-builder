import { Sparkles } from 'lucide-react'
import React from 'react'

const ProfessionalSum = ({data,onChange,setResumeData}) => {
  return (
    <div className='space-y-4'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900 '>Professional summary</h3>
                <p className='text-sm text-gray-500'>Add summary</p>
            </div>
            <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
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