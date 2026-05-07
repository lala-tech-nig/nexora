// ...existing code...
import React from 'react'
import { Award, Shield, TrendingUp, User, Users, Zap, Target } from 'lucide-react'; // added Target

const stats = [
  { label: 'Years of Experience', number: '10+', icon: TrendingUp },
  { label: 'Projects Completed', number: '200+', icon: Award },
  { label: 'Happy Clients', number: '150+', icon: Users },
  { label: 'Awards Won', number: '15', icon: Shield },
];
// ...existing code...
const values = [
    {
        icon: Target,
        title: "Strategic Vision",
        description: 'To deliver innovative digital solutions that empower businesses to thrive in the digital age.',
        color: "from-purple-600 to-pink-600",
    },
    {
        icon: Users,
        title: "Collaborative Spirit",
        description: 'You success is our success. We work closely with our clients to ensure their vision is realized.',
        color: "from-blue-600 to-cyan-600",
    },
    {
        icon: Zap,
        title: "Innovation Focus",
        description: 'We embrace the latest technologies and trends to provide cutting-edge solutions that keep our clients ahead of the curve.',
        color: "from-green-600 to-teal-600",
    },
    {
        icon: Award,
        title: "Quality Excellence",
        description: 'Every project is executed with meticulous attention to detail, ensuring top-notch quality and performance.',
        color: "from-green-600 to-teal-600",
    },
    // ...
]
// ...existing code...

function About() {
  return (
    <section id="about">
       <div className='py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden' >
            <div className='absolute inset-0 opacity-5 '>
                <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 transform rotate-12 scale-150'></div>
            </div>

        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
            <div className='text-center mb-16'>
                <div className='inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6'>
                    <span>About Nexora Technology</span>
                </div>
                <h2 className='text-4xl font-extrabold text-gray-900 mb-6'>
                    Empowering Your Digital Future
                <span className='block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600'>
                    With Innovative Tech Solutions
                    </span>
                </h2>
                <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
                    At Nexora Digital Tech, we specialize in crafting cutting-edge digital solutions that drive success and innovation. Our team of experts is dedicated to transforming your ideas into reality through bespoke web and mobile applications, stunning UI/UX designs, and robust e-commerce platforms.
                </p>
            </div>

            {/* Stats cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
              {stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden'>
                    <div className='absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full translate-y-10 translate-x-10 group-hover:scale-150 duration-500'></div>
                    <div className={'w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 z-10'}>
                      <Icon className='text-white' size={32}/>
                    </div>
                    <h3 className='text-xl font-bold text-gray-900 mb-4 relative z-10'>{s.number}</h3>
                    <p className='text-gray-600 leading-relaxed relative z-10'>{s.label}</p>
                  </div>
                )
              })}
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className='group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 relative overflow-hidden'>
                    <div className='absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full translate-y-10 translate-x-10 group-hover:scale-150 duration-500'></div>
                    <div className={'w-16 h-16 bg-gradient-to-r ${value.color} from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 z-10'}>
                      <Icon className='text-white' size={32}/>
                    </div>
                    <h3 className='text-xl font-bold text-gray-900 mb-4 relative z-10'>{v.title}</h3>
                    <p className='text-gray-600 leading-relaxed relative z-10'>{v.description}</p>
                  </div>
                )
              })}
            </div>

            {/* call to action */}
            <div className='text-center mt-16'>
                <div className='bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden'>
                    <div className='absolute inset-0 bg-black/10'></div>
                    <div className='relative z-10'>
                        <h3 className='text-2xl md:text-3xl font-bold mb-4'>
                            Ready to Transform Your Digital Presence?
                        </h3>

                        <p className='text-purple-100 mb-6 max-w-2xl mx-auto'>
                            Let's build something amazing together.
                        </p>
                        <button className='bg-white text-purple-600 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl'>Let's Talk</button>
                    </div>
                </div>
            </div>
        </div>
       </div>
    </section>
  )
}

export default About
// ...existing code...