import React, { useState } from 'react';

import RegistrationModal from "./Register";

const ReadyToBuild = () => {
  const ctaBackground = "bg-gradient-to-tr from-[#782B8D] via-[#B9494B] to-[#FA6708]";
  const buttonTextColor = "text-[#E5582E]";
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
    <section
      id="ready-to-build" 
      // The main container is now full-width with responsive vertical padding
      className={`${ctaBackground} bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px] flex items-center justify-center`}
    >
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-12 xl:py-24 text-center flex flex-col items-center gap-6 md:gap-8">
        
        {/* Responsive Heading: Scales from 4xl on mobile up to your 60px size on desktop */}
        <h2 className="xl:w-[842px] text-center text-5xl leading-[54px] md:text-5xl xl:text-[60px] xl:leading-[64px] font-bold text-white">
          Ready to Build Something Amazing?
        </h2>

        {/* Responsive Subtext: Scales from lg on mobile up to your 24px on desktop */}
        <p className=" xl:w-[842px] text-base md:text-lg lg:text-lg text-center text-white xl:text-[24px] xl:leading-[32px] mx-auto">
          Join us for an unforgettable 24 hours of innovation, collaboration, and fun. Limited spots available!
        </p>

        {/* Responsive CTA Button: Full-width on mobile, auto-width on larger screens */}
        <button
          className={` w-[248px] px-8 py-3 bg-white ${buttonTextColor}
            text-center text-base md:text-base lg:text-base xl:text-[16.79px] xl:leading-[28.21px]
             font-medium rounded-lg
            transition duration-300 transform
            hover:-translate-y-1 hover:shadow-2xl
            focus:outline-none focus:ring-4 focus:ring-white/50`}
            onClick={() => setIsModalOpen(true)} // Toggles the popup
        >
          Register Now for Free
        </button>

        {/* Responsive Deadline Text */}
        <p className="text-base md:text-base lg:text-base text-center xl:text-[18px] xl:leading-[24px] text-white opacity-90">
          Registration closes January 20, 2025. Don’t miss out!
        </p>
      </div>
      

    </section>
        {/* 📋 Registration Modal/Popup - RENDERED HERE */}
      <RegistrationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      </>
  );
};



export default ReadyToBuild;