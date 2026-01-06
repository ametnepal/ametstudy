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
            url: 'https://www.bond.edu.au/'
        },
        {
            name: 'AEAS Australia',
            logo: logos.aeas_logo,
            url: 'https://www.aeas.com.au/'
        },
        {
            name: 'University of Queensland',
            logo: logos.university_of_queensland_logo,
            url: 'https://www.uq.edu.au/'
        },
        {
            name: 'RMIT University',
            logo: logos.RMIT_logo,
            url: 'https://www.rmit.edu.au/'
        },
        {
            name: 'Queensland University of Technology',
            logo: logos.qut_logo,
            url: 'https://www.qut.edu.au/'
        },
        {
            name: 'Griffith University',
            logo: logos.griffith_logo,
            url: 'https://www.griffith.edu.au/'
        },
        {
            name: 'Southern Cross University',
            logo: logos.southern_cross_logo,
            url: 'https://www.scu.edu.au/'
        },
        {
            name: 'Australian Catholic University',
            logo: logos.acu_logo,
            url: 'https://www.acu.edu.au/'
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
                        <Link to="/book-meeting" className="px-6 py-3 text-lg font-medium bg-yellow-500 rounded-sm hover:opacity-80 text-secondary-color">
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
                        <button className="px-8 py-3 font-medium transition-colors duration-300 rounded-sm text-secondary-color bg-accent-color">
                            Book a Free Consultation
                        </button>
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
                            <button className="px-6 py-3 mt-10 transition duration-300 rounded-sm text-secondary-color bg-accent-color">
                                <Link to="/book-meeting" className="text-lg font-medium">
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
                                        </a>
                                    </SwiperSlide>
                                ))
                            }
                        </Swiper>
                    </div>
                </div>
            </section>

            <section className="w-full py-12 bg-dark-section md:py-16">
                <div className="container max-w-6xl px-4 mx-auto">
                    <PrimaryHeading text={"Connect With Our Admissions & Support Team"} className="" />
                    <p className="max-w-3xl mx-auto mb-16 text-sm text-center md:text-lg">Have questions about studying abroad? Our team is here to provide clear guidance, answer your queries, and help you take the next step with confidence.</p>
                    <div className="flex flex-col gap-8 lg:flex-row md:gap-12">
                        <div className="w-full lg:w-1/2">
                            <div className="overflow-hidden bg-gray-100 h-3/4">
                                <div className="flex items-center justify-center h-full bg-gradient-to-br from-gray-200 to-gray-300">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.9258318695993!2d85.33294637517047!3d27.688687126314694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a55f67d60d%3A0xb02d8662cf45e32f!2sAMET%20Education%20%26%20Migration%20-%20Nepal!5e0!3m2!1sen!2snp!4v1767674250443!5m2!1sen!2snp"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="min-h-[300px] md:min-h-[400px]"
                                        title="AMET Study Location"
                                    ></iframe>
                                </div>
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2">
                            <div className="h-full bg-gray-50 rounded-2xl md:p-8">
                                <h2 className="mb-6 text-2xl font-semibold text-gray-900 md:text-3xl">
                                    Send us a Message
                                </h2>
                                
                                <form className="space-y-6">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-color"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-color"
                                            required
                                        />
                                    </div>

                                    <div className="relative">
                                        <div className="absolute top-0 bottom-0 left-0 flex items-center pl-3">
                                            <select className="h-full text-gray-600 bg-transparent border-0 focus:outline-none">
                                                <option>+977</option>
                                                <option>+91</option>
                                                <option>+880</option>
                                                <option>+94</option>
                                                <option>+1</option>
                                            </select>
                                            <span className="mx-2 text-gray-400">|</span>
                                        </div>
                                        
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            className="w-full py-3 pl-24 pr-4 transition-all bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                                            required
                                            pattern="[0-9]{10}"
                                            title="Please enter a valid 10-digit phone number"
                                        />
                                    </div>

                                    <div className="relative">
                                        <select
                                            className="w-full px-4 py-3 transition-all bg-white border border-gray-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                                            required
                                            defaultValue=""
                                        >
                                            <option value="" disabled hidden>Select Nationality</option>
                                            <option value="Nepal">Nepal</option>
                                            <option value="India">India</option>
                                            <option value="Bangladesh">Bangladesh</option>
                                            <option value="Sri Lanka">Sri Lanka</option>
                                        </select>
                                        
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <textarea
                                            rows={4}
                                            placeholder="Your Message"
                                            className="w-full px-4 py-3 bg-white border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-primary-color"
                                            required
                                        ></textarea>
                                    </div>
                                    
                                    <button
                                        type="submit"
                                        className="w-full py-3.5 bg-primary-color text-white font-bold rounded-sm hover:bg-red-700 transition-colors duration-300"
                                    >
                                        Send Message
                                    </button>
                                </form>
                                
                                <div className="pt-8 mt-8 border-t border-gray-200">
                                    <p className="mb-4 text-gray-600">Or contact us directly:</p>
                                    <div className="flex flex-wrap gap-4">
                                        <p className="flex items-center gap-2 font-normal text-gray-700">
                                            <MapPin size={28} className="text-primary-color" />
                                            New Baneshwor Chowk,
                                            (Level 4, Global IME Building)
                                            Kathmandu (44600),
                                            Nepal
                                        </p>
                                        <a href="+977-1-4580660" className="flex items-center gap-2 text-gray-700 hover:text-primary-color">
                                            <Phone size={18} className="text-primary-color" />
                                            +977-9855053942 | +977-1-4580660
                                        </a>
                                        <a href="mailto:info@ametstudy.com" className="flex items-center gap-2 text-gray-700 hover:text-primary-color">
                                            <Mail size={18} className="text-primary-color" />
                                            nepal@amet.com.au
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
        </div>
    )
}

export default Home;