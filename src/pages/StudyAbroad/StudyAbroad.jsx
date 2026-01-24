import { Link } from "react-router-dom";
import { newzealandAssets, studyAbroadAssets } from "../../assets/assets";
import Hero from "../../components/Hero";
import PrimaryHeading from "../../components/PrimaryHeading";
import { ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const StudyAbroad = () => {

    const heroContent = {
        headline: "Study in Australia & New Zealand",
    }

    const studyAbroadData = {
        title: "Study in Australia & New Zealand",
        description: "Transform your future with quality education from globally ranked universities in Australia and New Zealand. Experience academic excellence, post-study work opportunities, and multicultural environments that prepare you for global success.",
        
        countries: [
            {
                id: "australia",
                name: "Australia",
                flag: studyAbroadAssets.australia_flag,
                image: studyAbroadAssets.australia_cover,
                description: "Home to world-class universities with strong post-study work opportunities. Australia offers diverse courses, multicultural cities, and excellent quality of life for international students from South Asia.",
                highlights: [
                    "7 universities in world top 100",
                    "Post-study work visa: 2-4 years",
                    "40 hours work per fortnight",
                    "Globally recognized qualifications"
                ],
                stats: [
                    { label: "Students Placed", value: "2500+" },
                    { label: "Partner Universities", value: "30+" }
                ],
                link:"/study-abroad/australia"
            },
            {
                id: "newZealand",
                name: "New Zealand",
                flag: studyAbroadAssets.newzealand_flag,
                image: newzealandAssets.newzealand_hero,
                description: "Renowned for innovative education, safe environment, and welcoming culture. New Zealand provides excellent research opportunities and straightforward pathways to permanent residency.",
                highlights: [
                    "All 8 universities in world top 500",
                    "Post-study work visa: 1-3 years",
                    "20 hours work per week",
                    "High quality of life"
                ],
                stats: [
                    { label: "Students Placed", value: "1500+" },
                    { label: "Partner Universities", value: "15+" }
                ],
                link:"/study-abroad/new-zealand"
            }
        ]
    };

    return (
        <>
            <Helmet>
                <title>Study Abroad Programs | Australia & New Zealand Consultants</title>

                <meta
                    name="description"
                    content="Explore study abroad programs with expert consultants for Australia and New Zealand including admissions, visas, and scholarships."
                />
            </Helmet>
            <main>
                <Hero heading={"Study Abroad"} backgroundImage={studyAbroadAssets.study_abroad_hero} />
            
                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={heroContent.headline} />
                        <p className="">
                            {studyAbroadData.description}
                        </p>
                        <div className="px-4 py-12 lg:py-16 sm:px-6">
                            <div className="max-w-6xl mx-auto">
                                <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
                                    {studyAbroadData.countries.map((country) => (
                                        <div 
                                            key={country.id}
                                            className="overflow-hidden bg-white border border-gray-300 rounded-sm group"
                                        >
                                            <div className="aspect-[4/3] overflow-hidden">
                                                <img 
                                                    src={country.image} 
                                                    alt={country.name}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                            
                                            <div className="p-6">
                                                <div className="flex items-start justify-between pl-2 mb-4 border-l-4 border-primary-color">
                                                    <h3 className="text-xl font-semibold text-gray-900">
                                                        Study in {country.name}
                                                    </h3>
                                                    <div className="w-8 h-8 overflow-hidden rounded-full">
                                                        <img 
                                                            src={country.flag} 
                                                            alt="Flag"
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                </div>

                                                <p className="mb-6 text-sm text-gray-600">
                                                    {country.description}
                                                </p>

                                                {/* Minimal Stats */}
                                                {/* <div className="flex items-center gap-4 mb-6">
                                                    {country.stats?.map((stat, index) => (
                                                        <div key={index}>
                                                            <div className="text-lg font-medium text-gray-900">
                                                                {stat.value}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {stat.label}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div> */}

                                                <Link 
                                                    rel="canonical"
                                                    to={country.link} 
                                                    className="relative flex items-center justify-center w-full min-w-full gap-2 px-4 py-2 mt-10 font-medium text-white transition duration-300 rounded-sm bg-primary-color text-md"
                                                >
                                                    Learn More <ArrowRight size={18} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default StudyAbroad;