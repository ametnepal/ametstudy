import { Link } from "react-router-dom";
import { homeAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import CountUp from "react-countup";
import ServiceCard from "../components/ServiceCard";

const Home = () => {
    const stats = [
        { number: 1991, symbol: "", label: "Established" },
        { number: 85000, symbol: "+", label: "Students Placed" },
        { number: 95, symbol: "%", label: "Visa Success Rate" },
        { number: 100, symbol: "+", label: "University Partners" }
    ]

    const services = [
        {
            title: "Study Abroad Consulting",
            description: "Personalized guidance to help you choose the right course and university abroad.",
            image: homeAssets.study_abroad_counseling,
        },
        {
            title: "Application Assistance",
            description: "Comprehensive support with application processes, documentation, and submissions.",
            image: homeAssets.application_assistance,
        },
        {
            title: "Visa & Migration Support",
            description: "Expert advice and assistance with student visas and migration procedures.",
            image: homeAssets.visa_assistance,
        },
        {
            title: "Pre-Departure Briefings",
            description: "Comprehensive guidance and preparation for your journey abroad.",
            image: homeAssets.pre_departure_briefing,
        }
    ]

    return (
        <div>
            <section 
                className="relative flex items-center justify-center h-screen bg-blue-100"
                style={{ backgroundImage: `url(${homeAssets.home_hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
                <div className="absolute inset-0 min-h-screen opacity-90 bg-primary-color"></div>
                <div className="z-10 flex flex-col max-w-4xl gap-5 mx-5 mt-12 text-center text-white md:mt-0 md:mx-0">
                    <h1 className="text-3xl font-bold leading-relaxed md:text-5xl lg:text-6xl">
                        Explore World-Class Study Destinations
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
            </section>

            <section className="w-full bg-secondary-color">
                <div className="container px-4 py-8 mx-auto md:py-10">
                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 md:gap-8">
                        {
                            stats.map((stat, index) => (
                                <CountUp 
                                    key={index}
                                    start={stat.label === "Established" ? stat.number : 0} 
                                    end={stat.number} 
                                    duration={2}
                                    delay={index * 0.1}
                                    separator={stat.label === "Established" ? "" : ","}
                                    enableScrollSpy
                                    scrollSpyOnce
                                >
                                    {({ countUpRef }) => (
                                        <div className="text-center">
                                            <div className="flex items-center justify-center h-16 mb-2 md:h-20 lg:h-24">
                                                <div className="flex items-baseline gap-1">
                                                    <span 
                                                        ref={countUpRef} 
                                                        className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-color min-w-[60px] sm:min-w-[70px] md:min-w-[80px] lg:min-w-[100px] text-right"
                                                    />
                                                    <span className="text-xl font-bold sm:text-2xl md:text-3xl lg:text-4xl text-primary-color">
                                                        {stat.symbol}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="px-2 text-sm font-semibold text-white sm:text-base md:text-lg lg:text-lg whitespace-nowrap">
                                                {stat.label}
                                            </p>
                                        </div>
                                    )}
                                </CountUp>
                            ))
                        }
                    </div>
                </div>
            </section>

            <section className="w-full mt-16">
                <div className="max-w-6xl px-5 py-8 mx-auto md:py-10">
                    <PrimaryHeading text="AMET Education & Migration - South Asia Regional Office" className="mb-10 md:mb-14" />
                    <p className="leading-relaxed">
                        <strong>AMET Education & Migration’s South Asia Regional Office</strong>, located in <strong>Kathmandu, Nepal</strong>, is a leading <strong>international education and migration consultancy</strong> serving students from <strong>Nepal, India, Bangladesh, and Sri Lanka</strong>. With over <strong>30 years of global experience</strong>, AMET Education provides reliable, end-to-end support for students planning to <strong>study, live, and work abroad</strong>, particularly in <strong>Australia</strong>.
                        <br /><br />
                        Strategically based in Kathmandu, the South Asia Regional Office combines strong <strong>local expertise in South Asia</strong> with AMET Education’s <strong>award-winning international standards</strong>. Our experienced counsellors guide students through every stage of the study-abroad process, ensuring clarity, transparency, and informed decision-making.
                        <br /><br />
                        The office offers comprehensive services including <strong>study abroad counselling, course and university selection, application processing, student visa assistance, migration guidance, pre-departure briefings, and post-arrival support</strong>. Each service is delivered in compliance with international education and migration regulations, helping students navigate complex procedures with confidence.
                        <br /><br />
                        Committed to ethical practices and long-term student success, <strong>AMET Education & Migration in Kathmandu</strong> continues to support aspiring students across the <strong>South Asian region</strong> in achieving their global education and career goals through trusted guidance and professional expertise.
                    </p>
                </div>
            </section>

            <section className="w-full pb-10 bg-dark-section">
                <div className="p-8 px-5 mx-auto max-w-8xl md:py-10">
                    <PrimaryHeading text="What We Offer" className="mb-10 md:mb-14" />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
                        {services.map((service, index) => (
                            <ServiceCard key={index} service={service} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            <section 
                className="relative w-full py-8 md:py-12 lg:py-16"
                style={{ 
                    backgroundImage: `url(${homeAssets.operating_countries_background})`, 
                    backgroundSize: 'cover', 
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed'
                }}
            >
                <div className="absolute top-0 w-full h-full bg-black/40"></div>
                <div className="max-w-full px-4 py-8 mx-auto sm:max-w-2xl md:max-w-4xl lg:max-w-6xl sm:px-6 md:px-8 md:py-10">
                    <div className="flex flex-col items-center justify-between md:flex-row">
                        <section className="z-10 w-full mb-8 md:w-2/3 md:mb-0 md:mr-8">
                            <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                Our Service <br /><span className="text-primary-color">Destinations</span>
                            </h1>

                            <h2 className="mb-6 text-lg font-semibold text-white sm:mb-8 sm:text-xl md:text-2xl">
                                We Provide International Education and Migration Support Across South Asia
                            </h2>

                            <p className="mb-6 text-sm leading-relaxed text-white sm:text-base">
                                Through our South Asia Regional Office in Kathmandu, AMET Education & Migration
                                provides trusted international education and migration services across key
                                South Asian markets. We work closely with students from the following countries,
                                offering personalized guidance, local expertise, and end-to-end support for
                                studying abroad.
                            </p>

                            <ul className="grid grid-cols-2 gap-3 font-medium text-white sm:grid-cols-2 md:grid-cols-4 sm:gap-4">
                                <li className="flex items-center text-sm sm:text-base">
                                    <img src={homeAssets.nepal_flag} alt="Nepal" className="h-4 mr-2 sm:h-5" />Nepal
                                </li>
                                <li className="flex items-center text-sm sm:text-base">
                                    <img src={homeAssets.india_flag} alt="India" className="h-3 mr-2 sm:h-4" />India
                                </li>
                                <li className="flex items-center text-sm sm:text-base">
                                    <img src={homeAssets.bangladesh_flag} alt="Bangladesh" className="h-3 mr-2 sm:h-4" />Bangladesh
                                </li>
                                <li className="flex items-center text-sm sm:text-base">
                                    <img src={homeAssets.srilanka_flag} alt="Sri Lanka" className="h-3 mr-2 sm:h-4" />Sri Lanka
                                </li>
                            </ul>
                        </section>
                        
                        <img 
                            src={homeAssets.operating_countries} 
                            alt="Operating Countries" 
                            className="w-full max-w-xs mt-6 drop-shadow-lg sm:max-w-sm md:max-w-md lg:max-w-lg md:w-1/3 md:mt-0 md:ml-4 lg:ml-8" 
                        />
                    </div>
                </div>
            </section>
            
        </div>
    )
}

export default Home;