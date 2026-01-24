// Sitemap.jsx
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const SitemapPage = () => {
    const pages = {
        'Main': [
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
            { name: 'Services', path: '/services' },
        ],
        'Study Abroad': [
            { name: 'Australia', path: '/study-abroad/australia' },
            { name: 'Canada', path: '/study-abroad/canada' },
            { name: 'UK', path: '/study-abroad/uk' },
            { name: 'New Zealand', path: '/study-abroad/new-zealand' },
        ],
        'Services': [
            { name: 'Visa/Migration', path: '/visa-migration' },
            { name: 'Events', path: '/events' },
            { name: 'Book A Meeting', path: '/book-meeting' },
        ],
        'Legal': [
            { name: 'Privacy Policy', path: '/privacy-policy' },
            { name: 'Terms & Conditions', path: '/terms-conditions' },
            { name: 'Disclaimer', path: '/disclaimer' },
        ]
    };

    return (
        <>
            <Helmet>
                <title>HTML Sitemap | Study Abroad Consultancy Website</title>

                <meta
                    name="description"
                    content="Browse the sitemap of our study abroad consultancy website and quickly find pages related to admissions, visas, events, and countries."
                />
            </Helmet>
            <main>
                <div className="container px-4 py-12 mx-auto">
                    <h1 className="mb-8 text-3xl font-bold">Website Sitemap</h1>
                
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {Object.entries(pages).map(([category, links]) => (
                            <div key={category}>
                                <h2 className="mb-4 text-xl font-semibold text-primary-color">{category}</h2>
                                <ul className="space-y-2">
                                    {links.map((link) => (
                                        <li key={link.path}>
                                            <Link 
                                                rel="canonical"
                                                to={link.path}
                                                className="text-gray-700 transition-colors hover:text-primary-color"
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    
                    <div className="p-6 mt-12 rounded-lg bg-gray-50">
                        <h3 className="mb-2 text-lg font-semibold">XML Sitemap</h3>
                        <p className="mb-4 text-gray-600">
                            For search engines, you can access our XML sitemap:
                        </p>
                        <a 
                            href="/sitemap.xml" 
                            className="font-medium text-primary-color hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            https://www.ametstudy.com/sitemap.xml
                        </a>
                    </div>
                </div>
            </main>
        </>
    );
};

export default SitemapPage;