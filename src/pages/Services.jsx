import { icon } from "@fortawesome/fontawesome-svg-core";
import { servicesAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import { HandCoins, HeartPulse, HousePlus, Languages, Plane, ToolCase } from "lucide-react";
import ContactSection from "../components/Sections/ContactSection";
import { Helmet } from "react-helmet-async";

const Services = () => {
    const heroContent = {
        headline: "Complete Study Abroad Support & Consultation Services"
    }

    const ametServices = {
        title: "Our Services",
        
        missionStatement: "For over three decades, AMET Education has empowered international students from around the world to achieve global academic success. As your dedicated study abroad consultants, we deliver personalized guidance through every phase—from university selection and visa processing to arrival support and post-graduate career development—ensuring a confident and fully-supported educational journey abroad.",
        
        services: {
            
            overseasStudentHealthCover: {
                key: "Overseas Student Health Cover (OSHC) for International Students",
                value: "Secure compliant health insurance for your study visa with our expert OSHC guidance. We help students from Nepal, compare and select the best overseas student health cover plans, ensuring you meet all visa requirements and have continuous medical protection throughout your time studying in Australia, Canada, the UK, and other destinations.",
                icon: <HeartPulse size={35} />
            },
            
            accommodationPlacement: {
                key: "Verified Student Accommodation Placement Services",
                value: "Eliminate the stress of finding a home abroad. Our accommodation service connects you with safe, verified housing options, including university residences, private apartments, and homestay families. We handle searches, applications, and contracts to secure comfortable and convenient living arrangements tailored for international students.",
                icon: <HousePlus size={35} />
            },
            
            airportTransport: {
                key: "Guaranteed Airport Pickup & Arrival Transfer",
                value: "Start your study abroad experience smoothly with our reliable airport meet-and-greet service. We arrange timely pickups, assist with initial logistics, and provide a direct, stress-free transfer to your accommodation, helping you settle into your new city with ease and confidence from the moment you land.",
                icon: <Plane size={35} />
            },
            
            englishLanguageTest: {
                key: "IELTS, PTE & TOEFL Test Preparation Coaching",
                value: "Achieve your target score with our structured English language test coaching. We offer personalized preparation plans, practice materials, and strategy sessions for IELTS, PTE, TOEFL, and Duolingo English Test, equipping you with the skills and confidence needed to meet university admission requirements.",
                icon: <Languages size={35} />
            },
            
            crossBorderMoneyTransfer: {
                key: "Secure International Fund Transfer for Students",
                value: "Manage your education finances effortlessly with our trusted cross-border payment solutions. We facilitate secure, transparent, and cost-effective international money transfers for tuition fees and living expenses, partnering with regulated financial services to ensure your funds reach their destination safely and on time.",
                icon: <HandCoins size={35} />
            },
            
            internshipPlacement: {
                key: "Professional Internship & Career Placement Abroad",
                value: "Gain a competitive edge with our internship placement program. We partner with companies across various industries to help students secure meaningful professional internships, providing valuable international work experience, skill development, and networking opportunities that enhance your global career prospects.",
                icon: <ToolCase size={35} />
            }
        },

        // Suggested categories for page structure
        serviceCategories: {
            planningAndAdmission: ["IELTS, PTE & TOEFL Test Preparation Coaching", "Secure International Fund Transfer for Students"],
            preDepartureAndLogistics: ["Overseas Student Health Cover (OSHC) for International Students", "Verified Student Accommodation Placement Services", "Guaranteed Airport Pickup & Arrival Transfer"],
            onshoreAndCareerSupport: ["Professional Internship & Career Placement Abroad"]
        }
    };
    
    return (
        <>
            <Helmet>
                <title>Education & Visa Services | Study Abroad Consultants</title>

                <meta
                    name="description"
                    content="Explore our study abroad services including university admissions, visa processing, scholarships, and migration consultation."
                />
            </Helmet>
            <main>
                <Hero heading={heroContent.headline} backgroundImage={servicesAssets.services_hero} />

                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={ametServices.title} />
                        <div className="mb-10 prose prose-lg">
                            <p className="mx-5 mb-16">
                                {ametServices.missionStatement}
                            </p>
                            {/* <p className="mb-6">
                                <strong>AMET Study</strong> operates as the 
                                <strong> South Asia Regional Office</strong> headquartered in 
                                <strong> Kathmandu, Nepal</strong>. With over 
                                <strong> 32 years of experience</strong> in the region, we have 
                                established ourselves as the trusted education partner for students 
                                across South Asia.
                            </p>
                            
                            <p className="mb-6">
                                While our parent company, <strong>AMET Education & Migration</strong>, is based in 
                                <strong> Australia</strong>, our <strong>Kathmandu office </strong> 
                                functions as the central hub for all <strong>South Asian operations</strong>. 
                                This strategic location allows us to provide localized support while 
                                leveraging international expertise and networks.
                            </p>
                            
                            <p className="mb-6">
                                We bring comprehensive <strong>education consultancy services </strong> 
                                to <strong>students in South Asia</strong>, offering end-to-end 
                                guidance from initial counseling to post-arrival support. Our team 
                                specializes in working with students from 
                                <strong> Nepal, India, Bangladesh, and Sri Lanka</strong>, 
                                understanding their unique academic backgrounds and aspirations.
                            </p>
                            
                            <p className="mb-6">
                                Our track record speaks for itself: 
                                <strong> 85,000+ students successfully placed</strong>, 
                                <strong> 95% visa success rate</strong>, and partnerships with 
                                <strong> 100+ universities worldwide</strong>. These achievements 
                                are a testament to our commitment to excellence in serving the 
                                South Asian student community.
                            </p>
                            
                            <p className="mb-6">
                                The <strong>Kathmandu office</strong> not only handles student 
                                counseling but also manages university partnerships, organizes 
                                education fairs, conducts test preparation programs, and provides 
                                visa documentation support specifically tailored for South Asian 
                                requirements.
                            </p>
                            
                            <p>
                                As we continue to grow our presence in <strong>South Asia</strong>, 
                                our mission remains clear: to make quality international education 
                                accessible and achievable for every student in the region, backed by 
                                the expertise and resources of both our local team in 
                                <strong> Kathmandu</strong> and our global network through 
                                <strong> AMET Australia</strong>.
                            </p> */}
                        

                            <div className="px-4 sm:px-6 lg:px-8">
                                <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
                                    {Object.entries(ametServices.services).map(([serviceKey, serviceData]) => (
                                        <div 
                                            key={serviceKey} 
                                            className="flex flex-col items-start gap-5 p-5 transition-all duration-300 bg-white border rounded-sm border-primary-color group sm:flex-row sm:p-6 lg:p-7 hover:border-gray-200 hover:shadow-sm"
                                        >
                                            <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 transition-colors duration-300 rounded-md sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-primary-color/5 text-primary-color group-hover:bg-primary-color/10">
                                                {serviceData.icon}
                                            </div>
                                            
                                            <div className="flex-1">
                                                <h3 className="mb-2 text-lg font-semibold text-gray-900 sm:mb-3 sm:text-xl">
                                                    {serviceData.key}
                                                </h3>
                                                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                                                    {serviceData.value}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="sr-only" aria-hidden="true">
                            
                        </div>
                    </div>
                </section>

                <ContactSection background={"dark"} />
            </main>
        </>
    )
}

export default Services;