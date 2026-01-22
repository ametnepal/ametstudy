import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";

const Policy = () => {
    return (
        <>
            <Helmet>
                <title>Privacy Policy | Student Data Protection</title>

                <meta
                    name="description"
                    content="View our privacy policy explaining how we collect, use, and protect personal information for study abroad consultation services."
                />
            </Helmet>
            <main>
                <Hero heading={"Privacy Policy"} />
            </main>
        </>
    )
}

export default Policy;