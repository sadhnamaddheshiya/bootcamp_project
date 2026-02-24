import React from 'react';
import TestimonialCard from "./Testimonial";
import MissionVission from "./MissionVission";
import Founders from "./Founders";
import OurApproach from "./ApproachCard";
const WhoWeAre = () => {
  return (
    <>
    <section className="px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="flex flex-col items-center text-center max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-8 xl:py-16 mt-6 xl:mt-0 lg:mt-0 md:mt-0">
        <h2 className="text-[24px] md:text-[44px] lg:text-[54px] lg:leading-[65px] font-semibold text-[#222222] lg:mb-6 mb-4">
          Transforming Fresh Talent into Corporate-Ready Professionals
        </h2>

        <p className="text-[#707070] lg:text-[18px] lg:leading-[24px] md:text-[18px] md:leading-[24px] text-[12px] leading-[15.78px] lg:mb-6 mb-4 xl:w-[1019px]">
          <span className="text-[#707070] font-semibold">BuildUp Bootcamp </span>was created to bridge the gap between classroom learning and real corporate
           expectations faced by today’s aspiring software developers. Every year, thousands of passionate
            graduates enter the job market with knowledge, ambition, and dreams — yet many struggle to secure
             opportunities because they lack real-world experience.
        </p>
        <p className="text-[#707070] font-semibold lg:text-[18px] lg:leading-[24px] md:text-[18px] md:leading-[24px] text-[12px] leading-[15.78px] xl:w-[1019px] mb-4">
          At BuildUp Bootcamp, we’re changing that.
        </p>

        <p className="text-[#707070] lg:text-[18px] lg:leading-[24px] md:text-[18px] md:leading-[24px] text-[12px] leading-[15.78px] xl:w-[900px] mb-4">
          As <span className="text-[#707070] font-semibold"> India’s 1st Pre-Employment Corporate Training Program for Aspiring Software Developers, </span>
          we provide a complete <span className="text-[#707070] font-semibold">corporate simulation</span> that prepares students to perform like professionals 
          before their first job even begins.
        </p>
        <p className="text-[#707070] font-semibold lg:text-[18px] lg:leading-[24px] md:text-[18px] md:leading-[24px] text-[12px] leading-[15.78px] xl:w-[1019px]">
          Real Projects. Real Teams. Real Experience.
        </p>

      </div>
    </section>
      <MissionVission />
      <OurApproach />
      <Founders />
      <TestimonialCard />
    </>
  );
};

export default WhoWeAre;