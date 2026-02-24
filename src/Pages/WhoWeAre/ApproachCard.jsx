// import React from 'react';
// import { motion } from 'framer-motion';
// import { LuMonitorCog } from "react-icons/lu";

// const approachData = [
//   { title: 'Corporate Readiness', description: 'Build communication, collaboration, and confidence along with technical skills.', Icon: LuMonitorCog },
//   { title: 'Real-World Projects', description: 'Work on projects that mirror actual industry challenges.', Icon: LuMonitorCog },
//   { title: 'Mentorship', description: 'Get guided by experienced professionals from the IT industry.', Icon: LuMonitorCog },
//   { title: 'Hands-On Learning', description: 'Learn by doing, not just theory.', Icon: LuMonitorCog },
// ];

// const TiltedApproachCard = ({ title, description, Icon }) => {
//   const cardRadius = "rounded-2xl";
//   const orangeRed = "bg-orange-600";
//   const tiltAngle = "md:rotate-6 rotate-10";

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
//   };

//   return (
//     <motion.div
//       className="p-2 h-full"
//       variants={cardVariants}
//       whileHover={{ scale: 1.05, y: -10 }}
//       transition={{ type: "spring", stiffness: 300, damping: 20 }}
//     >
//       <div className="relative w-full h-full transform -translate-x-2 sm:-translate-x-3">
//         {/* Tilted Background */}
//         <div
//           className={`absolute top-0 right-0 w-full h-full ${orangeRed} ${cardRadius} z-0 transform ${tiltAngle} opacity-90`}
//           style={{ marginTop: '-8px', marginRight: '-12px' }}
//         ></div>

//         {/* Foreground Card */}
//         <div
//           className={`relative z-10 w-full max-w-[150px] sm:max-w-[180px] md:max-w-none p-2 sm:p-3 md:p-5 bg-white shadow-gray-400 shadow-2xl ${cardRadius} h-full flex flex-col`}
//         >
//           <div className="flex justify-center">
//             <Icon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-orange-600" />
//           </div>

//           <div className="text-center mb-1 mt-2 md:mt-4 pl-2 pr-2">
//             <h3 className="text-sm md:text-lg lg:text-xl font-semibold text-gray-900 leading-tight">
//               {title}
//             </h3>
//           </div>

//           <p className="text-[11px] md:leading-[24px] sm:text-sm md:text-[18px] lg:text-[18px] text-center text-gray-600 ">
//             {description}
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const OurApproach = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2, delayChildren: 0.1 }
//     }
//   };

//   return (
//     <section className="w-full z-50 bg-white shadow-md px-[5vw] md:px-[5vw] lg:px-[9vw]">
//       <div className="max-w-[1440px] w-[95%] md:w-[90%] lg:w-full mx-auto py-8">
//         <h2 className="text-2xl sm:text-3xl md:text-[48px] lg:text-[54px] font-semibold text-black mb-8 flex items-center justify-center md:mb-14 px-4 md:px-0">
//           Our Approach
//         </h2>

//         <motion.div
//           className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 sm:gap-8 md:gap-8 lg:gap-4"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {approachData.map((item, index) => (
//             <TiltedApproachCard key={index} {...item} />
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default OurApproach;


// import React from 'react';
// import { LuMonitorCog } from "react-icons/lu";

// const approachData = [
//   { title: 'Corporate Readiness', description: 'Build communication, collaboration, and confidence along with technical skills.', Icon: LuMonitorCog },
//   { title: 'Real-World Projects', description: 'Work on projects that mirror actual industry challenges.', Icon: LuMonitorCog },
//   { title: 'Mentorship', description: 'Get guided by experienced professionals from the IT industry.', Icon: LuMonitorCog },
//   { title: 'Hands-On Learning', description: 'Learn by doing, not just theory.', Icon: LuMonitorCog },
// ];

// const TiltedApproachCard = ({ title, description, Icon }) => {
//   const cardRadius = "rounded-2xl";

