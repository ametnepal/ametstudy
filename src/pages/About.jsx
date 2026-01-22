import { Link } from "react-router-dom";
import { aboutAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import ContactSection from "../components/Sections/ContactSection";
import { Helmet } from "react-helmet-async";

const About = () => {
    const heroContent = {
        headline: "AMET Education & Migration - South Asia Regional Office",
        subheadline: "Three Decades of Excellence in International Education guiding 85,000+ Students to Top Universities abroad",
    }

    const storySection = {
        title: "Our Regional Presence",
        content: "AMET Study operates as the South Asia Regional Office headquartered in Kathmandu, Nepal. With over 32 years of experience in the region, we have established ourselves as the trusted education partner for students across South Asia. While our parent company, AMET Education & Migration, is based in Australia, our Kathmandu office functions as the central hub for all South Asian operations. This strategic location allows us to provide localized support while leveraging international expertise and networks. We bring comprehensive education consultancy services to students in South Asia, offering end-to-end guidance from initial counseling to post-arrival support. Our team specializes in working with students from Nepal, India, Bangladesh, and Sri Lanka, understanding their unique academic backgrounds and aspirations. Our track record speaks for itself: 85,000+ students successfully placed, 98% visa success rate, and partnerships with 500+ universities worldwide. These achievements are a testament to our commitment to excellence in serving the South Asian student community. The Kathmandu office not only handles student counseling but also manages university partnerships, organizes education fairs, conducts test preparation programs, and provides visa documentation support specifically tailored for South Asian requirements. As we continue to grow our presence in South Asia, our mission remains clear: to make quality international education accessible and achievable for every student in the region, backed by the expertise and resources of both our local team in Kathmandu and our global network through AMET Australia.",
    }

    const whyChooseAMET = {
        title: "Why Choose AMET Education?",
        subtitle: "Your Questions, Our Answers",
        
        faqs: [
            {
                question: "What makes AMET different from other education consultancies?",
                answer: "AMET combines 32+ years of international education expertise from Australia with deep local understanding through our South Asia Regional Office in Kathmandu. We offer personalized, end-to-end support with a proven track record of 85,000+ successful placements."
            },
            {
                question: "How does your Kathmandu office benefit South Asian students?",
                answer: "Our Kathmandu-based team understands regional education systems, handles local documentation, provides face-to-face counseling, and offers support in local languages – all while leveraging our global Australian network and expertise."
            },
            {
                question: "What is AMET's success rate with visa applications?",
                answer: "We maintain a 98% visa success rate through meticulous document preparation, personalized interview coaching, and staying updated on changing immigration regulations across all major study destinations."
            },
            {
                question: "How extensive is your university partnership network?",
                answer: "We have direct partnerships with 500+ universities worldwide, including top institutions in Australia, Canada, UK, USA, and New Zealand, often providing our students with exclusive scholarships and admission pathways."
            },
            {
                question: "What ongoing support do you provide after admission?",
                answer: "Our support continues with pre-departure briefings, accommodation assistance, airport pickup coordination, and ongoing guidance throughout your studies. We're committed to your success from application to graduation and beyond."
            }
        ]
    };

    return (
        <>
            <Helmet>
                <title>About Us | Trusted Study Abroad & Migration Consultants</title>

                <meta
                    name="description"
                    content="Learn about our experienced education consultants helping students study in Australia and New Zealand with ethical guidance and proven success."
                />
            </Helmet>
            
            <main>
                <Hero heading={heroContent.headline} subheading={heroContent.subheadline} backgroundImage={aboutAssets.about_hero} />

                <section className="w-full py-10 bg-white">
                    <div className="container max-w-6xl px-4 mx-auto">
                        
                        <PrimaryHeading text={storySection.title} className="mb-10" />
                        
                        {/* <div className="mb-10 prose prose-lg">
                            <p className="mb-6">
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
                            </p>
                        </div> */}

                        <div className="mb-10 prose prose-lg">
                            <p className="mb-6">
                                <strong>AMET Study</strong> is the <strong>official Nepal branch of AMET Education & Migration</strong>, headquartered in Australia. With more than <strong>32 years of industry experience</strong>, our Australian parent organization has built a strong reputation for delivering trusted international education and migration services. From our Kathmandu office, we proudly support Nepali students in accessing world-class study opportunities abroad, offering expert guidance on course selection, university admissions, and visa processes with the same integrity and professionalism that define AMET in Australia.
                            </p>
                            
                            <p className="mb-6">
                                We deliver comprehensive <strong>education consultancy services</strong> to
                                <strong> students throughout Nepal</strong>, offering complete guidance from career
                                counseling and course selection to university admissions, visa processing, and
                                pre-departure preparation. Our counselors understand the Nepali education system and
                                the aspirations of students from diverse academic backgrounds.
                            </p>
                            
                            <p className="mb-6">
                                Our results reflect our commitment to quality:
                                <strong> 85,000+ students successfully placed</strong>,
                                <strong> a 95% visa success rate</strong>, and active collaborations with
                                <strong> over 100 universities worldwide</strong>. These milestones highlight our
                                dedication to helping Nepali students achieve their international education goals.
                            </p>
                            
                            <p className="mb-6">
                                The <strong>Kathmandu office</strong> provides personalized counseling, manages
                                university partnerships, organizes education fairs across Nepal, conducts test
                                preparation programs, and offers visa documentation support tailored specifically to
                                Nepali student requirements.
                            </p>
                            
                            <p>
                                As we continue to support students across <strong>Nepal</strong>, our mission remains
                                clear: to make quality international education accessible, transparent, and achievable
                                for every Nepali student—backed by our experienced local team in
                                <strong> Kathmandu</strong> and the global strength of
                                <strong> AMET Australia</strong>.
                            </p>
                        </div>

                        {/* <button className="mx-auto mt-5">
                            <Link to="/book-meeting" className="px-6 py-3 text-lg font-medium bg-yellow-500 rounded-sm hover:opacity-80 text-secondary-color">
                                Book A Free Consultation
                            </Link>
                        </button> */}
                        
                        <div className="sr-only" aria-hidden="true">
                            <p>AMET Education Kathmandu Nepal South Asia Regional Office Study Abroad Consultancy</p>
                            <p>Education Consultancy Nepal India Bangladesh Sri Lanka Study Abroad Services</p>
                            <p>AMET Education & Migration Australia Parent Company Kathmandu Office Since 1991</p>
                        </div>
                    </div>
                </section>

                <section className="w-full py-10 bg-dark-section">
                    <div className="max-w-6xl px-4 mx-auto">
                        <PrimaryHeading text={whyChooseAMET.title} />
                        <p className="max-w-3xl mx-auto mb-16 text-sm text-center md:text-lg">{whyChooseAMET.subtitle}</p>
                        
                        <div className="space-y-5">
                            {whyChooseAMET.faqs.map((item, index) => (
                                <div key={index} className="py-4 pl-5 border-l-4 border-primary-color bg-white/5">
                                    <h2 className="flex items-center mb-2 text-lg font-semibold">
                                        <span className="mr-3 text-primary-color">Q.</span>
                                        {item.question}
                                    </h2>
                                    <p className="ml-8">
                                        <span className="mr-2 text-primary-color">A.</span>
                                        {item.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <ContactSection />
            </main>
        </>
    )
}

export default About;