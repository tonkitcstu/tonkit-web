"use client"
import Link from "next/link";
import Swiper from "../Swiper";
export default function ResearchCarousel() {
    return (
        <div className="flex flex-col gap-6 text-start">
            <div className="flex justify-between">
                <h2 className="text-[32px] text-blue text-medium">
                    CURRENT RESEARCH
                </h2>
                <Link href={"/activities"} className="text-blue text-[21px] text-medium">
                    SEE ALL
                </Link>
            </div>

            {/* TODO: Add Swiper here */}
            <Swiper items={[]} />

        </div>
    );
}