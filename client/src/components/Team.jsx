import { Linkedin, Mail, Twitter, Github, Award, CoffeeIcon } from 'lucide-react'
import React from 'react'

function Team() {
  return (
    <section id="team" className="py-20 bg-white relative overflow-hidden">
        {/* Background Element */}
        <div className='absolute top-0 left-1/4 w-96 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full filter blur-3xl opacity-50 -translate-y-48'></div>
        <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-blue-100 to-cyan-100 rounded-full fill-transparent blur-3xl opacity-50 translate-y-48'></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className='text-center mb-16'>
            <div className='inline-flex items-center px-4 py-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6'>
                    <span className='text-purple-600 font-semibold'>Meet Our Team</span>
                </div>
                    <h2 className='text-4xl font-bold text-gray-900 mb-6'>
               Meet The
                <span className='block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600'> Team
                </span>
                </h2>
                
                <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
                Our team of passionate professionals is dedicated to delivering innovative digital 
                solutions that drive success for our clients. With diverse expertise in web development, design, and digital strategy, we work collaboratively to turn your vision into reality.
                </p> 
            </div>
            {/* Team Members Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Team Member Card */}    
                <div className='group bg-gradient-to-br rounded-3xl p-5 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-white/50 relative overflow-hidden backdrop-blur-sm'>
                {/* Animated background Element */}
                    <div className='absolute top-10 right-10 w-32 h-32 bg-gradient-to-br rounded-full opacity-20 group-hover:scale-125 group-hover:rotate-45'>
                        <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-tr rounded-full opacity-10 group-hover:scale-150 transition-all duration-500'></div>
                    </div>
                    <div className='relative z-10'>
                        {/* Enhanced profile image */}
                        <div className='relative mb-8'>
                            <div className='w-28 h-28 mx-auto rounded-3xl overflow-hidden shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500'>
                                <img
                                    src='https://via.placeholder.com/112'
                                    alt='Team member'
                                    className='w-full h-full object-cover group-hover:scale-110 transition-all duration-500'/>

                            </div>
                            {/* Stats Indicator */}
                            <div className='absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-r rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300'>
                                <div className='w-4 h-4 bg-white rounded-full animate-pulse'></div>
                            </div>
                        </div>
                        {/* Enhanced Member Info */}
                        <div className='text-center mb-6'>
                            <h3 className='text-2xl font-bold text-gray-900 mb-2 group-hover:text-transparent transition-all duration-300'>
                                Member Name
                            </h3>
                            <div className='inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold rounded mb-4 shadow'>
                                Member Role
                            </div>
                            <p className='text-gray-700 text-sm leading-relaxed font-medium'>Member Bio</p>
                        </div>
                        {/* Enhanced Specialities */}
                        <div className='mb-6'>
                            <div className='flex flex-wrap gap-1 justify-center'>
                                <span className='px-3 py-1.5 bg-white backdrop-blur-sm text-gray-700 text-xs font-semibold rounded-full border border-white/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-default'>
                                    Speciality
                                </span>
                            </div>
                        </div>
                        {/* Enhanced Social media Links */}
                        <div className='flex justify-center space-x-4'>
                            <a href='' className='group w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-xl'>
                                <Linkedin size={16} className='text-white group-hover:scale-110 transition-all duration-300'/>
                            </a>
                            <a href='' className='group w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-xl'>
                                <Twitter size={16} className='text-white group-hover:scale-110 transition-all duration-300'/>
                            </a>
                            <a href='' className='group w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-xl'>
                                <Github size={16} className='text-white group-hover:scale-110 transition-all duration-300'/>
                            </a>
                            <a href='' className='group w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center hover:scale-125 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-xl'>
                                <Mail size={16} className='text-white group-hover:scale-110 transition-all duration-300'/>
                            </a>
                        </div>
                    </div>
                </div>
                
            </div>
            {/* TEam Stats */}
                <div className='mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden'>
                    <div className='absolute inset-0 bg-black/10'></div>
                    <div className='relative z-10'>
                        <div className='grid md:grid-cols-4 gap-8 text-center'>
                            <div>
                                <div className='flex items-center justify-center mb-2'>
                                    <Award className="w-6 h-6 mr-2"/>
                                    <span className='text-3xl font-bold'>45+</span>
                                    
                                </div>
                                <p className='text-purple-100'>Awards Won</p>
                            </div>
                            <div>
                                <div className='flex items-center justify-center mb-2'>
                                    <CoffeeIcon className="w-6 h-6 mr-2"/>
                                    <span className='text-3xl font-bold'>10+</span>
                                    
                                </div>
                                <p className='text-purple-100'>Coffee Won</p>
                            </div>
                            <div>
                                <div className='flex items-center justify-center mb-2'>
                                    
                                    <span className='text-3xl font-bold'>120+</span>
                                </div>
                                <p className='text-purple-100'>Projects Delivered</p>
                            </div>
                            <div>
                                <div className='flex items-center justify-center mb-2'>
                                    
                                    <span className='text-3xl font-bold'>99+</span>
                                </div>
                                <p className='text-purple-100'>Client Satisfaction</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Button CTA */}
                <div className='text-center mt-16'>
                    <div className='inline-flex justify-center items-center space-x-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white w-full'>
                        <div>
                            <h3 className='text-lg font-Semibold'>Ready to Elevate Your Digital Presence?</h3>
                            <p className='text-purple-100 text-sm'>Contact us today to get started on your digital transformation journey.</p>
                        </div>
                        <button className='ml-6 bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 shadow-lg whitespace-nowrap'>
                            Get in Touch
                        </button>

                    </div>
                </div>
        </div>
    </section>
  )
}

export default Team;