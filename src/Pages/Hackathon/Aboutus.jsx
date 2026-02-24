import React from 'react';
import { CiTrophy } from "react-icons/ci";
// --- Icons (No changes needed) ---
const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-1/2 w-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

// const TrophyIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-1/2 w-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//     <path strokeLinecap="round" strokeLinejoin="round" d="M17.293 17.293A8.001 8.001 0 0112 20a8 8 0 01-5.293-2.707L3 14V6h18v8l-3.707 3.293z" />
//   </svg>
// );

// --- Gradient Utilities (No changes needed) ---
const codeIconBgGradient = 'bg-gradient-to-br from-[#E5582E] to-[#782B8D]';
const prizeIconBgGradient = 'bg-gradient-to-br from-[#FA6708] to-[#782B8D]';
const mainHeadingGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-[#FA6708] to-[#612B8D]';
const prizeHeadingGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-[#FA6708] to-[#612B8D]';

// --- FeatureCard Component ---
// This is now perfectly synced with PrizeCard for mobile/tablet view
const FeatureCard = ({ title, description, icon, gradient }) => (
  <div className="bg-white p-3 pt-12 pb-8 md:pt-16 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center transition duration-300 hover:shadow-2xl hover:-translate-y-2 relative">
    <div
      className={`w-16 h-16 rounded-xl flex items-center justify-center text-white ${gradient} absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-lg`}
    >
      {icon}
    </div>
    {/* --- CHANGE IS HERE --- */}
    {/* Now uses font-bold and text-lg on mobile, just like PrizeCard */}
    <h2 className=" text-lg md:text-lg lg:text-xl xl:text-[24px] xl:leading-[26px] font-semibold">{title}</h2>
    {/* --- AND HERE --- */}
    {/* Now uses text-sm on mobile, just like PrizeCard */}
    <p className="mt-2 text-sm md:text-sm lg:text-base xl:text-[18px] xl:leading-[26px] text-gray-600 text-center">{description}</p>
  </div>
);

// --- PrizeCard Component ---
// This component's styles are the reference for mobile view
const PrizeCard = ({ rank, gradient }) => (
  <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center text-center transition duration-300 hover:shadow-2xl hover:-translate-y-2 relative">
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 text-white ${gradient}`}>
      <CiTrophy />
    </div>
    <h3 className="mt-2 text-lg md:text-lg lg:text-xl xl:text-[24px] xl:leading-[26px] font-semibold">{rank}</h3>
    <p className="mt-2 text-sm md:text-sm lg:text-base xl:text-[18px] xl:leading-[26px] text-gray-600 text-center">Lorem ipsum dolor sit amet</p>
  </div>
);

// --- Main Aboutus Component ---
const Aboutus = () => {
  const features = [
    { title: 'Build & Ship', description: 'Turn your ideas into reality within 24 hours of focused development time.', icon: <CodeIcon /> },
    { title: 'Network & Learn', description: 'Connect with industry experts, mentors, and fellow innovators.', icon: <CodeIcon /> },
    { title: 'Win & Grow', description: 'Compete for $10,500+ in prizes and gain recognition.', icon: <CodeIcon /> },
  ];

  const prizes = [
    { rank: '1st Place' },
    { rank: '2nd Place' },
    { rank: '3rd Place' },
    { rank: 'Best AI Project' },
  ];

  return (
    <div id="aboutus" className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <section className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-6 xl:py-16">
        <h1 className={` mt-8 text-4xl md:text-5xl xl:text-[54px] xl:leading-[58px] font-semibold text-center ${mainHeadingGradient}`}>
          What is BuildUp Bootcamp?
        </h1>
        <p className="mt-[8px] text-sm md:text-base lg:text-base text-center text-gray-700 xl:text-[18px] xl:leading-[26px] xl:w-[736px] mx-auto">
          A 24-hour innovation marathon where developers, designers, and entrepreneurs come together to build amazing projects, learn new skills, and compete for incredible prizes.
        </p>
        <div className="mt-18 xl:mt-34 grid grid-cols-1 md:grid-cols-3 xl:gap-2 gap-16 mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              gradient={codeIconBgGradient}
            />
          ))}
        </div>

        <h2 className={`mt-18 xl:mt-22 text-center text-4xl md:text-5xl xl:text-[54px] xl:leading-[58px] font-semibold ${prizeHeadingGradient}`}>
          Amazing Prizes
        </h2>
        <p className="text-sm md:text-base lg:text-base text-center text-gray-700 xl:text-[18px] xl:leading-[26px] xl:w-[736px] mx-auto">
          Over $10,500 in prizes for the best projects
        </p>
        <div className="mt-[32px] grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto">
          {prizes.map((prize, index) => (
            <PrizeCard
              key={index}
              rank={prize.rank}
              gradient={prizeIconBgGradient}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Aboutus;