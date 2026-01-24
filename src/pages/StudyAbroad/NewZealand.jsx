import { Link } from "react-router-dom";
import { homeAssets, newzealandAssets } from "../../assets/assets";
import Hero from "../../components/Hero";
import PrimaryHeading from "../../components/PrimaryHeading";
import ContactSection from "../../components/Sections/ContactSection";
import ServiceCard from "../../components/ServiceCard";
import { Helmet } from "react-helmet-async";

const NewZealand = () => {
    const heroContent = {
        headline: "Study In New Zealand"
    }

    const studyInNewZealandData = {
        title: "Why Study In New Zealand?",
        description: "New Zealand offers an exceptional education experience in one of the world's most beautiful and peaceful countries. Renowned for its innovative teaching methods, supportive learning environment, and strong focus on research, New Zealand provides a perfect balance of academic excellence and quality of life.",

        points: [
            {
                key: "World-Class Education System",
                value: "All eight New Zealand universities rank within the top 500 globally, offering qualifications recognized and respected worldwide."
            },
            {
                key: "Innovative Teaching Approach",
                value: "New Zealand's education emphasizes critical thinking, creativity, and practical skills, preparing students for future career success."
            },
            {
                key: "Safe & Welcoming Environment",
                value: "Consistently ranked among the world's most peaceful and least corrupt countries, offering a secure and inclusive study environment."
            },
            {
                key: "Work Rights & Immigration Pathways",
                value: "Student visa allows part-time work, with clear pathways to post-study work visas and potential residency for skilled graduates."
            },
            {
                key: "Unmatched Natural Beauty",
                value: "Study amidst breathtaking landscapes - from majestic mountains and pristine beaches to lush forests and geothermal wonders."
            },
            {
                key: "Focus on Research & Sustainability",
                value: "New Zealand leads in environmental research, sustainable technologies, and agricultural innovation, offering unique study opportunities."
            },
            {
                key: "Cultural Diversity & Māori Heritage",
                value: "Experience a unique blend of Māori culture, Pacific Island influences, and international perspectives in a truly multicultural society."
            },
            {
                key: "Affordable Living & Education",
                value: "Compared to other English-speaking destinations, New Zealand offers competitive tuition fees and manageable living costs."
            }
        ]
    }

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

    return (
        <>
            <Helmet>
                <title>Study in New Zealand | Student Visa & Education Consultants</title>

                <meta
                    name="description"
                    content="Study in New Zealand with professional education consultants helping with university admissions, visas, and scholarship options."
                />
            </Helmet>
            
            <main>
                <Hero heading={heroContent.headline} backgroundImage={newzealandAssets.newzealand_hero} />
            
                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={studyInNewZealandData.title} />
                        <p className="mx-5">{studyInNewZealandData.description}</p>

                        <div className="py-8 lg:py-12">
                            <div className="px-4 mx-auto sm:px-6">
                                <ul className="space-y-6 lg:space-y-8">
                                    {studyInNewZealandData.points.map((point, index) => (
                                        <li 
                                            key={index}
                                            className="flex flex-col gap-4 p-5 transition-shadow duration-300 bg-white border border-gray-100 shadow-sm sm:flex-row lg:p-6 rounded-xl"
                                        >
                                            <div className="flex-shrink-0">
                                                <div className="flex items-center justify-center w-12 h-12 text-lg font-bold text-white rounded-full lg:w-14 lg:h-14 bg-primary-color lg:text-xl">
                                                    {index + 1}
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1">
                                                <h3 className="mb-2 text-lg font-semibold text-gray-900 lg:text-xl">
                                                    {point.key}
                                                </h3>
                                                <p className="text-sm leading-relaxed text-gray-600 lg:text-base">
                                                    {point.value}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="px-4 mx-auto sm:px-6">
                                <h2 className="mt-10 text-3xl font-bold">We provide free consultation services to find the best course to match your education and financial needs.</h2>
                                <Link 
                                    rel="canonical"
                                    to={"/book-meeting"} 
                                    className="relative flex items-center justify-center gap-2 px-4 py-2 mt-5 font-medium transition duration-300 rounded-sm text-secondary-color w-fit bg-accent-color text-md"
                                >
                                    Book An Online Appointment
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="w-full pb-10 bg-dark-section">
                    <div className="p-8 px-5 mx-auto max-w-8xl md:py-10">
                        <PrimaryHeading text="What Do You Need Help With?" className="mb-10 md:mb-14" />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
                            {services.map((service, index) => (
                                <ServiceCard key={index} service={service} index={index} />
                            ))}
                        </div>
                    </div>
                </section>

                <ContactSection />
            </main>
        </>
    )
}

export default NewZealand;