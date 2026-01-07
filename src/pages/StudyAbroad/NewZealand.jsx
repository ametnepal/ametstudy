import { newzealandAssets } from "../../assets/assets";
import Hero from "../../components/Hero";

const NewZealand = () => {
    return (
        <div>
            <Hero heading={"Study In New Zealand"} backgroundImage={newzealandAssets.newzealand_hero} />
        </div>
    )
}

export default NewZealand;