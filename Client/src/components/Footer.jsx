import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center w-full py-4 text-xs bg-light text-gray-800/70">
        {/* Smaller logo */}
        <img src={assets.app_logo} alt="logo" className="h-20 md:h-12" />

        {/* Links closer & smaller */}
        <div className="flex items-center gap-3 mt-3">

                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.facebook_logo} alt="" />
                </a>


                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.gmail_logo} alt="" />
                </a>

                <a href="#" className="hover:-translate-y-0.5 transition-all duration-300">
                    <img src={assets.instagram_logo} alt="" />
                </a>
        </div>

        {/* Text closer to logo */}
        <p className="mt-2 text-center">
            Copyright © 2025 <a href="/">Konekt</a>. All rights reserved.
        </p>
    </footer>

  )
}

export default Footer
