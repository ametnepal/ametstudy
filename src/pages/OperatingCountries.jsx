import { Helmet } from "react-helmet-async";
import { homeAssets, operatingCountriesAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import ContactSection from "../components/Sections/ContactSection";

const OperatingCountries = () => {
    const heroContent = {
        headline: "Our Operating Countries"
    }
    
    const operatingCountriesData = {
        title: "Countries We Operate in South Asian Region",
        description: "AMET Education's Kathmandu office proudly serves as the strategic regional headquarters for South Asia, operating as the central hub for our comprehensive education consultancy and migration services across the region's key countries. From our base in Nepal's capital, we bridge global educational opportunities with South Asian aspirations, offering tailored guidance that respects and understands the unique cultural, academic, and economic contexts of each nation we serve.",
        
        countries: [
            {
                id: "nepal",
                name: "Nepal",
                flag: homeAssets.nepal_flag,
                image: operatingCountriesAssets.nepal_thumbnail,
                description: "As our home base in Kathmandu, we provide comprehensive study abroad counseling for Nepalese students with specialized support for Australian and Canadian education pathways, financial documentation, and pre-departure orientation."
            },
            // {
            //     id: "india",
            //     name: "India",
            //     flag: homeAssets.india_flag,
            //     image: operatingCountriesAssets.india_thumbnail,
            //     description: "Serving major cities across India, we specialize in engineering, IT, and healthcare pathways with IELTS/PTE coaching centers and corporate university partnerships for Indian students."
            // },
            // {
            //     id: "bangladesh",
            //     name: "Bangladesh",
            //     flag: homeAssets.bangladesh_flag,
            //     image: operatingCountriesAssets.bangladesh_thumbnail,
            //     description: "Providing targeted support for Bangladeshi scholarship applicants and healthcare professionals, with specialized guidance for students from Dhaka, Chittagong, and across Bangladesh."
            // },
            // {
            //     id: "sri-lanka",
            //     name: "Sri Lanka",
            //     flag: homeAssets.srilanka_flag,
            //     image: operatingCountriesAssets.srilanka_thumbnail,
            //     description: "Specialized support for Sri Lankan students in healthcare, tourism, and engineering fields, serving students from Colombo, Kandy, and across the island nation."
            // }
        ]
    };
    return (
        <>
            <Helmet>
                <title>Countries We Serve | Study Abroad Destinations</title>

                <meta
                    name="description"
                    content="Discover the countries we operate in for study abroad and migration including Australia and New Zealand with expert local support."
                />
            </Helmet>
            <main>
                <Hero heading={heroContent.headline} backgroundImage={operatingCountriesAssets.operating_countries_hero} />

                <section className="w-full py-10">
                    <div className="max-w-6xl mx-auto">
                        <PrimaryHeading text={operatingCountriesData.title} />
                        <div className="mb-16">
                            <p className="mx-5 mb-10">
                                {operatingCountriesData.description}
                            </p>

                            <div className="space-y-8 lg:space-y-12">
                                {operatingCountriesData.countries.map((country, index) => (
                                    <div 
                                        key={index}
                                        className={`group flex flex-col lg:flex-row items-center gap-8 lg:gap-12 p-6 lg:p-8 rounded-3xl bg-white hover:bg-gray-50/50 transition-all duration-300 ${
                                        index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                        }`}
                                    >
                                        <div className="w-full lg:w-1/2">
                                            <div 
                                                className="relative h-64 overflow-hidden rounded-md shadow-lg lg:h-80"
                                            >
                                                <div 
                                                    className="absolute inset-0 transition-transform duration-700 bg-center bg-cover group-hover:scale-110"
                                                    style={{ backgroundImage: `url(${country.image})` }}
                                                />
                                                <div className="absolute p-3 top-4 right-4">
                                                    <img src={country.flag} alt="" className="w-5" />
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="relative w-full pl-4 border-l-4 border-primary-color lg:w-1/2">
                                            <h3 className="relative mb-4 text-2xl font-bold w-fit lg:text-3xl">
                                                {country.name}
                                            </h3>
                                            <p className="text-base leading-relaxed">
                                                {country.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <ContactSection background={"dark"} />
            </main>
        </>
    )
}

export default OperatingCountries;