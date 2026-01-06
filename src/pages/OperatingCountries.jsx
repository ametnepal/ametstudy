import { operatingCountriesAssets } from "../assets/assets";
import Hero from "../components/Hero";

const OperatingCountries = () => {
    return (
        <div>
            <Hero heading={"Operating Countries"} backgroundImage={operatingCountriesAssets.operating_countries_hero} />
        </div>
    )
}

export default OperatingCountries;