import React from 'react'
import { PlayCircle, ArrowRight } from 'lucide-react';


function Hero() {
  return ( 

    <section 
    id='hero' className='min-h-screen flex items-center relative overflow-hidden bg-[url(https://cdn.pixabay.com/photo/2019/09/19/22/59/virtual-reality-4490469_1280.jpg)] bg-no-repeat bg-cover'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 relative z-10 py-40'>
        <div className='lg:grid lg:grid-cols-2 lg:gap-35 items-center'>
          <div className='mb-15 lg:mb-0'>
            <div className='inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-30'>
            <span className='w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse'></span>
              <span className='text-white text-sm font-medium'>Welcome to the World of Technology</span>
            </div>
            <h1 className='text-5xl md:text-7xl font-black text-white mb-6 leading-tight'>
              Create{''}
              <span className='block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-500'>
                Amazing
              </span>
              Experience
            </h1>
            <p className='text-xl text-gray-200 mb-8 leading-relaxed max-w-lg'>
              We transform ideas into innovative digital solutions that captivate and inspire.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 mb-8'>
              <button className='group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center shadow-2xl hover:shadow-purple-500/25 hover:scale-105'>
                <ArrowRight/>
                Start Your Project
              </button>

              <button className="group border-white/30 text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center shadow-2xl hover:shadow-purple-500/25 hover:scale-105">
                <PlayCircle 
                size={20} 
                className='mr-2 group-hover:scale-110 transition-transform duration-300'/>
                Watch Our Story
              </button>
            </div>

            {/* Stats */}
            <div className='grid grid-cols-3 gap-6'>
              <div className='text-center'>
                <div className='text-3xl font-bold text-white mb-1'>200+</div>
                <div className='text-gray-300 text-sm'>Projects</div>
              </div>
              <div className='text-center'>
               <div className='text-3xl font-bold text-white mb-1'>98%</div>
                <div className='text-gray-300 text-sm'>Satifaction</div> 
              </div>
              <div className='text-center'>
               <div className='text-3xl font-bold text-white mb-1'>24/7</div>
                <div className='text-gray-300 text-sm'>Support</div> 
              </div>
            </div>
           
          </div>
           {/* Right side */}
            <div className='relative'>
              <div className='relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl'>
                <div className='absolute -top-4 -right-4 w-4 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce'></div>

                <div className='space-y-6 max-w-3xl'>
                  <div className='flex items-center space-x-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm'>
                    <div className='w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center'>
                      <span className='text-white font-bold'>UI</span>

                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>
                        <p className='text-gray-300 text-sm'>Stunning UI/UX Design</p>
                      </h3>
                    </div>
                    <div className='ml-auto'>
                      <div className='w-3 h-3 bg-green-400 rounded-full animated-pulse'></div>
                    </div>

                  </div>
                  <div className='flex items-center space-x-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm'>
                    <div className='w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center'>
                      <span className='text-white font-bold'>App</span>

                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>
                        <p className='text-gray-300 text-sm'>Mobile Apps Development</p>
                      </h3>
                    </div>
                    <div className='ml-auto'>
                      <div className='w-3 h-3 bg-green-400 rounded-full animated-pulse'></div>
                    </div>

                  </div>
                  <div className='flex items-center space-x-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm'>
                    <div className='w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center backdrop-blur-sm'>
                      <span className='text-white font-bold'>DEV</span>

                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>
                        <p className='text-gray-300 text-sm'>Stunning Web Development</p>
                      </h3>
                    </div>
                    <div className='ml-auto'>
                      <div className='w-3 h-3 bg-green-400 rounded-full animated-pulse'></div>
                    </div>

                  </div>

                  <div className='flex items-center space-x-4 p-4 bg-white/10 rounded-2xl backdrop-blur-sm'>
                    <div className='w-12 h-12 bg-gradient-to-r from-red-500 to-purple-500 rounded-2xl flex items-center justify-center backdrop-blur-sm'>
                      <span className='text-white font-bold'>SKILLS</span>

                    </div>
                    <div>
                      <h3 className='font-semibold text-white'>Tech Skills Training
                      </h3>
                      <p className='text-gray-300 text-sm'>AI & Robotics, Software Development, Web Design & Digital Marketing Courses</p>
                    </div>
                    <div className='ml-auto'>
                      <div className='w-3 h-3 bg-green-400 rounded-full animated-pulse'></div>
                    </div>

                  </div>


                </div>
              </div>

              

            </div>
            

            
        </div>
      </div>

    </section>
  );
}

export default Hero;