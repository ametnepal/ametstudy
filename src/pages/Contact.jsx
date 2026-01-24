import { Mail, MapPin, Phone } from "lucide-react";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import { contactAssets } from "../assets/assets";
import { Link } from "react-router-dom";
import ContactSection from "../components/Sections/ContactSection";
import { Helmet } from "react-helmet-async";

const Contact = () => {
    return (
        <>
            <Helmet>
                <title>Contact Us | Study Abroad & Visa Consultants in Nepal</title>

                <meta
                    name="description"
                    content="Contact our expert education consultants for study abroad guidance, visa assistance, and admissions support for Australia and New Zealand."
                />
            </Helmet>
            
            <main>
                <Hero heading={"Let’s Talk — Book Your Free Consultation"} subheading={"Not sure where to start? Book a free consultation with our team and let us help you plan your abroad journey."} backgroundImage={contactAssets.contact_hero}>
                    <button className="mt-5">
                        <Link rel="canonical" to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                            Book A Free Consultation
                        </Link>
                    </button>
                </Hero>

                <ContactSection />
            </main>
        </>
    )
}

export default Contact;