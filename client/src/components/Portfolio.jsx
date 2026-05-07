import React from 'react'
import { ExternalLink, Eye, Heart, ArrowRight } from 'lucide-react'; // added Target

const filters = [
{ id: 'all', label: 'All' },
{ id: 'web', label: 'Web Development' },
{ id: 'mobile', label: 'Mobile Apps' },
{ id: 'branding', label: 'Branding' },
{ id: 'ecommerce', label: 'E-commerce' },

];

const projects = [
// Using Logic to populate projects
{
    id: 1,
    title: 'Jadelle Luxury Jewellery',
    category: 'ecommerce',
    description: 'A brief description of Project One.',
    imageUrl: 'https://img.freepik.com/premium-photo/website-luxury-jewellery-company_973275-14027.jpg?w=1060',
    tags: ['E-commerce', 'Wordpress', 'UI/UX'],
    type: 'E-commerce Website',
    stats: {
        views: "3.5k",
        likes: "350",
    },
},
{
    id: 2,
    title: 'Food Delivery App',
    category: 'mobile',
    description: 'A brief description of Project Two.',
    imageUrl: 'https://img.freepik.com/free-photo/side-view-hand-holding-burger_23-2149834253.jpg?t=st=1764939255~exp=1764942855~hmac=b610886fb0f46035517db927aa5446df29a76816b26040ffdc144626a97ec25d&w=360',
    tags: ['React Native', 'Google Maps', 'Paystack'],
    type: 'Mobile Application',
    stats: {
        views: "4.2k",
        likes: "420",
    },
},
{
    id: 3,
    title: 'Corporate Branding',
    category: 'branding',
    description: 'A brief description of Project Three.',
    imageUrl: 'https://via.placeholder.com/400x300',
    tags: ['Branding', 'Design', 'Marketing'],
    type: 'Branding Project',
    stats: {
        views: "2.8k",
        likes: "280",
    },
},
{
    id: 4,
    title: 'Portfolio Website',
    category: 'web',
    description: 'A brief description of Project Four.',
    imageUrl: 'https://via.placeholder.com/400x300',
    tags: ['React', 'JavaScript', 'CSS'],
    type: 'Web Development',
    stats: {
        views: "3.1k",
        likes: "310",
    },
},
{
    id: 5,
    title: 'E-commerce Platform',
    category: 'ecommerce',
    description: 'A brief description of Project Five.',
    imageUrl: 'https://via.placeholder.com/400x300',
    tags: ['E-commerce', 'Shopify', 'UI/UX'],
    type: 'E-commerce Website',
    stats: {
        views: "5.0k",
        likes: "500",
    },
},
{
    id: 6,
    title: 'Social Media App',
    category: 'mobile',
    description: 'A brief description of Project Six.',
    imageUrl: 'https://via.placeholder.com/400x300',
    tags: ['React Native', 'Firebase', 'UI/UX'],
    type: 'Mobile Application',
    stats: {
        views: "4.5k",
        likes: "450",
    },
},

];

function Portfolio() {
  return (
    <section id='portfolio' className='py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden'>
{/* Background Elements */}
    <div className='absolute top-1/4 left-0 w-72 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full filter blur-3xl opacity-30'></div>
    <div className='absolute bottom-1/4 right-0 w-72 bg-gradient-to-l from-blue-200 to-cyan-200 rounded-full filter blur-3xl opacity-30'></div>

    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='text-center mb-16'>
            <div className='inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6'>
                <span className='text-purple-600 font-semibold text-sm'>
                    Our Portfolio
                </span>
            </div>
            <h2 className='text-4xl md:text-5xl font-bold text-gray-900'>
                Featured
            </h2>
            <span className='block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600'>
                Our Projects
            </span>
            <p className='text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed'>
                Explore our latest work showcasing innovative solutions across various industries and digital platforms.
            </p>
        </div>
        {/* filter button */}
        <div className='flex flex-wrap justify-center gap-4 mb-12'>
            {/* using Logic */}
            {filters.map((filter) => (
                <button className='px-6 py-3 bg-white rounded-2xl border border-purple-200 text-purple-600 font-medium hover:bg-purple-50 hover:scale-105 transition-all duration-300'>
                    {filter.label}
                </button>
            ))}
        </div>

        {/* Project Grid */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {/* using logic */}

            {projects.map((project) => {
                return (
                    <div className='group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition0all duration-500 hover:-translate-y-2 border border-gray-100'>
            <div className='relative overflow-hidden'>
                <img
                src={project.imageUrl}
                alt={project.title}
                className='w-full h-64 object-cover group-hover:scale-110 transition-all duration-500'/>
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                <div className='absolute bottom-4 left-4 right-4 flex justify-between items-end'>
                    <div className='flex-space-x-2 flex gap-3'>
                        <div className='flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1'>
                        <Eye className='text-white' size={14}/>
                        <span className='text-white text-xs font-medium'>
                            {project.stats.views}
                        </span>
                        </div>

                        <div className='flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1'>
                        <Heart className='text-white' size={14}/>
                        <span className='text-white text-xs font-medium'>
                        {project.stats.likes}
                        </span>
                        </div>
                    </div>
                        <button className='w-10 h-10 bg-wjite rounded-full flex items-center justify-center hover:sclae-110 transition-all duration-300'>
                            <ExternalLink className='text-gray-700' size={18}/>
                        </button>
                </div>
                </div>
            </div>
            <div className='p-6'>
                <div className='text-sm text-purple-600'>
                    {project.category}
                </div>
                <h3 className='text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-all duration-300'>
                    {project.title}
                </h3>
                <p className='text-gray-600 mb-4 leading-relaxed'>
                    {project.description}
                </p>
                <div className='flex flex-wrap gap-2 mb-4'>
                    {/* Using Logic */}
                    {project.tags.map((tag, tagindex) => (
                        <span
                        className='px-3 py-1 bg-gradient-to-r from-purple-50 to-pink-50 text-purple-600 
                        text-xs font-medium rounded-full border border-purple-100'
                        key={tagindex}>
                            {tag}
                        </span>
                    ))} 
                </div>
                <button className='group/btn inline-flex items-center text-purple-600 font-semibold hover:text-pink-600 transition-all duration-300'>
                View Project{""}
                <ArrowRight className='ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300'/>
                </button>

            </div>
        </div>
                )
            })}
        </div>
         {/* Button CTA */}
                <div className='text-center mt-16'>
                    <div className='bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden'>
                        <div className='absolute inset-0 bg-black/10'></div>
                        <div className='relative z-10'>
                            <h3 className='text-2xl font-semibold mb-4'>Like What You See?</h3>
                            <p className='text-purple-100 text-sm mb-6 max-w-2xl mx-auto'>Let's work together to bring your vision to life. View our complete portfolio or start your project with us today.</p>
                            <div className='flex flex-col sm:flex-row gap-4 justify-center'>

                                <button className='bg-white text-purple-600 px-6 py-3 rounded-xl 
                                font-semibold hover:bg-gray-100 
                                transition-colors duration-300 whitespace-nowrap'>
                                Start your Project
                                </button>
                                <button className='border-2 border-white text-white px-6 py-3 rounded-xl 
                                font-semibold hover:bg-white hover:text-purple-600 
                                transition-colors duration-300 whitespace-nowrap'>
                                View All Portfolio
                                </button>
                            </div>
                        </div>
                        <div>
                            
                        </div>
                        

                    </div>
                </div>
    </div>
    </section>
  )
}

export default Portfolio;