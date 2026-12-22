import React from 'react';
import HeroSection from './sections/HeroSection';
import FloorPlanExplorerSection from './sections/FloorPlanExplorerSection';
import AmenitiesCarouselSection from './sections/AmenitiesCarouselSection';
import CuratedGallerySection from './sections/CuratedGallerySection';
import { FinalContactSection } from '../../components/common/FinalContactSection';
import CompletedProjectsSection from "./sections/CompletedProjectsSection";
import Rera from "./sections/Rera";
import { getSEOData } from "../../data/seoData.js";
export default function Project() {
  const seo = getSEOData("/project/mangalmurti-residency");
  return (
    <div
      id="ongoing-project"
      className="bg-[#FAF7F2] text-[#1F1E1C] font-body overflow-x-clip min-h-screen"
    >

      {/* SEO Headings - Visually Hidden */}
      <div className="sr-only">
        <h1>
          {seo?.h1}
        </h1>

        <h2>
          {seo?.h2}
        </h2>
      </div>

      {/* 1. FULLSCREEN ARCHITECTURAL HERO */}
      <HeroSection />

      {/* 2. TABBED FLOOR PLAN / UNIT CONFIGURATION EXPLORER */}
      <FloorPlanExplorerSection />

      {/* 3. HORIZONTAL-SCROLL AMENITIES CAROUSEL */}
      <AmenitiesCarouselSection />

      {/* 4. CURATED ARCHITECTURAL GALLERY */}
      <CuratedGallerySection />

      <CompletedProjectsSection />

      <Rera />

      {/* 5. SITE VISIT & CONSULTATION BANNER */}
      <FinalContactSection
        headingLead="Plan Your Visit to"
        headingAccent="Mangalmurti Residency."
        headingBreak
        description="Visit the site to explore 2 & 3 BHK residences, review floor layouts in detail, and experience the construction quality firsthand. Our team is here to assist you."
        buttons={[
          { to: "/contact#site-walkthrough", label: "BOOK A SITE VISIT" },
          { to: "/contact#contact-map", label: "VISIT OFFICE" },
        ]}
        footer="MahaRERA Registration No. P50500045698 · Devprath Construction LLP"
      />
    </div>
  );
}