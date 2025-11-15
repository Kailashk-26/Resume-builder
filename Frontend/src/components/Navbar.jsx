import {Link, useNavigate} from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../app/features/authSlice'
import toast from 'react-hot-toast'

const Navbar = () => {
    const {user} = useSelector(state=>state.auth)
    const navigate=useNavigate()
    const dispatch=useDispatch()

    const logoutUser=async(e)=>{
      e.preventDefault()
      try{
        dispatch(logout());
        toast.success('Logout successful')
        navigate('/')
      }catch{
        toast.error('Logout failed')
      }
    }
  return (
    <div className='shadow bg-white'>
        <nav className='flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-indigo-700 transition-all'>
            <Link to='/' className='text-2xl text-gray-600'>Resume<span className='text-blue-700'>.</span></Link>
            <div className='flex items-center gap-4 text-sm'>
            <p>Hi, {user?.name}</p>
            <button onClick={logoutUser} className='bg-indigo-600 text-white hover:bg-indigo-400 active:scale-95 transition-all px-7 py-1.5 rounded-full'>Logout</button>
        </div>
        </nav>
    </div>
  )
}

export default Navbar