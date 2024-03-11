"use client"
import Swiper from "../Swiper";
export default function CollaborationCarousel() {
    return (
        <div className="flex flex-col gap-6 text-center">
            <div className="flex flex-col">
                <h2 className="text-[32px] text-blue text-medium">
                    OUR COLLABORATION
                </h2>
            </div>

            {/* TODO: Add Swiper here */}
            <Swiper items={[]} />

        </div>
    );
}