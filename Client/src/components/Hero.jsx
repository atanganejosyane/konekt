import React from 'react'
import { Link } from "react-router-dom"
import { assets } from '../assets/assets'
function Hero() {
  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${assets.background})` }}>
    
        <section className="relative bg-muted py-20 text-center">
            <h1 className="text-4xl md:text-5xl font-semibold mb-6">
                Welcome to Konekt
            </h1>

            <p className="text-lg md:text-xl max-w-2xl mx-auto border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 mb-8">
                Seamlessly connect with service providers, file complaints, and get resolutions. 
                Konekt empowers you.
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mb-12">
                <Link href="/companies">
                <button className="cursor-pointer px-8 py-3 bg-primary rounded-full 
                    hover:bg-primary-dull transition-all text-white  shadow">
                    Get Started
                </button>
                </Link>
                <Link href="/assistant">
                <button className="flex items-center gap-2 border border-slate-300 hover:bg-slate-200/30 rounded-full px-6 py-3">
                    Learn More
                </button>
                </Link>
            </div>

            {/* Benefits Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="p-4">
                <span className="text-3xl">⚡</span>
                <h3 className="font-semibold mt-2">Fast Resolutions</h3>
                <p className="text-muted-foreground text-sm">
                    Get your issues solved quickly with direct provider connections.
                </p>
                </div>
                <div className="p-4">
                <span className="text-3xl">✅</span>
                <h3 className="font-semibold mt-2">Trusted Support</h3>
                <p className="text-muted-foreground text-sm">
                    Verified service providers ensure reliable complaint handling.
                </p>
                </div>
                <div className="p-4">
                <span className="text-3xl">📊</span>
                <h3 className="font-semibold mt-2">Track Progress</h3>
                <p className="text-muted-foreground text-sm">
                    Monitor complaint history and resolution updates in one place.
                </p>
                </div>
            </div>

            {/* Decorative background shape */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-green-100 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
        </section>

    </div>

  )
}

export default Hero
