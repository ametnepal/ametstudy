import { Helmet } from "react-helmet-async";
import { logos } from "../assets/assets";

const NotFound = () => {
    return (
        <>
            <Helmet>
                <title>Page Not Found | Study Abroad Consultancy</title>

                <meta
                    name="description"
                    content="The page you are looking for does not exist. Visit our homepage to explore study abroad opportunities and visa services."
                />
            </Helmet>

            <main>
                <div className="flex flex-col items-center justify-center min-h-screen px-4 bg-gray-50">
            
                    <div className="space-y-8 text-center">
                        
                        <img 
                            src={logos.amet_logo} 
                            className="w-40 mx-auto mb-12 animate-soft-bounce" 
                            alt="Amet Logo"
                        />

                        <div className="relative">
                            <h1 className="mb-4 font-bold text-8xl md:text-9xl text-primary-color">
                                404
                            </h1>
                            <div className="absolute w-24 h-24 rounded-full -top-4 -right-4 bg-secondary-color/10 blur-xl" />
                            <div className="absolute w-24 h-24 rounded-full -bottom-4 -left-4 bg-primary-color/10 blur-xl" />
                        </div>
                        
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold text-gray-800">
                                Page Not Found
                            </h2>
                            <p className="max-w-md mx-auto text-gray-600">
                                We couldn't find the page you were looking for. It might have been moved or doesn't exist.
                            </p>
                        </div>

                        <div className="pt-8">
                            <button 
                                onClick={() => window.location.href = '/'}
                                className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-white transition-colors duration-300 rounded-sm bg-primary-color hover:bg-primary-color/90"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                                Return to Homepage
                            </button>
                        </div>

                        <div className="pt-12">
                            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto" />
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default NotFound;