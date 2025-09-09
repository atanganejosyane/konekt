import React from 'react'
import { assets } from '../assets/assets';
import Title from './Title';

function Testimonial() {
  return (
        <div className="min-h-screen flex flex-wrap items-center justify-center gap-6 pt-14 ">
            <div className="">
                <Title
                title="What Our Users Say"
                subTitle="Hear how creators and professionals rely on our platform to simplify their workflow and achieve consistent results."
                />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 ">
                <div className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5">
                    <div className="flex flex-col items-center px-5 py-4 relative">
                        <img className="h-24 w-24 absolute -top-14 rounded-full" src={assets.testi1} alt="userImage1" />
                        <div className="pt-8 text-center">
                            <h1 className="text-lg font-medium text-gray-800">Donald Jackman</h1>
                            <p className="text-gray-800/80">Content Creator</p>
                        </div>
                    </div>
                    <p className="text-gray-500 px-6 text-center"> This platform streamlined my entire process. What used to take multiple tools, I now manage in one place with ease — and the results are always consistent.</p>
                    <div className="flex justify-center pt-4">
                        <div className="flex gap-0.5">
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                        </div>
                    </div>
                </div>
            
                <div className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5">
                    <div className="flex flex-col items-center px-5 py-4 relative">
                        <img className="h-24 w-24 absolute -top-14 rounded-full" src={assets.testi2} alt="userImage2" />
                        <div className="pt-8 text-center">
                            <h1 className="text-lg font-medium text-gray-800">Richard Nelson</h1>
                            <p className="text-gray-800/80">Instagram Influencer</p>
                        </div>
                    </div>
                    <p className="text-gray-500 px-6 text-center"> I was surprised at how quickly I adapted. Within a day, I was handling tasks that normally took hours. It feels like it was built exactly for my workflow.</p>
                    <div className="flex justify-center pt-4">
                        <div className="flex gap-0.5">
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                        </div>
                    </div>
                </div>
            
                <div className="text-sm w-80 border border-gray-200 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5">
                    <div className="flex flex-col items-center px-5 py-4 relative">
                        <img className="h-24 w-24 absolute -top-14 rounded-full" src={assets.testi3} alt="userImage3" />
                        <div className="pt-8 text-center">
                            <h1 className="text-lg font-medium text-gray-800">James Washington</h1>
                            <p className="text-gray-800/80">Marketing Manager</p>
                        </div>
                    </div>
                    <p className="text-gray-500 px-6 text-center">Reliability is everything in my work. This solution has never let me down — fast, precise, and dependable every single time I need it.</p>
                    <div className="flex justify-center pt-4">
                        <div className="flex gap-0.5">
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            <img src={assets.star_icon} alt="star" className="w-6 h-6 text-[#E27D60]" />
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Testimonial
