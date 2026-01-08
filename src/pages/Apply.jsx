import { applyNowAssets } from "../assets/assets";
import Hero from "../components/Hero";

const Apply = () => {
    return (
        <div>
            <Hero heading={"Apply Now"} backgroundImage={applyNowAssets.apply_hero} />
        </div>
    )
}

export default Apply;