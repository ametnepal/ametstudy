import { eventsAssets } from "../assets/assets";
import Hero from "../components/Hero";

const Events = () => {
    return (
        <div>
            <Hero heading={"Events"} backgroundImage={eventsAssets.events_hero} />
        </div>
    )
}

export default Events;