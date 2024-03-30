import Link from "next/link";
import { getActivities } from "../../utils/rest/activities/GetActivities";
import CustomSwiper from "./CustomSwiper";

export default async function ActivityCarousel() {
    const activities = await getActivities();
    
    const items = [
        {
            imageUrl: "https://media.wired.com/photos/59a459d3b345f64511c5e3d4/master/pass/MemeLoveTriangle_297886754.jpg",
            title: "Activity Title",
            description: "Activity Description"
        },
        {
            imageUrl: "https://e3.365dm.com/19/09/1600x900/skynews-drew-scanlon-blinking-white-guy_4786055.jpg?20190925134801",
            title: "Activity Title",
            description: "Activity Description"
        }
    ]
    return (
        <div className="flex flex-col gap-6 text-start">
            <div className="flex justify-between">
                <h2 className="text-[32px] text-blue text-medium">
                    ACTIVITY SPOTLIGHTS
                </h2>
                <Link href={"/activities"} className="text-blue text-[21px] text-medium">
                    SEE ALL
                </Link>
            </div>

            {/* TODO: Add Swiper here */}
            <CustomSwiper items={items}/>

        </div>
    );
}