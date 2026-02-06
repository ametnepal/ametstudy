import { Link } from "react-router-dom";
import { homeAssets, logos, visaMigrationAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import ServiceCard from "../components/ServiceCard";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Autoplay } from "swiper/modules";
import ContactSection from "../components/Sections/ContactSection";
import { Helmet } from "react-helmet-async";

const VisaMigration = () => {
    const heroContent = {
        headline: "We offer clear, honest and personalized advice on visa/migration matters."
    }

    const migrateToAustraliaData = {
        title: "Why Migrate to Australia?",
        description: "Australia remains one of the world's strongest economies, attracting people globally for its diversity, amazing landscapes, and outstanding quality of life. The Australian Migration Program is open to anyone who meets the criteria set out in law, regardless of ethnic origin, gender, or religion. If you are a non-resident seeking the opportunity to live, study, and work in Australia, a range of visa pathways are available. Our service is designed to efficiently navigate you through Australia's complex immigration rules and regulations to help you achieve your migration goals.",
        migrationAgents: [
            {
                "name": "James R. Palmer",
                "title": "Quality Assurance & Compliance Manager | Registered Migration Agent",
                "maraNumber": "MARA Number: 1804486",
                "company": "Palmer Migration and Education Services",
                "location": "Southport, Queensland, Australia",
                "bio": "James is a Registered Migration Agent (MARA 1804486) and Quality Assurance & Compliance Manager at Palmer Migration and Education Services. He leads compliance, quality assurance, and regulatory interpretation for immigration and education service delivery, ensuring high standards across all visa and migration pathways. James oversees regulatory compliance with Australian migration frameworks, including student visa processes and broader immigration matters, applying up-to-date knowledge to support clients through streamlined and compliant application processes.",
                "expertise": "James specialises in Australian visa regulation compliance, quality assurance in migration services, and interpretation of migration law for international students, skilled migrants, family visas, and citizenship pathways. He applies deep expertise to ensure regulatory adherence and optimal client outcomes within the Education Services for Overseas Students (ESOS) context and broader migration policy obligations."
            }
        ]
    };

    const visaServices = [
        {
            title: "Temporary Skill Shortage Visa",
            description: "The TSS visa allows Australian employers to sponsor skilled workers for temporary employment in positions they cannot fill locally. We assist with employer sponsorship, nomination applications, and visa lodgement for primary applicants and their family members.",
            image: visaMigrationAssets.skill_shortage_visa,
        },
        {
            title: "Visitor and Working Holiday Visas",
            description: "Temporary visas for tourism, visiting family, or working while holidaying in Australia. We guide you through the appropriate visa type based on your nationality, age, and purpose of visit.",
            image: visaMigrationAssets.visitor_holiday_visa,
        },
        {
            title: "Family and Partner Visas",
            description: "Pathways for partners, parents, children and other family members of Australian citizens, permanent residents, or eligible New Zealand citizens to live in Australia permanently or temporarily.",
            image: visaMigrationAssets.family_partner_visa,
        },
        {
            title: "Employer Sponsored Visa",
            description: "Permanent residency visa for skilled workers nominated by an approved Australian employer. We assist with the three streams: Temporary Residence Transition, Direct Entry, and Agreement stream.",
            image: visaMigrationAssets.employer_sponsored_visa,
        },
        {
            title: "General Skilled Migration",
            description: "Points-tested visas for skilled workers not sponsored by an employer. These include independent, state-sponsored, and regional visas leading to permanent residency.",
            image: visaMigrationAssets.general_skilled_migration,
        },
        {
            title: "Student and Graduate Temporary Visa",
            description: "Study in Australia with a Student visa (subclass 500) and transition to post-study work opportunities with the Temporary Graduate visa (subclass 485). We assist with course selection, GTE statements, and post-study pathways.",
            image: visaMigrationAssets.student_visa,
        }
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
    
    return (
        <>
            <Helmet>
                <title>Student Visa & Migration Services | Expert Consultants</title>

                <meta
                    name="description"
                    content="Professional student visa and migration services for Australia and New Zealand. Get guidance on documentation, GTE and PR pathways."
                />
            </Helmet>
            
            <main>
                <Hero heading={heroContent.headline} backgroundImage={visaMigrationAssets.visa_migration_hero}>
                    <button className="mt-5">
                        <Link rel="canonical" to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                            Book A Free Consultation
                        </Link>
                    </button>
                </Hero>

                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={migrateToAustraliaData.title} />
                        <p className="mx-5 md:mx-0">{migrateToAustraliaData.description}</p>
                        <div className="mx-5 md:mx-auto">
                            <h2 className="mt-10 text-3xl font-bold">We efficiently navigate you through the complex Australian immigration rules and regulations and help you to achieve your immigration goals.</h2>
                            <Link 
                                rel="canonical"
                                to={"/book-meeting"} 
                                className="relative flex items-center justify-center gap-2 px-4 py-2 mt-5 font-medium transition duration-300 rounded-sm text-secondary-color w-fit bg-accent-color text-md"
                            >
                                Book An Online Appointment
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="w-full pb-10 bg-dark-section">
                    <div className="p-8 px-5 mx-auto max-w-7xl md:py-10">
                        <PrimaryHeading text="What Do You Need Help With?" className="mb-10 md:mb-14" />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-3 md:gap-6">
                            {visaServices.map((service, index) => (
                                <ServiceCard key={index} service={service} index={index} />
                            ))}
                        </div>
                    </div>
                </section>
                
                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={"AMET Migration Agents and Visa Assitant"} />
                        <p className="mx-5 mb-3 font-medium md:mx-0">{migrateToAustraliaData.migrationAgents[0].name}</p>
                        <p className="mx-5 font-semibold md:mx-0">{migrateToAustraliaData.migrationAgents[0].title}</p>
                        <p className="mx-5 mb-5 font-semibold md:mx-0">{migrateToAustraliaData.migrationAgents[0].maraNumber}</p>
                        <p className="mx-5 md:mx-0">{migrateToAustraliaData.migrationAgents[0].bio}</p>
                        {/* <div className="px-4 mx-auto sm:px-6">
                            <h2 className="mt-10 text-3xl font-bold">We efficiently navigate you through the complex Australian immigration rules and regulations and help you to achieve your immigration goals.</h2>
                            <Link 
                                to={"/book-meeting"} 
                                className="relative flex items-center justify-center gap-2 px-4 py-2 mt-5 font-medium transition duration-300 rounded-sm text-secondary-color w-fit bg-accent-color text-md"
                            >
                                Book An Online Appointment
                            </Link>
                        </div> */}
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

                <ContactSection />
            </main>
        </>
    )
}

export default VisaMigration;