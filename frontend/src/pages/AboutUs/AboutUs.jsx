import React from "react";
import Hero from "./Hero1";
import { AboutIntro, MissionVisionSection } from "./AboutInfo";
import LeadershipSection from "./LeadershipSection";

export default function About() {
    return (
        <div className="bg-[#FAF7F2] text-[#1F1E1C] font-body overflow-x-hidden min-h-screen">

            {/* SEO Headings - Visually Hidden */}
            <div className="sr-only">
                <h1>
                    About Devprath Constructions LLP – Real Estate Developer in Nagpur
                </h1>
                <h2>
                    Building Trust Through Quality Construction
                </h2>
            </div>

            <Hero />
            <AboutIntro />
            <LeadershipSection />
            <MissionVisionSection />

        </div>
    );
}