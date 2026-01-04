import { Link } from "react-router-dom";
import { homeAssets } from "../assets/assets";
import Hero from "../components/Hero";

const Home = () => {
    return (
        <div>
            <div 
                className="relative flex items-center justify-center h-screen bg-blue-100"
                style={{ backgroundImage: `url(${homeAssets.home_hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="absolute inset-0 min-h-screen opacity-90 bg-primary-color"></div>
                <div className="z-10 flex flex-col max-w-4xl gap-5 mx-5 mt-12 text-center text-white md:mt-0 md:mx-0">
                    <h1 className="text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
                        Explore World-Class <br />Study Destinations
                    </h1>
                    <h3 className="text-lg font-semibold md:text-xl lg:text-2xl">
                        Expert Advice. Tailored Support. Proven Results.
                    </h3>
                    <p className="text-md">
                        AMET Education is a trusted, award-winning international study and migration agency, delivering over 30+ years of proven experience and student success. Through this branch, we deliver trusted services to students across <strong>India, Bangladesh, Sri Lanka, and Nepal.</strong>
                    </p>
                    <h3 className="mt-10 text-2xl font-semibold">
                        Start Your Journey with AMET Today!
                    </h3>
                    <button className="mt-5">
                        <Link to="/book-meeting" className="px-6 py-3 text-lg font-medium bg-yellow-500 rounded-md hover:opacity-80 text-secondary-color">
                            Book A Free Consultation
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Home;