//   return (
//     <div className="p-2 h-full group">
//       <div className="relative w-full h-full cursor-pointer">
//         {/* Tilted Background */}
//         <div
//           className={`absolute top-0 right-0 w-full h-full bg-orange-600 ${cardRadius} z-0 transform transition-transform duration-500 group-hover:rotate-6`}
//           style={{ marginTop: '-6px', marginRight: '-8px', opacity: 0.9 }}
//         ></div>

//         {/* Foreground Card */}
//         <div
//           className={`relative z-10 w-full max-w-[150px] sm:max-w-[180px] md:max-w-none p-2 sm:p-3 md:p-5 bg-white shadow-md group-hover:shadow-2xl ${cardRadius} h-full flex flex-col transition-all duration-500 transform group-hover:-translate-y-3 group-hover:scale-105`}
//         >
//           <div className="flex justify-center">
//             <Icon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-orange-600 transition-transform duration-500 group-hover:scale-110" />
//           </div>

//           <div className="text-center mb-1 mt-2 md:mt-4">
//             <h3 className="text-sm md:text-base lg:text-xl font-medium text-gray-900 leading-tight">
//               {title}
//             </h3>
//           </div>

//           <p className="text-[11px] sm:text-sm md:text-base lg:text-md text-center text-gray-600 leading-relaxed">
//             {description}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const OurApproach = () => {
//   return (
//     <section className="w-full z-50 bg-white shadow-md px-[5vw] md:px-[5vw] lg:px-[9vw]">
//       <div className="max-w-[1440px] w-[95%] md:w-[90%] lg:w-full mx-auto py-8">
//         {/* Heading */}
//         <h2 className="text-2xl sm:text-3xl md:text-[48px] lg:text-[54px] font-semibold text-black mb-8 flex items-center justify-center md:mb-14 px-4 md:px-0">
//           Our Approach
//         </h2>

//         {/* Cards Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 sm:gap-8 md:gap-8 lg:gap-4">
//           {approachData.map((item, index) => (
//             <TiltedApproachCard key={index} {...item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OurApproach;














// import React from 'react';
// import { motion } from 'framer-motion';
// import { LuMonitorCog } from "react-icons/lu";

// const approachData = [
//   { title: 'Corporate Readiness', description: 'Build communication, confidence along with technical skills.', Icon: LuMonitorCog },
//   { title: 'Real-World Projects', description: 'Work on projects that mirror actual industry challenges.', Icon: LuMonitorCog },
//   { title: 'Mentorship', description: 'Get guided by experienced professionals from the IT industry.', Icon: LuMonitorCog },
//   { title: 'Hands-On Learning', description: 'Learn by doing, not just theory.', Icon: LuMonitorCog },
// ];

// const TiltedApproachCard = ({ title, description, Icon }) => {
//   const cardRadius = "rounded-2xl";
//   const orangeRed = "bg-orange-600";
//   const tiltAngle = "md:rotate-6 rotate-10";

//   const cardVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
//   };

//   return (
//     <motion.div
//       className="p-2 h-full"
//       variants={cardVariants}
//       whileHover={{ scale: 1.05, y: -10 }}
//       transition={{ type: "spring", stiffness: 300, damping: 20 }}
//     >
//       <div className="relative w-full h-full transform -translate-x-2 sm:-translate-x-3">
//         {/* Tilted Background */}
//         <div
//           className={`absolute top-0 right-0 w-full h-full ${orangeRed} ${cardRadius} z-0 transform ${tiltAngle} opacity-90`}
//           style={{ marginTop: '-8px', marginRight: '-12px' }}
//         ></div>

//         {/* Foreground Card */}
//         <div
//           className={`relative z-10 w-full max-w-[150px] sm:max-w-[180px] md:max-w-none p-2 sm:p-3 md:p-5 bg-white shadow-gray-200 shadow-2xl ${cardRadius} h-full flex flex-col`}
//         >
//           <div className="flex justify-center">
//             <Icon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-orange-600 mt-4" />
//           </div>

//           <div className="text-center mb-1 mt-2 md:mt-4 pl-2 pr-2">
//             <h3 className="text-sm md:text-lg lg:text-xl font-semibold text-gray-900 leading-tight">
//               {title}
//             </h3>
//           </div>

