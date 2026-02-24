import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  LightBulbIcon,
  RocketLaunchIcon,
  UsersIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";
// import LearnerShowcase from "../HomeComponents/LearnerShowcase";

const features = [
  {
    icon: <LightBulbIcon className="h-10 md:h-12 lg:h-14 text-orange-600" />,
    title: "Real-World",
    subtitle: "Projects Experience",
  },
  {
    icon: <UsersIcon className="h-10 md:h-12 lg:h-14 text-orange-600" />,
    title: "Mentorship",
    subtitle: "From Industry Experts",
  },
  {
    icon: <RocketLaunchIcon className="h-10 md:h-12 lg:h-14 text-orange-600" />,
    title: "Become Expert",
    subtitle: "In Technical & Soft Skills",
  },
  {
    icon: (
      <BuildingOffice2Icon className="h-10 md:h-12 lg:h-14 text-orange-600" />
    ),
    title: "Corporate Mindset",
    subtitle: "Before Your First Job",
  },
];

const FeatureHighlights = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
  }, []);

  return (
    <section className="w-full flex justify-center py-10 bg-transparent">
      <div
        className="
        w-full mx-auto relative rounded-xl 
        px-5 sm:px-8 md:px-12 lg:px-[135px] 
        py-8 sm:py-10 lg:py-14 
        bg-white
        overflow-hidden
      "
      >
        {/* Shadow Glow */}
        <div className="absolute inset-0 rounded-xl z-[-1] shadow-[0px_40px_70px_-5px_rgba(255,125,50,0.45)]" />

        {/* Features grid */}
        <div className="flex flex-wrap justify-center md:justify-between gap-y-8 md:gap-y-0 bg-white py-6 rounded-lg">
          {features.map((feature, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="
                w-1/2 md:w-1/4 
                flex flex-col items-center text-center 
                px-2 sm:px-4 md:px-6 
                relative
              "
            >
              {feature.icon}
              <h3 className="mt-3 md:mt-4 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-black leading-snug">
                {feature.title}
              </h3>

              <p className="text-sm sm:text-base md:text-lg text-black mt-1">
                {feature.subtitle}
              </p>

              {/* Divider (desktop only) */}
              {index !== features.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 h-16 border-r border-gray-400/40" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* <LearnerShowcase /> */}
    </section>
  );
};

export default FeatureHighlights;
