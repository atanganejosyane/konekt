import React from 'react'

function Login({setShowLogin}) {
  return (
    <div onClick={()=> setShowLogin(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 w-screen h-screen">
        <form action=""></form>
      
    </div>
  )
}

export default Login
