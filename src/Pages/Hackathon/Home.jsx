import React, { useState } from 'react';
import Header from "./Header";
import Aboutus from "./Aboutus";
import EventSchedule from "./EventSchedule";
import FAQ from "./FAQ";
import ReadyToBuild from "./ReadyToBuild";

import RegistrationModal from "./Register";

// --- Icon Components (No changes needed) ---
const CalendarIcon = ({ colorClass }) => (
  <svg className={`w-5 h-5 ${colorClass}`} fill="currentColor" viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>
);
const LocationIcon = ({ colorClass }) => (
  <svg className={`w-5 h-5 ${colorClass}`} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
);
const ParticipantsIcon = ({ colorClass }) => (
  <svg className={`w-5 h-5 ${colorClass}`} fill="currentColor" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.03-1 .09v2.41c.38.07.71.12 1 .12 2.33 0 7-1.17 7-3.5V19h-3v-2.5c0-.98-.26-1.92-.72-2.73z"/></svg>
);




const BuildUpBootcamp = () => {
  const iconTextColor = 'text-gray-600';
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header />
      
      {/* Hero Section Container */}
      <main id="home"
        className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]"
        style={{
          background: 'linear-gradient(111.7deg, rgba(255, 107, 0, 0.3) 0%, rgba(120, 43, 141, 0.3) 50%, rgba(255, 107, 0, 0.3) 75%, rgba(120, 43, 141, 0.3) 100%)',
          backgroundColor: '#f8f4f2',
        }}
      >
        {/* Main Hero Content - No more absolute positioning. Uses padding for spacing. */}
        <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-8 xl:py-28 flex flex-col items-center justify-center text-center">
          
          <div 
            className="py-2 px-6 mb-8 rounded-full text-white font-semibold text-sm shadow-md"
            style={{ background: 'linear-gradient(270deg, #FF6B00 0%, #782B8D 100%)', opacity: 0.9 }}
          >
            January 25-26, 2025
          </div>
          
          {/* Responsive Title: Text size changes with screen size */}
          <h1 className="font-extrabold text-6xl lg:text-[96px] lg:leading-[98px] xl:text-[96px] xl:leading-[98px] xl-w-[853px] tracking-tight text-center">
            <span className="text-[#782B8D]">The </span>
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #983A6C 0%, #B9494B 50%, #FA6708 100%)', filter: 'brightness(1.1)' }}>BuildUp</span>
            <br />
            <span className="text-[#782B8D]">Code </span>
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #983A6C 0%, #B9494B 50%, #FA6708 100%)', filter: 'brightness(1.1)' }}>Challenge</span>
          </h1>
          <br/>
          {/* Responsive Description */}
          <p className=" xl:w-[852px] text-base md:text-lg lg:text-lg text-center text-black font-medium xl:text-[24px] xl:leading-[40px] mx-auto">
            Join 500+ innovators for 24 hours of coding, collaboration, and creativity at the ultimate hackathon experience.
          </p>
          {/* Responsive Details Section */}
<div className="mt-10 flex flex-wrap justify-center items-center gap-y-4 gap-x-8 max-w-[593px] mx-auto">
  {/* Calendar */}
  <div className="flex items-center space-x-2 font-medium sm:w-1/2 md:w-1/2 lg:w-auto justify-center lg:justify-start">
    <CalendarIcon colorClass="text-[#782B8D]" />
    <span className={`${iconTextColor} text-sm md:text-base lg:text-base xl:text-[18px] xl:leading-[24px]`}>
      Oct 20-2025
    </span>
  </div>

  {/* Location */}
  <div className="flex items-center space-x-2 font-medium sm:w-1/2 md:w-1/2 lg:w-auto justify-center lg:justify-start">
    <LocationIcon colorClass="text-[#FA6708]" />
    <span className={`${iconTextColor} text-sm md:text-base lg:text-base xl:text-[18px] xl:leading-[24px]`}>
      Place Name
    </span>
  </div>

  {/* Participants */}
  <div className="flex items-center space-x-2 font-medium w-full md:w-full lg:w-auto justify-center lg:justify-start">
    <ParticipantsIcon colorClass="text-[#782B8D]" />
    <span className={`${iconTextColor} text-sm md:text-base lg:text-base xl:text-[18px] xl:leading-[24px]`}>
      500+ Participants
    </span>
  </div>
</div>

          {/* Responsive Buttons: Stacks vertically on mobile */}
          {/* <div className="mt-10 w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4">
            <button 
              className="w-full sm:w-auto py-3 px-8 text-lg font-semibold text-white rounded-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(270deg, #E5582E 0%, #782B8D 100%)' }}
            >
              Register For Free
            </button> */}
            {/* Buttons */}
          <div className="mt-16 w-full xl-w-[446px] xl-gap-[22px] sm:w-auto flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)} // Toggles the popup
              className=" sm:w-auto py-3 px-8 text-lg font-medium text-white rounded-lg shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(270deg, #E5582E 0%, #782B8D 100%)' }}
            >
              Register For Free
            </button>
            
            <a 
              href="#schedule"
              className=" sm:w-auto xl:w-[212px] py-3 px-8 text-lg font-medium text-gray-700 bg-white rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              View Schedule
            </a>
          </div>
        </div>
      </main>


{/* 📋 Registration Modal/Popup - RENDERED HERE */}
      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />


      {/* Other sections with IDs for scrolling */}
      <section id="aboutus">
        <Aboutus />
      </section>
      <section id="schedule">
        <EventSchedule />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      
      <ReadyToBuild />
    </>
  );
};

export default BuildUpBootcamp;