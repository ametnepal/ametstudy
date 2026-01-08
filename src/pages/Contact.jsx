import { Mail, MapPin, Phone } from "lucide-react";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import { contactAssets } from "../assets/assets";
import { Link } from "react-router-dom";
import ContactSection from "../components/Sections/ContactSection";

const Contact = () => {
    return (
        <div>
            <Hero heading={"Let’s Talk — Book Your Free Consultation"} subheading={"Not sure where to start? Book a free consultation with our team and let us help you plan your abroad journey."} backgroundImage={contactAssets.contact_hero}>
                <button className="mt-5">
                    <Link to="/book-meeting" className="px-6 py-3 text-lg font-medium rounded-sm bg-accent-color hover:opacity-80 text-secondary-color">
                        Book A Free Consultation
                    </Link>
                </button>
            </Hero>

            <ContactSection />
        </div>
    )
}

export default Contact;