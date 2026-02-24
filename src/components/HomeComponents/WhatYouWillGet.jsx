import React, { useState } from "react";
import {
  ComputerDesktopIcon,
  FolderOpenIcon,
  UserGroupIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";

const cards = [
  {
    id: 1,
    title: "Technical Skills\nTraining",
    desc: "Master industry-relevant programming languages, frameworks, and tools.",
    icon: ComputerDesktopIcon,
  },
  {
    id: 2,
    title: "Real-World Project\nExperience",
    desc: "Work on projects that simulate actual corporate challenges.",
    icon: FolderOpenIcon,
  },
  {
    id: 3,
    title: "Soft Skills\nDevelopment",
    desc: "Build confidence in communication, teamwork, and problem-solving.",
    icon: AcademicCapIcon,
  },
  {
    id: 4,
    title: "Mentorship &\nGuidance",
    desc: "Learn from industry experts who guide you step-by-step.",
    icon: UserGroupIcon,
  },
];

const WhatYouWillGet = () => {
  const [active, setActive] = useState(2);
  const [hovered, setHovered] = useState(null);

  return (
    <section className="w-full flex  justify-center py-10 md:py-14 lg:py-12">
      {/*  Consistent container padding like other sections */}
      <div className="w-full mx-auto px-5 sm:px-8 md:px-10 lg:px-[135px]">
        {/* Heading */}
        <h2
          className="
            font-poppins text-center text-black font-bold
            text-[24px] leading-[40px]
            md:font-semibold md:text-[54px]  md:leading-[130%]
            mb-8 md:mb-12
          "
        >
          What You’ll Get
        </h2>

        {/* Cards Container */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full">
          {cards.map((card) => {
            const isHovered = hovered === card.id;
            const isActive = active === card.id && hovered === null;
            const Icon = card.icon;

            const cardClasses =
              isHovered || isActive
                ? "bg-orange-600 text-white border-transparent"
                : "bg-white text-gray-900 border-gray-300";

            return (
              <div
                key={card.id}
                onClick={() => setActive(card.id)}
                onMouseEnter={() => setHovered(card.id)}
                onMouseLeave={() => setHovered(null)}
                className={`relative rounded-xl border shadow-md cursor-pointer transition-all duration-300
                  min-h-[250px] sm:min-h-[280px] lg:min-h-[300px]
                  flex flex-col justify-end p-4 md:p-6 text-left ${cardClasses}`}
              >
                {/* Top Right Icon */}
                <div className="absolute top-4 right-4 border rounded p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 25 25"
                    strokeWidth="2"
                    stroke="currentColor"
                    className="w-5 h-5 md:w-6 md:h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 16l8-8m0 0H9m7 0v7"
                    />
                  </svg>
                </div>

                {/* Icon */}
                <div
                  className={`mb-3 transition-colors duration-300 ${
                    isHovered || isActive ? "text-white" : "text-gray-900"
                  }`}
                >
                  <Icon className="h-8 md:h-10 lg:h-12" />
                </div>

                {/* Title */}
                <h3
                  className={`whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                    ${isHovered || isActive ? "text-white" : "text-gray-900"}`}
                >
                  {card.title}
                </h3>

                {/* Divider */}
                <div
                  className={`h-[1px] w-full mt-2 ${
                    isHovered || isActive ? "bg-white" : "bg-gray-400"
                  }`}
                ></div>

                {/* Description */}
                <p
                  className={`text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px]
                    leading-tight mt-2 opacity-90
                    ${isHovered || isActive ? "text-white" : "text-gray-700"}`}
                >
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatYouWillGet;
