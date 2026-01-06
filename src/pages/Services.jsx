import { servicesAssets } from "../assets/assets";
import Hero from "../components/Hero";

const Services = () => {
    return (
        <div>
            <Hero heading={"Our Services"} backgroundImage={servicesAssets.services_hero} />
        </div>
    )
}

export default Services;