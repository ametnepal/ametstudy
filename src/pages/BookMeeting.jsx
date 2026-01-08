import { meetingAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";

const BookMeeting = () => {
    return (
        <div>
            <Hero heading={"Book A Meeting"} backgroundImage={meetingAssets.meeting_hero} />
            
            <section className="py-12 md:py-16">
                <div className="container max-w-6xl px-4 mx-auto">
                    <div className="flex flex-col gap-10 lg:flex-col lg:gap-16">
                        
                        <div className="">
                            {/* <h2 className="mb-6 text-3xl font-bold text-gray-800 md:text-4xl">
                                Schedule Your Free Consultation
                            </h2> */}
                            <PrimaryHeading text={"Schedule Your Free Consultation"} />
                            <p className="mb-8 text-lg text-gray-600">
                                Speak directly with one of our education and migration experts. Choose a time that works for you, and we'll call you to discuss your goals and how we can help.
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
                                                <span className="text-lg font-bold text-white sm:text-xl">2</span>
                                            </div>
                                        </div>
                                        
                                        <div className="flex-1 min-w-0">
                                            <h4 className="mb-1.5 sm:mb-2 text-lg sm:text-xl font-bold text-gray-800">
                                                Provide Your Details
                                            </h4>
                                            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                                                Tell us a bit about yourself and what you'd like to discuss.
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
                            
                            <div className="p-4 text-sm text-gray-500 border border-gray-200 rounded-sm bg-gray-50">
                                <p>
                                    AMET uses the contact information you provide to help schedule your free counselling session. You may unsubscribe anytime. Please refer to our privacy policy for information on how to unsubscribe.
                                </p>
                            </div>
                        </div>
                        
                        <div className="">
                            <div className="h-full p-6 bg-white border border-gray-200 rounded-sm shadow-lg md:p-8">
                                <h3 className="mb-2 text-2xl font-bold text-gray-800">Select a Date & Time</h3>
                                <p className="mb-6 text-gray-500">Please choose your preferred time zone.</p>
                                
                                <div className="text-center bg-gray-100 border-2 border-gray-300 border-dashed rounded-sm">
                                    {/* <!-- Calendly inline widget begin --> */}
                                    <div className="h-[700px] min-w-full calendly-inline-widget" data-url="https://calendly.com/ametnepal?primary_color=bc232b"></div>
                                    <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
                                    {/* <!-- Calendly inline widget end --> */}
                                </div>
                                
                                <div className="pt-8 mt-8 border-t border-gray-200">
                                    <h4 className="mb-2 font-bold text-gray-700">Prefer to schedule another way?</h4>
                                    <p className="text-gray-600">
                                        Email us at <a href="mailto:nepal@amet.com.au" className="text-primary-color hover:underline">nepal@amet.com.au</a> or call <span className="font-semibold text-primary-color">+977-9855053942 | +977-1-4580660</span>.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default BookMeeting;