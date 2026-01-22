import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";

const TermsAndConditions = () => {
    return (
        <>
            <Helmet>
                <title>Terms and Conditions | Education Consultancy Policies</title>

                <meta
                    name="description"
                    content="Read our terms and conditions regarding services, applications, payments, and student responsibilities for study abroad programs."
                />
            </Helmet>
            <main>
                <Hero heading={"Terms and Conditions"} />
            </main>
        </>
    )
}

export default TermsAndConditions;