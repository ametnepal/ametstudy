import { Helmet } from "react-helmet-async";
import { eventsAssets } from "../assets/assets";
import Hero from "../components/Hero";
import PrimaryHeading from "../components/PrimaryHeading";

const Events = () => {
    const heroContent = {
        heading: "Events"
    }

    const events = [
        
    ]

    return (
        <>
            <Helmet>
                <title>Study Abroad Events & Seminars | Education Consultancy</title>

                <meta
                    name="description"
                    content="Join our education seminars and study abroad events for Australia and New Zealand. Meet experts and get free counseling sessions."
                />
            </Helmet>
            
            <main>
                <Hero heading={heroContent.heading} backgroundImage={eventsAssets.events_hero} />

                <section className="w-full py-10">
                    <div className="relative max-w-6xl min-h-screen mx-auto">
                        <PrimaryHeading text={"Upcoming Events"} />

                        <div className="flex items-center justify-center min-h-[calc(100vh-150px)]"> 
                            {/* Adjust 150px based on your heading height */}
                            {
                                events.length == 0 ? (
                                    <div className="text-center">
                                    <h3 className="mb-2 text-xl font-semibold text-gray-700">
                                        There are no ongoing events.
                                    </h3>
                                    <p className="text-gray-500">
                                        Please check back later for updates.
                                    </p>
                                    </div>
                                ) : (
                                    events.map((event, index) => (
                                    <div key={index}>
                                        {/* Your event content */}
                                    </div>
                                    ))
                                )
                            }
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}

export default Events;