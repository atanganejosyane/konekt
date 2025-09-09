import React, { useState } from 'react'
import Navbar from './components/navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import  Companies  from './pages/Companies'
import Complaints from './pages/Complaints'
import Assistant from './pages/Assistant'
import Footer from './components/Footer'
import Login from './components/Login'

function App() {

  const [showLogin, setShowLogin] = useState(false)
  const isAssistantrPath = useLocation().pathname.startsWith('/assistant')

  return (
    <>
        {showLogin && <Login setShowLogin={setShowLogin}/>}
      
        {!isAssistantrPath && <Navbar setShowLogin={setShowLogin}/>}

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/Companies' element={<Companies/>} />
          <Route path='/Complaints' element={<Complaints />} /> 
          <Route path='/Complaints/:id' element={<Complaints/>} />
          <Route path='/Assistant' element={<Assistant/>} />
        </Routes>

        {!isAssistantrPath && <Footer/>}
    </>
  )
}

export default App
