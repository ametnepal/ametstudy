import { Link } from "react-router-dom";
import { logos } from "../assets/assets";
import { Mail, Phone, MapPin } from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebookF, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { memo } from "react";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Study Abroad', path: '/study-abroad' },
        { name: 'Services', path: '/services' },
        { name: 'Operating Countries', path: '/operating-countries' },
        { name: 'Visa/Migration', path: '/visa-migration' },
        { name: 'Events', path: '/events' },
        { name: 'Contact Us', path: '/contact' }
    ];

    const studyDestinations = [
        { name: 'Australia', path: '/study-abroad/australia' },
        { name: 'New Zealand', path: '/study-abroad/new-zealand' },
        { name: 'United Kingdom', path: '/study-abroad/australia' },
        { name: 'Canada', path: '/study-abroad/australia' }
    ];

    const services = [
        { name: 'Overseas Student Health Cover', path: '/services' },
        { name: 'Guaranteed Airport Pickup', path: '/services' },
        { name: 'Secure International Fund Transfer', path: '/services' },
        { name: 'IELTS. PTE, TOFEL Preparation', path: '/services' },
        { name: 'Verified Accomodation Placement', path: '/services' },
        { name: 'Career Placement Abroad', path: '/services' }
    ];

    const socialLinks = [
        { icon: <FontAwesomeIcon icon={faFacebookF} />, url: 'https://www.facebook.com/profile.php?id=61585645441294', label: 'Facebook' },
        { icon: <FontAwesomeIcon icon={faXTwitter} />, url: 'https://x.com/ametnepal', label: 'X' },
        { icon: <FontAwesomeIcon icon={faInstagram} />, url: 'https://www.instagram.com/ametnepal/', label: 'Instagram' },
        { icon: <FontAwesomeIcon icon={faLinkedin} />, url: 'https://www.linkedin.com/in/amet-education-and-migration-nepal/', label: 'LinkedIn' }
    ];

    return (
        <footer className="text-white bg-gray-900">
            {/* Main Footer Content */}
            <div className="container px-4 py-12 mx-auto">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    
                    {/* Company Info & Logo */}
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <img 
                                src={logos.amet_logo} 
                                alt="AMET Study" 
                                className="w-auto h-12" 
                            />
                        </div>
                        <p className="text-sm text-gray-300">
                            Established in 1991, AMET Education has successfully guided over 85,000 students toward educational and career opportunities in Australia. As a leading international student recruitment agency, we simplify the study-abroad application process through expert advice and personalized support.
                        </p>
                        <div className="flex pt-2 space-x-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-10 h-10 transition-colors duration-300 bg-gray-800 rounded-full hover:bg-primary-color"
                                    aria-label={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="pb-2 mb-4 text-lg font-semibold border-b border-gray-700">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        rel="canonical"
                                        to={link.path}
                                        className="text-sm text-gray-300 transition-colors duration-200 hover:text-primary-color"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Study Destinations */}
                    <div>
                        <h3 className="pb-2 mb-4 text-lg font-semibold border-b border-gray-700">
                            Study Destinations
                        </h3>
                        <ul className="space-y-2">
                            {studyDestinations.map((destination, index) => (
                                <li key={index}>
                                    <Link
                                        rel="canonical"
                                        to={destination.path}
                                        className="text-sm text-gray-300 transition-colors duration-200 hover:text-primary-color"
                                    >
                                        {destination.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="pb-2 mb-4 text-lg font-semibold border-b border-gray-700">
                            Contact Us
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-start space-x-3">
                                <MapPin className="flex-shrink-0 mt-1 text-primary-color" size={18} />
                                <p className="text-sm text-gray-300">
                                    New Baneshwor Chowk,<br />
                                    (Level 4, Global IME Building)<br />
                                    Kathmandu (44600),<br />
                                    Nepal
                                </p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Phone className="text-primary-color" size={18} />
                                <a 
                                    href="tel:+977-1-4580660" 
                                    className="text-sm text-gray-300 transition-colors duration-200 hover:text-primary-color"
                                >
                                    +977-9855053942 | +977-1-4580660
                                </a>
                            </div>
                            <div className="flex items-center space-x-3">
                                <Mail className="text-primary-color" size={18} />
                                <a 
                                    href="mailto:nepal@ametstudy.com.au" 
                                    className="text-sm text-gray-300 transition-colors duration-200 hover:text-primary-color"
                                >
                                    nepal@amet.com.au
                                </a>
                            </div>
                        </div>
                        
                        {/* Newsletter Subscription */}
                        {/* <div className="mt-6">
                            <h4 className="mb-2 text-sm font-medium">Subscribe to Newsletter</h4>
                            <form className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="flex-grow px-3 py-2 text-sm text-gray-900 rounded-l focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-r bg-primary-color hover:bg-red-700"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div> */}
                    </div>
                </div>

                {/* Services (Optional Additional Section) */}
                <div className="pt-8 mt-12 border-t border-gray-800">
                    <h3 className="mb-4 text-lg font-semibold text-center">Our Services</h3>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {services.map((service, index) => (
                            <Link
                                rel="canonical"
                                key={index}
                                to={service.path}
                                className="p-3 text-center transition-colors duration-200 bg-gray-800 rounded-lg hover:bg-gray-700"
                            >
                                <span className="text-sm">{service.name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="py-6 bg-gray-950">
                <div className="container px-4 mx-auto">
                    <div className="flex flex-col items-center justify-between md:flex-row">
                        <p className="mb-4 text-sm text-center text-gray-400 md:text-left md:mb-0">
                            &copy; {currentYear} Amet Education. All rights reserved.
                        </p>
                        
                        <div className="flex items-center space-x-6">
                            <Link 
                                rel="canonical"
                                to="/terms-conditions" 
                                className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                            >
                                Terms & Conditions
                            </Link>
                            <Link 
                                rel="canonical"
                                to="/privacy-policy" 
                                className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                            >
                                Privacy Policy
                            </Link>
                            <a 
                                href="/sitemap.xml" 
                                className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                XML Sitemap
                            </a>
                            <Link 
                                rel="canonical"
                                to="/sitemap" 
                                className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
                            >
                                Sitemap
                            </Link>
                        </div>
                        
                        {/* <div className="mt-4 md:mt-0">
                            <p className="text-sm text-gray-400">
                                ISO 9001:2015 Certified
                            </p>
                        </div> */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default memo(Footer);