//           <p className="text-[11.06px] md:leading-[24px] sm:text-sm md:text-[18px] lg:text-[18px] text-center text-gray-600 ">
//             {description}
//           </p>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// const OurApproach = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2, delayChildren: 0.1 }
//     }
//   };

//   return (
//     <section className="w-full z-50 bg-white px-2 md:px-12 lg:px-[135px]">
//       <div className="max-w-[1440px] w-[95%] md:w-[90%] lg:w-full mx-auto py-8 lg:py-16">
//         <h2 className="text-[24px] leading-[40px] md:text-[44px] md:leading-[40px] lg:text-[54px] font-semibold text-black mb-8 flex items-center justify-center md:mb-14 px-4 md:px-0">
//           Our Approach
//         </h2>

//         <motion.div
//           className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-items-center gap-6 sm:gap-8 md:gap-8 lg:gap-4"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//         >
//           {approachData.map((item, index) => (
//             <TiltedApproachCard key={index} {...item} />
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default OurApproach;


import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LuMonitorCog } from "react-icons/lu";
import { GoProjectRoadmap } from "react-icons/go";
import { TfiBag } from "react-icons/tfi";

const approachData = [
  { title: 'Hands-On Learning', description: 'Learn by doing, not just theory.', Icon: LuMonitorCog },
  { title: 'Real-World Projects', description: 'Work on projects that mirror actual industry challenges.', Icon: TfiBag },
  { title: 'Mentorship', description: 'Get guided by experienced professionals from the IT industry.', Icon: GoProjectRoadmap },
  { title: 'Corporate Readiness', description: 'Build communication, confidence along with technical skills.', Icon: LuMonitorCog },
];

const TiltedApproachCard = ({ title, description, Icon }) => {
  const [active, setActive] = useState(false);
  const cardRadius = "rounded-2xl";
  const orangeRed = "bg-orange-600";

  // card entry animation
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  // mobile tap toggle
  const handleTap = () => {
    setActive(true);
    setTimeout(() => setActive(false), 400); // reset after animation
  };

  return (
    <motion.div
      className="relative p-2 h-full cursor-pointer touch-manipulation"
      variants={cardVariants}
      whileHover={{ scale: 1.05, y: -10 }}
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
      onClick={handleTap} // mobile tap trigger
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        mass: 0.8,
      }}
    >
      <div className="relative w-full h-full transform -translate-x-2 sm:-translate-x-3">
        {/* Orange Tilted Background */}
        <motion.div
          animate={{
            rotate: active ? -4 : 6,
            opacity: active ? 0.8 : 0.9,
            y: active ? -4 : 0,
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className={`absolute top-0 right-0 w-full h-full ${orangeRed} ${cardRadius} z-0`}
          style={{
            transformOrigin: "center",
            marginTop: "-8px",
            marginRight: "-12px",
          }}
        ></motion.div>

        {/* Foreground White Card */}
        <div
          className={`relative z-10 w-full max-w-[150px] sm:max-w-[180px] md:max-w-none p-2 sm:p-3 md:p-5 bg-white shadow-gray-200 shadow-2xl ${cardRadius} h-full flex flex-col transition-transform duration-300`}
        >
          <div className="flex justify-center">
            <Icon className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-orange-600 mt-4" />
          </div>

          <div className="text-center mb-1 mt-2 md:mt-4 px-2">
            <h3 className="text-sm md:text-lg xl:text-xl font-semibold text-gray-900 leading-tight">
              {title}
            </h3>
          </div>

          <p className="text-[11px] sm:text-sm md:text-[18px] text-center text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const OurApproach = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  return (
    <section className="w-full z-50 bg-white px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-8 xl:py-16">
        <h2 className="text-[24px] leading-[40px] md:text-[44px] xl:text-[54px] font-semibold text-black mb-8 flex items-center justify-center md:mb-14 px-4 md:px-0">
          Our Approach
        </h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 justify-items-center gap-6 sm:gap-8 md:gap-8 xl:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {approachData.map((item, index) => (
            <TiltedApproachCard key={index} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default OurApproach;
