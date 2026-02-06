import { Link } from "react-router-dom";
import { certificates, homeAssets, logos } from "../assets/assets";
import PrimaryHeading from "../components/PrimaryHeading";
import CountUp from "react-countup";
import ServiceCard from "../components/ServiceCard";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Mail, MapPin, Phone } from "lucide-react";
import ContactSection from "../components/Sections/ContactSection";
import { Helmet } from "react-helmet-async";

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
            title: "Test Preparation",
            description: "Comprehensive guidance and preparation for your journey abroad.",
            image: homeAssets.pre_departure_briefing,
        }
    ]

    const benefits = [
        "Free Initial Consultation",
        "End-to-End Support", 
        "30+ Years Experience",
        "95% Visa Success Rate",
        "100+ University Partners",
        "Post-Arrival Support"
    ]

    const universities = [
        {
            name: 'Bond University',
            logo: logos.bond_logo,
            url: 'https://www.bond.edu.au/',
            cricosCode: '00017B'
        },
        {
            name: 'AEAS Australia',
            logo: logos.aeas_logo,
            url: 'https://www.aeas.com.au/'
        },
        {
            name: 'University of Queensland',
            logo: logos.university_of_queensland_logo,
            url: 'https://www.uq.edu.au/',
            cricosCode: '00025B'
        },
        {
            name: 'RMIT University',
            logo: logos.RMIT_logo,
            url: 'https://www.rmit.edu.au/',
            cricosCode: '00122A'
        },
        {
            name: 'Queensland University of Technology',
            logo: logos.qut_logo,
            url: 'https://www.qut.edu.au/',
            cricosCode: '00213J'
        },
        {
            name: 'Griffith University',
            logo: logos.griffith_logo,
            url: 'https://www.griffith.edu.au/',
            cricosCode: '00233E'
        },
        {
            name: 'Southern Cross University',
            logo: logos.southern_cross_logo,
            url: 'https://www.scu.edu.au/',
            cricosCode: '01241G'
        },
        {
            name: 'Australian Catholic University',
            logo: logos.acu_logo,
            url: 'https://www.acu.edu.au/',
            cricosCode: '00004G'
        },
        {
            name: 'James Cook University',
            logo: logos.jcu_logo,
            url: 'https://www.jcu.edu.au/',
            cricosCode: '00117J'
        },
        {
            name: 'University of Tasmania',
            logo: logos.university_of_tasmania_logo,
            url: 'https://www.utas.edu.au/',
            cricosCode: '00586B'
        },
        {
            name: 'Sarina Russo Institute',
            logo: logos.sarina_russo_logo,
            url: 'https://www.sri.edu.au/',
            cricosCode: '00607B'
        },
        {
            name: 'TAFE Queensland',
            logo: logos.tq_logo,
            url: 'https://www.tafeqld.edu.au/',
            cricosCode: '03020E'
        }
    ]

    const howItWorksSteps = [
        {
            step: 1,
            title: "Book a Consultation",
            description: "Contact AMET for a free initial consultation to discuss your study abroad goals."
        },
        {
            step: 2,
            title: "Commence Application",
            description: "Lodge your application with expert assistance from AMET counsellors and start your visa process."
        },
        {
            step: 3,
            title: "Verification Process",
            description: "Students from Level 2 and Level 3 countries will undergo GST - Genuine Student Test check."
        }
    ]

    return (
        <>
            <Helmet>
                <title>AMET Education & Migration | Study Abroad Consultants in Nepal | Australia & New Zealand Experts</title>

                <meta
                    name="description"
                    content="Trusted study abroad consultants helping students apply to Australia and New Zealand. Get admission support, visas, scholarships, and free counseling."
                />
            </Helmet>
            
            <main>
                <section
                    className="relative flex items-center justify-center h-screen bg-blue-100"
                    style={{ backgroundImage: `url(${homeAssets.home_hero})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                    <div className="absolute inset-0 min-h-screen opacity-90 bg-primary-color"></div>
                    <div className="container z-10 flex flex-col max-w-4xl gap-5 mx-5 mt-12 text-center text-white md:mt-0 md:mx-0">
                        <div>
                            <h1 className="font-bold leading-relaxed ">
                                <span className="block mb-2 text-3xl md:text-5xl lg:text-6xl">Explore World-Class Study Destinations</span><br />
                                <span className="tont-semibold ext-lg md:text-xl lg:text-2xl">Expert Advice. Tailored Support. Proven Results.</span>
                            </h1>
                            <p className="text-md">
                                AMET Education is a trusted, award-winning international study and migration agency, delivering over 30+ years of proven experience and student success. 
                                {/* Through this branch, we deliver trusted services to students across <strong>India, Bangladesh, Sri Lanka, and Nepal.</strong> */}
                            </p>
                        </div>
                        <div>
                            <h3 className="mt-10 text-2xl font-semibold">
                                Start Your Journey with AMET Today!
                            </h3>
                            <button className="mt-5">
                                <Link rel="canonical" to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                                    Book A Free Consultation
                                </Link>
                            </button>
                        </div>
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
                        <PrimaryHeading text="AMET Education & Migration - Nepal Office" className="mb-10 md:mb-14" />
                        <p className="leading-relaxed">
                            <strong>AMET Education & Migration Nepal Office</strong>, based in <strong>Kathmandu, Nepal</strong>, is the official Nepali branch of AMET Education & Migration Australia and a trusted <strong>international education and migration consultancy</strong> for students across <strong>Nepal</strong>. Backed by over <strong>30 years of global experience</strong>, AMET supports students planning to <strong>study in Australia</strong> and other leading destinations with expert academic and visa guidance.
                            <br /><br />
                            Centrally located in Kathmandu, our Nepal office blends in-depth <strong>local market knowledge</strong> with AMET’s proven <strong>international standards and regulatory compliance</strong>. Our certified counsellors provide transparent advice and personalized strategies to help students make confident decisions about overseas education and migration pathways.
                            <br /><br />
                            We deliver a full range of professional services, including <strong>study abroad counselling in Nepal</strong>, <strong>course and university selection</strong>, <strong>application processing</strong>, <strong>student visa assistance</strong>, <strong>migration advisory services</strong>, <strong>pre-departure orientation</strong>, and <strong>post-arrival support in Australia</strong>. Every service is handled according to international education and migration regulations, ensuring accuracy and peace of mind.
                            <br /><br />
                            Dedicated to ethical practices and long-term student success, <strong>AMET Education & Migration Kathmandu</strong> continues to empower students throughout <strong>Nepal</strong> to achieve their global education and career ambitions through trusted guidance, professionalism, and proven results.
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

                <section className="w-full py-12 md:py-16">
                    <div className="container max-w-6xl px-4 mx-auto">
                        <div className="mb-10 text-center md:mb-12">
                            <PrimaryHeading text="How It Works" />
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {
                                howItWorksSteps.map((step) => (
                                    <div key={step.step} className="p-6 py-16 transition-colors duration-200 border border-gray-200 bg-accent-color hover:border-primary-color">

                                        <div className="mb-4 font-bold text-center text-white text-7xl">
                                            {step.step}
                                        </div>
                                        
                                        <h3 className="mb-3 text-lg font-bold text-center text-secondary-colro">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-center text-secondary-color">
                                            {step.description}
                                        </p>
                                    </div>
                                ))
                            }
                        </div>

                        <div className="py-10 text-center md:py-12">
                            <h3 className="mb-4 text-xl font-bold text-gray-900 md:text-2xl">
                                Ready to Start Your Journey?
                            </h3>
                            <p className="max-w-2xl mx-auto mb-6 text-gray-600">
                                Take the first step towards your study abroad dreams. Book a free consultation with our experts today.
                            </p>
                            <button className="mt-5">
                                <Link rel="canonical" to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                                    Book A Free Consultation
                                </Link>
                            </button>
                        </div>
                    </div>
                </section>

                {/* <section 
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
                                <button className="mt-10">
                                    <Link to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                                        Book A Free Consultation
                                    </Link>
                                </button>
                            </section>
                            
                            <img 
                                src={homeAssets.operating_countries} 
                                alt="Operating Countries" 
                                className="w-full max-w-xs mt-6 drop-shadow-lg sm:max-w-sm md:max-w-md lg:max-w-lg md:w-1/3 md:mt-0 md:ml-4 lg:ml-8" 
                            />
                        </div>
                    </div>
                </section> */}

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

                            {/* Content */}
                            <section className="z-10 w-full mb-8 md:w-2/3 md:mb-0 md:mr-8">
                                <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
                                    Serving Students <br />
                                    <span className="text-primary-color">Across Nepal</span>
                                </h1>

                                <h2 className="mb-6 text-lg font-semibold text-white sm:mb-8 sm:text-xl md:text-2xl">
                                    Trusted Education & Migration Guidance for Nepali Students
                                </h2>

                                <p className="mb-6 text-sm leading-relaxed text-white sm:text-base">
                                    From our headquarters in Kathmandu, AMET Education & Migration provides
                                    comprehensive international education and migration support exclusively
                                    for students across Nepal. Our team offers personalized counselling,
                                    university admissions assistance, visa processing, and pre-departure
                                    support tailored to the needs of Nepali students aspiring to study abroad.
                                </p>

                                {/* <ul className="grid grid-cols-2 gap-3 font-medium text-white sm:grid-cols-3 sm:gap-4">
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Kathmandu" className="h-4 mr-2 sm:h-5" />
                                        Kathmandu Valley
                                    </li>
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Pokhara" className="h-4 mr-2 sm:h-5" />
                                        Pokhara
                                    </li>
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Chitwan" className="h-4 mr-2 sm:h-5" />
                                        Chitwan
                                    </li>
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Butwal" className="h-4 mr-2 sm:h-5" />
                                        Butwal
                                    </li>
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Dharan" className="h-4 mr-2 sm:h-5" />
                                        Dharan
                                    </li>
                                    <li className="flex items-center text-sm sm:text-base">
                                        <img src={homeAssets.nepal_flag} alt="Nationwide" className="h-4 mr-2 sm:h-5" />
                                        Nationwide Support
                                    </li>
                                </ul> */}

                                <button className="mt-10">
                                    <Link 
                                        rel="canonical"
                                        to="/book-meeting" 
                                        className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color"
                                    >
                                        Book A Free Consultation
                                    </Link>
                                </button>
                            </section>

                            {/* Image */}
                            <img 
                                src={homeAssets.nepal_map} 
                                alt="Nepal Service Coverage" 
                                className="w-full max-w-xs mt-6 drop-shadow-lg sm:max-w-sm md:max-w-md lg:max-w-lg md:w-1/3 md:mt-0 md:ml-4 lg:ml-8" 
                            />

                        </div>
                    </div>
                </section>


                <section className="w-full py-12 md:py-16 lg:py-20">
                    <div className="container px-4 mx-auto">
                        <PrimaryHeading text="Why Choose AMET?" />

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
                            {benefits.map((benefit, index) => (
                                <div 
                                    key={index}
                                    className="p-5 transition-shadow duration-300 bg-white shadow-sm md:p-6 hover:shadow-md"
                                >
                                    <div className="flex items-center">
                                        <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 mr-4 text-lg font-bold text-white rounded-full bg-primary-color">
                                            {index + 1}
                                        </div>
                                        
                                        <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
                                            {benefit}
                                        </h3>
                                    </div>
                                    
                                    <div className="pt-4 mt-4 border-t border-gray-100">
                                        <p className="text-sm text-gray-600">
                                            Our commitment to providing exceptional service and support
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="w-full bg-dark-section md:py-14 lg:py-16">
                    <div className="container max-w-6xl py-10 mx-auto md:py-0">
                        <PrimaryHeading text="Award Winning Agency" className="text-center mb-14 md:mb-10" />
                        <div className="grid grid-cols-2 gap-4 mx-5 md:grid-cols-3 lg:grid-cols-4 lg:mx-0 gap-x-10 gap-y-16">
                            {
                                certificates.map((certificate, index) => (
                                    <img src={certificate} key={index} className="border-2 border-primary-color" />
                                ))
                            }
                        </div>
                    </div>
                </section>

                <section className="w-full py-10 md:py-14 lg:py-16">
                    <div className="container px-5">
                        <PrimaryHeading text="Our Key University Partners" className="mb-6 text-center md:mb-10" />
                        <div>
                            <Swiper
                                modules={[Autoplay]}
                                spaceBetween={24}
                                slidesPerView={1}
                                centeredSlides={false}
                                loop={true}
                                autoplay={{
                                    delay: 3000,
                                    disableOnInteraction: false,
                                    pauseOnMouseEnter: false,
                                }}
                                breakpoints={{
                                    640: {
                                        slidesPerView: 2,
                                        centeredSlides: false,
                                        spaceBetween: 16,
                                    },
                                    768: {
                                        slidesPerView: 3,
                                        centeredSlides: false,
                                        spaceBetween: 20,
                                    },
                                    1024: {
                                        slidesPerView: 4,
                                        centeredSlides: false,
                                        spaceBetween: 24,
                                    },
                                    1280: {
                                        slidesPerView: 5,
                                        centeredSlides: true,
                                        spaceBetween: 24,
                                    },
                                }}
                                speed={500}
                                grabCursor={true}
                                className="mySwiper"
                            >
                                {
                                    universities.map((university, index) => (
                                        <SwiperSlide key={index} className="flex items-center justify-center p-4 transition-colors duration-300 bg-white border border-gray-200 hover:border-primary-color">
                                            <a
                                                href={university.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex flex-col items-center justify-center w-full h-full p-4 space-y-3"
                                            >
                                                <div className="flex items-center justify-center w-32 h-16">
                                                    <img
                                                        src={university.logo}
                                                        alt={university.name}
                                                        className="object-contain max-w-full max-h-full"
                                                    />
                                                </div>
                                                <span className="text-sm font-medium text-center text-gray-600">
                                                    {university.name}
                                                </span>
                                                { university.cricosCode && (
                                                    <span className="text-xs font-medium text-center text-gray-600">
                                                        CRICOS CODE: {university.cricosCode}
                                                    </span>
                                                ) }
                                            </a>
                                        </SwiperSlide>
                                    ))
                                }
                            </Swiper>
                        </div>
                    </div>
                </section>

                <ContactSection background={"dark"} />
            </main>
            
        </>
    )
}

export default Home;