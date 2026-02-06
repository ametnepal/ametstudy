import { Link } from "react-router-dom";
import { logos } from "../assets/assets";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect, memo } from "react";

const NavBar = () => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [closeTimeout, setCloseTimeout] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleMouseEnter = (itemName) => {
        if (closeTimeout) {
            clearTimeout(closeTimeout);
            setCloseTimeout(null);
        }
        if (!isMobile) {
            setActiveDropdown(itemName);
        }
    };

    const handleMouseLeave = () => {
        if (!isMobile) {
            const timeout = setTimeout(() => {
                setActiveDropdown(null);
            }, 200);
            setCloseTimeout(timeout);
        }
    };

    const handleMobileDropdown = (itemName) => {
        setActiveDropdown(activeDropdown === itemName ? null : itemName);
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        setActiveDropdown(null);
    };

    const closeAllMenus = () => {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
    };

    const navItems = [
        { 
            name: 'Home', 
            link: '/', 
        },
        { 
            name: 'About Us', 
            link: '/about',
            items: [
                { name: 'Services', link: '/services' },
                { name: 'Operating Countries', link: '/operating-countries' },
            ] 
        },
        { 
            name: 'Study Abroad', 
            link: '/study-abroad',
            items: [
                { name: 'Australia', link: '/study-abroad/australia' },
                { name: 'New Zealand', link: '/study-abroad/new-zealand' },
                // { name: 'UK', link: '/study-abroad/australia' },
                // { name: 'Canada', link: '/study-abroad/australia' },
            ]
        },
        { 
            name: 'Visa/Migration', 
            link: '/visa-migration' 
        },
        { 
            name: 'Events', 
            link: '/events' 
        },
        { 
            name: 'Book A Meeting', 
            link: '/book-meeting' 
        },
        { 
            name: 'Contact Us', 
            link: '/contact' 
        }
    ]

    return (
        <nav className="fixed top-0 z-20 flex items-center justify-between min-w-full px-4 py-4 font-medium bg-white border shadow-md md:sticky sm:px-5 xl:px-20 lg:py-5">
            
            <Link rel="canonical" to="/"><img src={logos.amet_logo} alt="AMET Study" className="w-28 lg:w-35" /></Link>
            
            <div className="items-center hidden gap-10 lg:flex">
                <ul className="relative flex gap-8 xl:gap-10">
                    {
                        navItems.map((item, index) => (
                            <li 
                                key={index} 
                                className="relative"
                                onMouseEnter={() => item.items && handleMouseEnter(item.name)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <div className="flex items-center gap-1 duration-200 cursor-pointer hover:text-primary-color">
                                    <Link 
                                        rel="canonical"
                                        to={item.link}
                                        className="flex items-center gap-1 text-base whitespace-nowrap"
                                    >
                                        {item.name}
                                        {item.items && <ChevronDown 
                                            size={16} 
                                            color="#BD222A" 
                                            className={`transform transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`}
                                        />}
                                    </Link>
                                </div>

                                {item.items && activeDropdown === item.name && (
                                    <div 
                                        className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-sm min-w-[220px] z-50 border border-gray-100 animate-fadeIn"
                                        onMouseEnter={() => {
                                            if (closeTimeout) {
                                                clearTimeout(closeTimeout);
                                                setCloseTimeout(null);
                                            }
                                            setActiveDropdown(item.name);
                                        }}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <div className="py-2">
                                            {item.items.map((subItem, subIndex) => (
                                                <Link
                                                    rel="canonical"
                                                    key={subIndex}
                                                    to={subItem.link}
                                                    className="block px-4 py-3 text-gray-700 transition-colors duration-200 hover:bg-primary-color hover:text-white"
                                                    onClick={() => setActiveDropdown(null)}
                                                >
                                                    {subItem.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </li>
                        ))
                    }
                </ul>
                <button className="hidden px-4 py-2 text-base text-white transition-colors duration-200 rounded-sm bg-primary-color whitespace-nowrap hover:bg-red-700 lg:block">
                    <Link 
                        rel="canonical"
                        to="/apply"
                    >
                        Apply Now
                    </Link>
                </button>
            </div>

            <button 
                className="p-2 lg:hidden"
                onClick={toggleMobileMenu}
                aria-label="Toggle menu"
            >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            <div className={`
                fixed lg:hidden top-0 left-0 w-full h-full bg-white z-50 transition-transform duration-300 ease-in-out
                ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <div className="flex items-center justify-between p-4 border-b">
                    <Link rel="canonical" to="/"><img src={logos.amet_logo} alt="AMET Study" className="w-28" /></Link>
                    <button 
                        onClick={toggleMobileMenu}
                        className="p-2"
                        aria-label="Close menu"
                    >
                        <X size={28} />
                    </button>
                </div>

                <div className="p-4 overflow-y-auto h-[calc(100vh-80px)]">
                    <ul className="space-y-1">
                        {navItems.map((item, index) => (
                            <li key={index} className="border-b border-gray-100">
                                {item.items ? (
                                    <>
                                        <div 
                                            className="flex items-center justify-between px-2 py-4 cursor-pointer"
                                            onClick={() => handleMobileDropdown(item.name)}
                                        >
                                            <Link 
                                                rel="canonical"
                                                to={item.link}
                                                className="text-lg font-medium"
                                                onClick={closeAllMenus}
                                            >
                                                {item.name}
                                            </Link>
                                            <ChevronDown 
                                                size={20}
                                                color="#BD222A"
                                                className={`transform transition-transform duration-200 ${activeDropdown === item.name ? 'rotate-180' : ''}`}
                                            />
                                        </div>
                                        
                                        <div className={`
                                            overflow-hidden transition-all duration-300 ease-in-out
                                            ${activeDropdown === item.name ? 'max-h-96' : 'max-h-0'}
                                        `}>
                                            <div className="py-2 pl-6 space-y-2">
                                                {item.items.map((subItem, subIndex) => (
                                                    <Link
                                                        rel="canonical"
                                                        key={subIndex}
                                                        to={subItem.link}
                                                        className="block px-2 py-3 text-gray-600 transition-colors duration-200 hover:text-primary-color"
                                                        onClick={closeAllMenus}
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        rel="canonical"
                                        to={item.link}
                                        className="block px-2 py-4 text-lg font-medium transition-colors duration-200 hover:text-primary-color"
                                        onClick={closeAllMenus}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </li>
                        ))}
                        
                        <li>
                            <Link 
                                rel="canonical"
                                to="/apply" 
                                className="block w-full px-6 py-4 mt-10 text-lg font-medium text-center text-white transition-colors duration-200 rounded-sm bg-primary-color hover:bg-red-700"
                                onClick={closeAllMenus}
                            >
                                Apply Now
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default memo(NavBar);