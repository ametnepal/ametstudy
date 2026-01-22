import { TailSpin } from "react-loader-spinner";
import { meetingAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";
import { useState } from "react";
import { Helmet } from "react-helmet-async";

const BookMeeting = () => {
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        countryCode: "_977",
        phone: "",
        country: "",
        studyDestination: "",
        consultationPurpose: ""
    });
    const [isDisabled, setIsDisabled] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.country.trim()) newErrors.country = "Country is required";
        if (!formData.studyDestination.trim()) newErrors.studyDestination = "Study destination is required";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsDisabled(true);
        
        if (validateForm()) {
            
            try {
                const res = await fetch("https://ametstudy.com/book-meeting.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
                
                alert("Thank You! We've received your information.")

                setTimeout(() => {
                    document.getElementById("booking-section")?.scrollIntoView({ 
                        behavior: "smooth",
                        block: "start"
                    });
                }, 100);
            }
            catch (err) {
                alert("There was a problem! Please try again later.")
            }
            setIsFormSubmitted(true);
            setIsDisabled(false)
            
            // Scroll to booking section
        }
    };

    return (
        <>
            <Helmet>
                <title>Book Free Counseling Session | Study Abroad Experts</title>

                <meta
                    name="description"
                    content="Schedule a free consultation with our study abroad advisors to discuss universities, visas, scholarships, and career pathways."
                />
            </Helmet>
            
            <main>
                <Hero heading={"Book A Meeting"} backgroundImage={meetingAssets.meeting_hero} />
            
                <section className="py-12 md:py-16">
                    <div className="container max-w-6xl px-4 mx-auto">
                        <div className="flex flex-col gap-10 lg:flex-col lg:gap-16">
                            
                            <div className="">
                                <PrimaryHeading text={"Schedule Your Free Consultation"} />
                                <p className="mb-8 text-lg text-gray-600">
                                    Speak directly with one of our education and migration experts. First, tell us a bit about your goals, then choose a time that works for you.
                                </p>
                                
                                <div className="mb-10 md:mb-12">
                                    <div className="space-y-5 sm:space-y-6 md:space-y-8">
                                        <div className="flex items-start gap-4 sm:gap-5">
                                            <div className="flex-shrink-0">
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full sm:w-12 sm:h-12 bg-primary-color">
                                                    <span className="text-lg font-bold text-white sm:text-xl">1</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <h4 className="mb-1.5 sm:mb-2 text-lg sm:text-xl font-bold text-gray-800">
                                                    Tell Us About Yourself
                                                </h4>
                                                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                                                    Fill out our quick form so we can better understand your needs.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 sm:gap-5">
                                            <div className="flex-shrink-0">
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full sm:w-12 sm:h-12 bg-primary-color">
                                                    <span className="text-lg font-bold text-white sm:text-xl">2</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <h4 className="mb-1.5 sm:mb-2 text-lg sm:text-xl font-bold text-gray-800">
                                                    Choose Your Time
                                                </h4>
                                                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                                                    Select an available slot from the calendar. Sessions are typically 30 minutes.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4 sm:gap-5">
                                            <div className="flex-shrink-0">
                                                <div className="flex items-center justify-center w-10 h-10 rounded-full sm:w-12 sm:h-12 bg-primary-color">
                                                    <span className="text-lg font-bold text-white sm:text-xl">3</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <h4 className="mb-1.5 sm:mb-2 text-lg sm:text-xl font-bold text-gray-800">
                                                    We'll Call You
                                                </h4>
                                                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                                                    At your chosen time, our consultant will give you a call on the number you provide.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Lead Capture Form */}
                                {!isFormSubmitted ? (
                                    <div className="p-6 mb-10 bg-white border border-gray-200 rounded-sm shadow-lg md:p-8">
                                        <h3 className="mb-6 text-2xl font-bold text-gray-800">
                                            Tell Us About Your Goals
                                        </h3>
                                        
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            <div className="grid gap-6 md:grid-cols-2">
                                                <div>
                                                    <label htmlFor="firstName" className="block mb-2 text-sm font-medium text-gray-700">
                                                        First Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="firstName"
                                                        name="firstName"
                                                        value={formData.firstName}
                                                        onChange={handleChange}
                                                        className={`w-full px-4 py-3 border ${errors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent`}
                                                        placeholder="John"
                                                    />
                                                    {errors.firstName && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                                                    )}
                                                </div>
                                                
                                                <div>
                                                    <label htmlFor="lastName" className="block mb-2 text-sm font-medium text-gray-700">
                                                        Last Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        id="lastName"
                                                        name="lastName"
                                                        value={formData.lastName}
                                                        onChange={handleChange}
                                                        className={`w-full px-4 py-3 border ${errors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent`}
                                                        placeholder="Doe"
                                                    />
                                                    {errors.lastName && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div className="grid gap-6 md:grid-cols-2">
                                                <div>
                                                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">
                                                        Email Address *
                                                    </label>
                                                    <input
                                                        type="email"
                                                        id="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent`}
                                                        placeholder="john@example.com"
                                                    />
                                                    {errors.email && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                                    )}
                                                </div>
                                                
                                                <div>
                                                    <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-700">
                                                        Phone Number *
                                                    </label>
                                                    <div className="relative w-full">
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
                                                    {errors.phone && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div className="grid gap-6 md:grid-cols-2">
                                                <div>
                                                    <label htmlFor="country" className="block mb-2 text-sm font-medium text-gray-700">
                                                        Current Country *
                                                    </label>
                                                    <select
                                                        id="country"
                                                        name="country"
                                                        value={formData.country}
                                                        onChange={handleChange}
                                                        className={`w-full px-4 py-3 border ${errors.country ? 'border-red-500' : 'border-gray-300'} rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent`}
                                                    >
                                                        <option value="">Select your country</option>
                                                        <option value="nepal">Nepal</option>
                                                        {/* <option value="india">India</option>
                                                        <option value="bangladesh">Bangladesh</option>
                                                        <option value="sri-lanka">Sri Lanka</option> */}
                                                        <option value="other">Other</option>
                                                    </select>
                                                    {errors.country && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                                                    )}
                                                </div>
                                                
                                                <div>
                                                    <label htmlFor="studyDestination" className="block mb-2 text-sm font-medium text-gray-700">
                                                        Preferred Study Destination *
                                                    </label>
                                                    <select
                                                        id="studyDestination"
                                                        name="studyDestination"
                                                        value={formData.studyDestination}
                                                        onChange={handleChange}
                                                        className={`w-full px-4 py-3 border ${errors.studyDestination ? 'border-red-500' : 'border-gray-300'} rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent`}
                                                    >
                                                        <option value="">Select destination</option>
                                                        <option value="australia">Australia</option>
                                                        {/* <option value="canada">Canada</option>
                                                        <option value="uk">United Kingdom</option>
                                                        <option value="usa">United States</option> */}
                                                        <option value="new-zealand">New Zealand</option>
                                                        {/* <option value="europe">Europe</option> */}
                                                        {/* <option value="other">Other</option> */}
                                                    </select>
                                                    {errors.studyDestination && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.studyDestination}</p>
                                                    )}
                                                </div>
                                            </div>
                                            
                                            <div>
                                                <label htmlFor="consultationPurpose" className="block mb-2 text-sm font-medium text-gray-700">
                                                    What would you like to discuss in the consultation?
                                                </label>
                                                <textarea
                                                    id="consultationPurpose"
                                                    name="consultationPurpose"
                                                    value={formData.consultationPurpose}
                                                    onChange={handleChange}
                                                    rows="3"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-primary-color focus:border-transparent"
                                                    placeholder="Tell us about your educational background, career goals, or any specific questions you have..."
                                                />
                                            </div>
                                            
                                            <div className="flex items-start">
                                                <div className="flex items-center h-5">
                                                    <input
                                                        id="consent"
                                                        name="consent"
                                                        type="checkbox"
                                                        required
                                                        className="w-4 h-4 border-gray-300 rounded cursor-pointer accent-primary-color text-primary-color focus:ring-primary-color"
                                                    />
                                                </div>
                                                <div className="ml-3 text-sm">
                                                    <label htmlFor="consent" className="font-medium text-gray-700">
                                                        I consent to AMET contacting me regarding educational and migration services *
                                                    </label>
                                                    <p className="mt-1 text-gray-500">
                                                        By submitting this form, you agree to our <a href="/privacy-policy" className="text-primary-color hover:underline">Privacy Policy</a> and <a href="/terms" className="text-primary-color hover:underline">Terms of Service</a>.
                                                    </p>
                                                </div>
                                            </div>
                                            
                                            <div>
                                                <button
                                                    type="submit"
                                                    className="w-full px-8 py-4 font-semibold text-white transition duration-300 rounded-sm bg-primary-color hover:bg-primary-color-dark focus:outline-none focus:ring-2 focus:ring-primary-color focus:ring-offset-2"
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

                                                                    : "Continue to Schedule Your Consultation"
                                                    }
                                                    
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                ) : (
                                    <div className="p-6 mb-10 border border-green-200 rounded-sm bg-green-50 md:p-8">
                                        <div className="flex items-center mb-4">
                                            <div className="flex items-center justify-center w-10 h-10 mr-4 bg-green-100 rounded-full">
                                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                </svg>
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-800">Thank You!</h3>
                                        </div>
                                        <p className="mb-4 text-gray-600">
                                            We've received your information. You can now schedule your consultation by selecting a date and time below.
                                        </p>
                                        <p className="text-gray-600">
                                            Our consultant will call you at the number you provided during your selected time slot.
                                        </p>
                                    </div>
                                )}
                                
                                <div className="p-4 text-sm text-gray-500 border border-gray-200 rounded-sm bg-gray-50">
                                    <p>
                                        AMET uses the contact information you provide to help schedule your free counselling session. You may unsubscribe anytime. Please refer to our privacy policy for information on how to unsubscribe.
                                    </p>
                                </div>
                            </div>
                            
                            {/* Booking Section - Only shown after form submission */}
                            {isFormSubmitted && (
                                <div id="booking-section" className="">
                                    <div className="h-full p-6 bg-white border border-gray-200 rounded-sm shadow-lg md:p-8">
                                        <h3 className="mb-2 text-2xl font-bold text-gray-800">Select a Date & Time</h3>
                                        <p className="mb-6 text-gray-500">Please choose your preferred time zone.</p>
                                        
                                        <div className="text-center bg-gray-100 border-2 border-gray-300 border-dashed rounded-sm">
                                            {/* Calendly inline widget begin */}
                                            <div className="h-[700px] min-w-full calendly-inline-widget" data-url="https://calendly.com/ametnepal?primary_color=bc232b"></div>
                                            <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
                                            {/* Calendly inline widget end */}
                                        </div>
                                        
                                        <div className="pt-8 mt-8 border-t border-gray-200">
                                            <h4 className="mb-2 font-bold text-gray-700">Prefer to schedule another way?</h4>
                                            <p className="text-gray-600">
                                                Email us at <a href="mailto:nepal@amet.com.au" className="text-primary-color hover:underline">nepal@amet.com.au</a> or call <span className="font-semibold text-primary-color">+977-9855053942 | +977-1-4580660</span>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default BookMeeting;