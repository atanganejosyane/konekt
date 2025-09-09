import React from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import Title from './Title';
function Workcard() {

    const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center">
      <section className="py-12 md:py-20 w-full">
        <div className="container mx-auto px-4 text-center ">
          <div className='mb-12'>
            <Title
                title="How it Works" 
                subTitle="Simple , Secure and Fast ."
            />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="p-6 rounded-lg bg-white border border-gray-200 shadow-lg group overflow-hidden hover:-translate-y-1 transition-all duration-500 cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">1. Select Company</h3>
              <p className="text-muted-foreground">
                Browse through a list of service providers and select the one you need help with.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-white border border-gray-200 shadow-lg group overflow-hidden hover:-translate-y-1 transition-all duration-500 cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">2. File Complaint</h3>
              <p className="text-muted-foreground">
                Choose from common issues or describe your problem in detail. You can also chat with an AI.
              </p>
            </div>

            <div className="p-6 rounded-lg bg-white border border-gray-200 shadow-lg group overflow-hidden hover:-translate-y-1 transition-all duration-500 cursor-pointer">
              <h3 className="text-xl font-semibold mb-2">3. Track Resolution</h3>
              <p className="text-muted-foreground">
                Keep track of your complaint's status and history all in one place.
              </p>
            </div>

          </div>

            <div className="flex justify-center mt-35">
                <button 
                    onClick={() => {
                    navigate('/Companies');
                    scrollTo(0,0);
                    }}
                    className="flex items-center justify-center gap-2 px-6 py-2 border borderColor hover:bg-gray-50 rounded-md cursor-pointer"
                >
                    Explore all companies 
                    <img src={assets.arrow_icon} alt="arrow" />
                </button>
            </div>

        </div>

        
      </section>
    </div>
  )
}

export default Workcard
