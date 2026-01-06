import { meetingAssets } from "../assets/assets";
import Hero from "../components/Hero";

const BookMeeting = () => {
    return (
        <div>
            <Hero heading={"Book A Meeting"} backgroundImage={meetingAssets.meeting_hero} />
        </div>
    )
}

export default BookMeeting;