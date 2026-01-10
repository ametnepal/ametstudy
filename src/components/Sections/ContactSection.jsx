import { memo, useState } from "react"
import PrimaryHeading from "../PrimaryHeading"
import { Mail, MapPin, Phone } from "lucide-react"
import { TailSpin } from "react-loader-spinner";

const ContactSection = ({ background }) => {
    const [form, setForm] = useState({ name: "", email: "", countryCode: "+977", phone: "", nationality: "", message: "" });
    const [isDisabled, setIsDisabled] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsDisabled(true);

        try {
            const res = await fetch("https://ametstudy.com/contact.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            
            alert("Message Sent Successfully!")
        }
        catch (err) {
            alert("There was a problem! Please try again later.")
        }
        
        setIsDisabled(false);
    };

    return (
        <section className={`w-full py-10 ${background == "dark" && "bg-dark-section"} md:py-14`}>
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
                            
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        name="name"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-color"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        name="email"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-color"
                                        required
                                    />
                                </div>

                                <div className="relative">
                                    <div className="absolute top-0 bottom-0 left-0 flex items-center pl-3">
                                        <select name="countryCode" onChange={handleChange} defaultValue="+977" className="h-full text-gray-600 bg-transparent border-0 focus:outline-none">
                                            <option value="+977">+977</option>
                                            {/* <option value="+91">+91</option>
                                            <option value="+880">+880</option>
                                            <option value="+94">+94</option>
                                            <option value="+1">+1</option> */}
                                        </select>
                                        <span className="mx-2 text-gray-400">|</span>
                                    </div>
                                    
                                    <input
                                        type="tel"
                                        placeholder="Phone Number"
                                        name="phone"
                                        onChange={handleChange}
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
                                        onChange={handleChange}
                                        defaultValue=""
                                        name="nationality"
                                    >
                                        <option value="" disabled hidden>Select Nationality</option>
                                        <option value="Nepal">Nepal</option>
                                        {/* <option value="India">India</option>
                                        <option value="Bangladesh">Bangladesh</option>
                                        <option value="Sri Lanka">Sri Lanka</option> */}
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
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-primary-color"
                                        required
                                        name="message"
                                    ></textarea>
                                </div>
                                
                                <button
                                    type="submit"
                                    className="w-full py-3.5 bg-primary-color text-white font-bold rounded-sm hover:bg-red-700 transition-colors duration-300 disabled:bg-primary-color/50 disabled:cursor-not-allowed"
                                    disabled={isDisabled}
                                >
                                    {
                                        isDisabled ? <TailSpin
                                                        visible={true}
                                                        height="30"
                                                        width="30"
                                                        color="#fff"
                                                        ariaLabel="tail-spin-loading"
                                                        radius="1"
                                                        wrapperStyle={{}}
                                                        wrapperClass="flex items-center justify-center"
                                                    />

                                                    : "Send Message"
                                    }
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
                                    <a href="mailto:nepal@ametstudy.com.au" className="flex items-center gap-2 text-gray-700 hover:text-primary-color">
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
    )
}

export default memo(ContactSection)