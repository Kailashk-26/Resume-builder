import { Check, Palette } from 'lucide-react';
import React, { useState } from 'react'

const ColorPicker = ({selectedColor,onChange}) => {
    const colors=[
        { name: 'Black', value: '#000000' },
        { name: 'Navy Blue', value: '#1E3A8A' },
        { name: 'Deep Blue', value: '#2563EB' },   
        { name: 'Gray', value: '#6B7280' },
        { name: 'Dark Gray', value: '#374151' },
        { name: 'Slate', value: '#334155' },       
        { name: 'Dark Green', value: '#065F46' },
        { name: 'Forest Green', value: '#166534' },
        { name: 'Teal', value: '#14B8A6' },
        { name: 'Turquoise', value: '#0D9488' },
        { name: 'Brown', value: '#92400E' },
        { name: 'Royal Purple', value: '#5B21B6' }
    ]
    const [isOpen,setIsOpen]=useState(false);
    
  return (
    <div className='relative'>
        <button onClick={()=>setIsOpen(!isOpen)} className='flex items-center gap-1 text-sm text-purple-600 bg-gradient-to-br from-purple-100 to-purple-100 ring-purple-300 hover:ring transition-all px-3 py-2 rounded-lg'>
            <Palette size={16}/><span className='max-sm:hidden'>Accent</span>
        </button>
        {isOpen && (
            <div className='grid grid-cols-4 gap-2 w-60 absolute top-full left-0 right-0 p-3 mt-2 z-10 bg-white rounded-md border border-gray-200 shadow-sm'>
                {colors.map((color)=>(
                    <div key={color.value} className='relative cursor-pointer group flex flex-col' onClick={()=>{onChange(color.value);setIsOpen(false)}}>
                        <div className='w-12 h-12 rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors' style={{backgroundColor:color.value}}></div>
                        {selectedColor===color.value && (
                            <div className='absolute top-0 left-0 right-0 bottom-4.5 flex items-center justify-center'>
                                <Check className='size-5 text-white'/>
                            </div>
                        )}
                        <p className='text-xs text-center mt-1 text-gray-600'>{color.name}</p>
                    </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default ColorPicker