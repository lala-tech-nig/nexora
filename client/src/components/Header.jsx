// ...existing code...
import React from 'react';
import { Sparkles, X, TextAlignJustify } from 'lucide-react';

const MenuItems = [
    { name: 'Home', sectionId: 'hero' },
    { name: 'About', sectionId: 'about' },
    { name: 'Services', sectionId: 'services' },
    { name: 'Contact', sectionId: 'contact' },
    { name: 'Portfolio', sectionId: 'portfolio' },
    { name: 'Team', sectionId: 'team' },

];
function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    React.useEffect(() => {
        const handleScroll = () => {
           setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Smooth scroll that accounts for fixed header height
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            // calculate target accounting for header height so section isn't hidden behind it
            const header = document.querySelector('header');
            const headerHeight = header ? header.offsetHeight : 80;
            const top = element.getBoundingClientRect().top + window.scrollY - headerHeight - 8; // small gap
            window.scrollTo({ top, behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
    <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-xl border-b border-purple-100' : 'bg-transparent py-4'}`}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className='flex justify-between items-center py-4'>
                <div className='flex items-center space-x-2'>
                    <div className='relative'>
                        <Sparkles className={`w-8 h-8 transition-all duration-300 ${isScrolled ? 'text-purple-600' : 'text-pink-600'}`} />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-pink-500
                            to-purple-500 rounded-full animate-pulse">
                            </div>
                    </div>
                    <h1 className={`text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text transition-all duration-300 ${isScrolled ? 'text-purple-600' : 'text-white'}`}>
                        Nexora Digital Tech
                    </h1>
                </div>
           

                {/* {Desktop Navigation} */}
                <nav className='hidden md:flex space-x-8'>
                    
                    {MenuItems.map((item) => {
                        return (
                            <button onClick={() => scrollToSection(item.sectionId)}
                        key={item.name}
                        className={`capitalize font-medium  transition-all duration-300 hover:scale-105 relative group ${isScrolled ? 
                        'text-gray-700' : 'hover:text-purple-600 text-white hover:text-purple-300'}`}>
                               {item.name}
                                {/* Hover effect */}
                            <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full'>
                            </span>
                    
                    </button>
                        )
    })
                }
                        
                </nav>
                {/* Mobile Menu button */}
                <button 
                className= {'md:hidden p-2 rounded-lg transition-all duration-300 bg-white'} 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {/* take note of this menu display later */}
               {isMobileMenuOpen ? <X size={24} /> : <TextAlignJustify size={24} /> }
                </button>
            </div>

            {/* Mobile Nav conditional display */}
            {isMobileMenuOpen && (
            <div className= 'md:hidden bg-white/95 backdrop-blur-lg shadow-2xl rounded-2xl mt-2 py-6 border border-purple-100'>
            {MenuItems.map((item) => {
                        return (
                            <button 
                        key={item.name}
                        className='block w-full text-left px-6 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:text-purple capitalize font-medium transition-all duration-300' onClick={() => scrollToSection(item.sectionId)}>
                               {item.name}
                    </button>
                        );
    })}

            </div>
            )}
        </div>
    </header>
    )
}

export default Header;
// ...existing code...