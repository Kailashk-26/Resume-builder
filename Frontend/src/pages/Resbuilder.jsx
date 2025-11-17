import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Briefcase, ChevronLeft, ChevronRight, DownloadIcon, EyeIcon, EyeOff, FileText, FolderIcon, GraduationCap, Link2Icon, Sparkles, StepBack, User } from 'lucide-react'
import PersonalInfo from '../components/PersonalInfo'
import ResPreview from '../components/ResPreview'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import ProfessionalSum from '../components/ProfessionalSum'
import Experience from '../components/Experience'
import Education from '../components/Education'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import api from '../configs/api'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

const Resbuilder = () => {
  const {token}=useSelector(state=>state.auth)
  const {resumeId}=useParams()
  const [resumeData,setResumeData]=useState({
    _id:'',
    title:'',
    personal_info:{},
    professional_summary:'',
    experience:[],
    education:[],
    project:[],
    skills:[],
    template:'classic',
    accent_color:'#3B82F6',
    public:false
  })
  const loadExistingResume=async()=>{
    try{
      const {data}=await api.get(`/api/resumes/get/${resumeId}`,{headers:{Authorization:token}})
      setResumeData(data.resume)
      document.title=data.resume.title
      toast.success(data.message)
    }catch(err){
      toast.error(err?.response?.data?.message||err.message)
    }
  }
  const [activeSectionIndex,setActiveSectionsIndex]=useState(0)
  const [removeBackground,setRemoveBackground]=useState(false)
  const sections=[
    {id:'personal',name:'Personal info',icon: User},
    {id:'summary',name:'Summary',icon: FileText},
    {id:'experience',name:'Experience',icon: Briefcase},
    {id:'education',name:'Education',icon: GraduationCap},
    {id:'project',name:'Projects',icon: FolderIcon},
    {id:'skills',name:'Skills',icon: Sparkles},
  ]
  const activeSection=sections[activeSectionIndex]
  useEffect(()=>{
    loadExistingResume()
  },[resumeId])

  const handleShare=()=>{
    const frontendUrl=window.location.href.split('/app')[0]
    const resumeUrl=frontendUrl+'/view/'+resumeId
    if(navigator.share){
      navigator.share({
        url:resumeUrl,text:'My Resume',
      })
    }
    else{
      alert('Share not supported in this browser. Copy this link: '+resumeUrl)
    }
  }
  const changeResumeVisibility=async()=>{
    try{
      const formData=new FormData()
      formData.append("resumeId",resumeId)
      formData.append("resumeData",JSON.stringify({public:!resumeData.public}))

      const {data}=await api.put('/api/resumes/update',formData,{headers:{Authorization:token}})
      setResumeData({...resumeData,public:!resumeData.public})
      toast.success(data.message)
    }catch(err){
            toast.error(err?.response?.data?.message||err.message)
    }
  }

  const saveResume=async()=>{
    try{
      let updatedResumeData=structuredClone(resumeData);
      if(typeof resumeData.personal_info.image==='object'){
        delete updatedResumeData.personal_info.image
      }

      const formData=new FormData();
      formData.append('resumeId',resumeId);
      formData.append('resumeData',JSON.stringify(updatedResumeData))
      removeBackground && formData.append("removeBackground","yes");
      typeof resumeData.personal_info.image==='object' && formData.append('image',resumeData.personal_info.image)

      const {data}=await api.put('/api/resumes/update',formData,{headers:{Authorization:token}})
      setResumeData(data.resume)
      toast.success(data.message)
    }catch(err){
      toast.error(err?.response?.data?.message||err.message)
    }
  }

  const downloadResume=()=>{
    window.print()
  }
  return (
    <div>
      <div className='max-w-7xl mx-auto px-4 py-6'>
        <Link to={'/app'} className='inline-flex gap-2 items-center text-slate-600 hover:texslate700 transition-all'><StepBack className='size-4'/>Dashboard</Link>
      </div>
      <div className='max-w-7xl mx-auto px-4 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
         {/* Form */}
         <div className='relative lg:col-span-5 roundelg overflow-hidden'>
          <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1 mb-3'>
            {/* Progress bar */}
            <hr className='absolute top-0 left-0 right-0 border-2 border-gray-200'/>
            <hr className='absolute top-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-indigo-600 border-none transition-all duration-200' style={{width:`${activeSectionIndex/(sections.length-1)*100}%`}}/>
            <div className='flex justify-between items-center mb-6 border-b border-gray-300 py-1'>
              <div className='flex items-center gap-2'>
                <TemplateSelector selectedTemplate={resumeData.template} onChange={(template)=>setResumeData(prev=>({...prev,template}))}/>
                <ColorPicker selectedColor={resumeData.accent_color} onChange={(color)=>setResumeData(prev=>({...prev, accent_color:color}))}/>
              </div>
              <div className='flex items-center'>
                {activeSectionIndex!==0 && (
                  <button onClick={()=>setActiveSectionsIndex((prev)=>Math.max(prev-1,0))} className='flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all
                  ' disabled={activeSectionIndex===0}>
                    <ChevronLeft className='size-4'/> Previous
                  </button>
                )}
                <button onClick={()=>setActiveSectionsIndex((prev)=>Math.min(prev+1,sections.length-1))} className={`flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all ${activeSectionIndex==sections.length-1 && 'opacity-50'}`}
                   disabled={activeSectionIndex===sections.length-1}>
                    Next <ChevronRight className='size-4'/> 
                  </button>
              </div>
            </div>

            <div className='space-y-6'>
                {activeSection.id==='personal' && (
                  <PersonalInfo data={resumeData.personal_info} onChange={(data)=>setResumeData((prev)=>({...prev,personal_info:data}))} removeBackground={removeBackground} setRemoveBackground={setRemoveBackground}/>
                )}
                {activeSection.id==='summary' && (
                  <ProfessionalSum data={resumeData.professional_summary} onChange={(data)=>setResumeData(prev=>({...prev,professional_summary:data}))} setResumeData={setResumeData}/>
                )}
                {activeSection.id==='experience' &&(
                  <Experience data={resumeData.experience} onChange={(data)=>setResumeData((prev=>({...prev,experience:data})))}/>
                )}
                {activeSection.id==='education'&&(
                  <Education data={resumeData.education} onChange={(data)=>setResumeData((prev=>({...prev,education:data})))}/>
                )}
                {activeSection.id==='project' &&(
                  <Projects data={resumeData.project} onChange={(data)=>setResumeData((prev=>({...prev,project:data})))}/>
                )}
                {activeSection.id==='skills' &&(
                  <Skills data={resumeData.skills} onChange={(data)=>setResumeData((prev=>({...prev,skills:data})))}/>
                )}
            </div>
            <button onClick={()=>{toast.promise(saveResume,{loading:'Saving'})}} className='bg-gradient-to-br px-3 py-1 text-sm from-blue-100 to-blue-300 ring hover:ring-indigo-400 text-blue-600 rounded hover:bg-blue-200 transition-colors mt-6'>
              Save Changes
            </button>
          </div>
         </div>
         {/* Resume Preview*/}
         <div className='lg:col-span-7 max-lg:mt-6'>
            <div className='relative w-full'>
              <div className='absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2 '>
                {resumeData.public && (
                  <button onClick={()=>handleShare()} className='px-3 py-3 bg-indigo-400 rounded text-xs'><Link2Icon className='size-4'/></button>
                )}
                <button onClick={()=>changeResumeVisibility()} className='px-3 py-3 bg-indigo-400 rounded text-xs flex items-center gap-1'>
                  {resumeData.public?<EyeIcon className='size-4'/>:<EyeOff className='size-4'/>}
                  {resumeData.public? 'Public':'Private'}
                </button>
                <button onClick={()=>downloadResume()} className='px-3 py-3 text-xs bg-gradient-to-br from-indigo-100 to-indigo-300 text-indigo-600 rounded-lg ring-indigo-400 hover:ring transition-colors'>
                  <DownloadIcon className='size-4'/>
                </button>
              </div>
            </div>
            <ResPreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color}/>
         </div>
        </div>
      </div>
    </div>
  )
}

export default Resbuilder
