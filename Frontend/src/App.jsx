import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/dashboard'
import Layout from './pages/Layout'
import Preview from './pages/Preview'
import Resbuilder from './pages/Resbuilder'
import Login from './pages/Login'
import DevLogin from './pages/DevLogin'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='app' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path='builder/:resumeId' element={<Resbuilder/>}/>
        </Route>
        <Route path='view/:resumeId' element={<Preview/>}/>
        <Route path='login' element={<Login/>}/>
        <Route path='devlogin' element={<DevLogin/>}/>
      </Routes>
    </>
  )
}

export default App
