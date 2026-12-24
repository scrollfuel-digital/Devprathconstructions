import React from "react";
import Hero from "./Hero1";
import { AboutIntro, MissionVisionSection } from "./AboutInfo";
import LeadershipSection from "./LeadershipSection";
import RecognitionTeamSection from "./RecognitionTeamSection";
import { getSEOData } from "../../data/seoData.js";
export default function About() {
    const seo = getSEOData("/about-us");
    return (
        <div className="bg-[#FAF7F2] text-[#1F1E1C] font-body overflow-x-hidden min-h-screen">

            {/* SEO Headings - Visually Hidden */}
            <div className="sr-only">
                <h1>{seo?.h1}</h1>
                <h2>{seo?.h2}</h2>
            </div>

            <Hero />
            <AboutIntro />
            {/* <VisionarySection /> */}
            <LeadershipSection />
            <RecognitionTeamSection />
            <MissionVisionSection />

        </div>
    );
}