import { Link } from "react-router-dom";
import { australiaAssets, homeAssets } from "../../assets/assets";
import Hero from "../../components/Hero";
import PrimaryHeading from "../../components/PrimaryHeading";
import ContactSection from "../../components/Sections/ContactSection";
import ServiceCard from "../../components/ServiceCard";
import { Helmet } from "react-helmet-async";

const Australia = () => {
    const heroContent = {
        headline: "Study In Australia"
    }

    const studyInAustraliaData = {
        title: "Why Study In Australia?",
        description: "Australia consistently ranks among the TOP 3 global destinations for international students. It offers a world-class education within a vibrant, safe, and welcoming society. Students choose Australia not just for its academic excellence, but for the complete lifestyle and future opportunities it provides.",

        points: [
            {
                key: "Globally Recognized Education",
                value: "Australian qualifications are respected by employers and universities worldwide, thanks to a rigorous quality assurance system."
            },
            {
                key: "Diverse Course Options",
                value: "Choose from over 22,000 courses across universities, vocational colleges, and English language institutes, offering incredible flexibility."
            },
            {
                key: "Work While You Study",
                value: "The student visa allows you to work part-time during your studies, helping you gain valuable experience and manage living costs."
            },
            {
                key: "Post-Study Opportunities",
                value: "Benefit from post-study work visas that allow you to gain professional experience in Australia after graduation."
            },
            {
                key: "Unbeatable Lifestyle",
                value: "Experience stunning natural environments, multicultural cities, friendly communities, and a fantastic climate."
            },
            {
                key: "Innovation & Research",
                value: "Australian institutions are at the forefront of scientific research and technological innovation across many fields."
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
                <title>Study in Australia | Student Visa & University Guidance</title>

                <meta
                    name="description"
                    content="Plan your studies in Australia with expert consultants offering course selection, admissions, scholarships, and visa assistance."
                />
            </Helmet>
            <main>
                <Hero heading={heroContent.headline} backgroundImage={australiaAssets.australia_hero} />

                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={studyInAustraliaData.title} />
                        <p className="mx-5">{studyInAustraliaData.description}</p>

                        <div className="py-8 lg:py-12">
                            <div className="px-4 mx-auto sm:px-6">
                                <ul className="space-y-6 lg:space-y-8">
                                    {studyInAustraliaData.points.map((point, index) => (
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

export default Australia;