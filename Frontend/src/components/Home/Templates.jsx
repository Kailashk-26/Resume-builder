import React, { useState } from 'react'

const Templates = () => {
  const [currentDesktopIndex, setCurrentDesktopIndex] = useState(0)
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const templates = [
    { id: 1, name: "Template 1" },
    { id: 2, name: "Template 2" },
    { id: 3, name: "Template 3" },
    { id: 4, name: "Template 4" },
    { id: 5, name: "Template 5" },
  ]

  const nextDesktopSlide = () => {
    setCurrentDesktopIndex((prev) => 
      prev + 3 >= templates.length ? 0 : prev + 3
    )
  }

  const prevDesktopSlide = () => {
    setCurrentDesktopIndex((prev) => 
      prev - 3 < 0 ? Math.max(0, templates.length - 3) : prev - 3
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % templates.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + templates.length) % templates.length)
  }

  return (
    <div className='bg-gradient-to-b from-black to-white'>
      <div className='flex flex-col items-end ml-2 md:ml-4 p-2 w-40 gap-1'>
        <h1 className='text-2xl md:text-3xl text-white'>Templates</h1>
        <div className='w-20 h-1 bg-indigo-600 rounded-xl'></div>
      </div>
      
      
      {/* Desktop View */}
      <div className="hidden md:block relative">
        <div className="grid grid-cols-3 gap-6 p-4 mx-4">
          {templates.slice(currentDesktopIndex, currentDesktopIndex + 3).map((template) => (
            <div 
              key={template.id}
              className="border-2 rounded-2xl bg-gray-200 h-64 flex items-center justify-center hover:shadow-lg transition-shadow"
            >
              {template.name}
            </div>
          ))}
        </div>

        <button 
          onClick={prevDesktopSlide}
          className="absolute top-1/2 -translate-y-1/2 left-0 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 z-10"
        >
          ←
        </button>
        <button 
          onClick={nextDesktopSlide}
          className="absolute top-1/2 -translate-y-1/2 right-0 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 z-10"
        >
          →
        </button>

        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: Math.ceil(templates.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentDesktopIndex(index * 3)}
              className={`h-6 w-6 rounded-full flex items-center justify-center ${
                Math.floor(currentDesktopIndex / 3) === index 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
          <div className="relative h-80 overflow-hidden">
            <div 
              className="flex mx-4 transition-transform duration-500 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {templates.map((template) => (
                <div 
                  key={template.id}
                  className="min-w-full h-full flex items-center justify-center"
                >
                  <div className="border-2 rounded-2xl bg-gray-200 w-3/4 h-64 flex items-center justify-center">
                    {template.name}
                  </div>
                </div>
              ))}
            </div>
          </div>  
          <div className="relative">
          <button 
            onClick={prevSlide}
            className="absolute -top-40 left-4 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 z-10"
          >
            ←
          </button>
          <button 
            onClick={nextSlide}
            className="absolute -top-40 right-4 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 z-10"
          >
            →
          </button>
          <div className="flex justify-center gap-2 mt-4">
            {templates.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-6 w-6 rounded-full flex items-center justify-center ${
                  currentSlide === index 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
     </div>
  )
}

export default Templates