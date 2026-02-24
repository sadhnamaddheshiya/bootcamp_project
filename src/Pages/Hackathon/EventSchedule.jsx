// import React from 'react';

// // --- Placeholder Icons (These remain the same) ---
// const CheckCircleIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//   </svg>
// );
// const RocketIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75H13.5zm-3 0V6.75a4.5 4.5 0 10-9 0v3.75h9zM10.5 13.5V21a4.5 4.5 0 11-9 0v-7.5h9zm3 0V21a4.5 4.5 0 109 0v-7.5h-9z" />
//   </svg>
// );
// const CodeIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
//   </svg>
// );
// const CoffeeCupIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-9c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z" />
//   </svg>
// );
// const UsersIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M17 20v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M7 10a3 3 0 11-6 0 3 3 0 016 0zm10 0a3 3 0 11-6 0 3 3 0 016 0z" />
//   </svg>
// );
// const LightBulbIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 10.5v6M9 10.5a3 3 0 116 0M3 4.5v15a2 2 0 002 2h14a2 2 0 002-2V4.5M3 4.5C3 3.395 3.895 2.5 5 2.5h14c1.105 0 2 .895 2 2v15c0 1.105-.895 2-2 2H5c-1.105 0-2-.895-2-2V4.5z" />
//   </svg>
// );
// const DesktopIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9.75 17m.000 0v-6.75C9.75 8.364 8.636 7.25 7.25 7.25S4.75 8.364 4.75 9.75v6.75m-3-1.5h18v-7.5c0-1.243-.889-2.25-2-2.25h-14c-1.111 0-2 1.007-2 2.25v7.5zM12 17.25h-3" />
//   </svg>
// );
// const TargetIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm0-6v2m-6 6H4m8 8v2m6-6h2M6.34 6.34l-1.41-1.41M17.66 6.34l1.41-1.41M6.34 17.66l-1.41 1.41M17.66 17.66l1.41 1.41" />
//   </svg>
// );
// const TrophyIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//     <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//     <path strokeLinecap="round" strokeLinejoin="round" d="M17.293 17.293A8.001 8.001 0 0112 20a8 8 0 01-5.293-2.707L3 14V6h18v8l-3.707 3.293z" />
//   </svg>
// );


// const EventSchedule = () => {
//   const events = [
//     { time: '9:00 AM', title: 'Registration & Check-in', icon: <CheckCircleIcon /> },
//     { time: '10:00 AM', title: 'Opening Ceremony', icon: <RocketIcon /> },
//     { time: '10:30 AM', title: 'Hacking Begins!', icon: <CodeIcon /> },
//     { time: '1:00 PM', title: 'Lunch Break', icon: <CoffeeCupIcon /> },
//     { time: '7:00 PM', title: 'Dinner & Networking', icon: <UsersIcon /> },
//     { time: '12:00 AM', title: 'Midnight Snacks', icon: <LightBulbIcon /> },
//     { time: '9:30 AM', title: 'Final Submissions', icon: <DesktopIcon /> },
//     { time: '10:00 AM', title: 'Presentations Begin', icon: <TargetIcon /> },
//     { time: '12:00 PM', title: 'Awards Ceremony', icon: <TrophyIcon /> },
//   ];

//   const headingGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-[#9A40FD] to-[#FF7A00]';
//   const iconBgGradient = 'bg-gradient-to-br from-[#FF9248] to-[#A55EE7]';

//   return (
//     // Replaced fixed width with w-full and added responsive padding
//     <section className="w-full bg-gray-50 py-16 sm:py-20">
//       <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        
//         {/* Responsive heading */}
//         <h2 className={`text-4xl md:text-5xl font-extrabold ${headingGradient}`}>
//           Event Schedule
//         </h2>
        
//         {/* Responsive paragraph */}
//         <p className="mt-4 text-base sm:text-lg text-gray-600">
//           24 hours of non-stop innovation
//         </p>

//         {/* Schedule Items Container */}
//         <div className="mt-12 space-y-6">
//           {events.map((event, index) => (
//             <div
//               key={index}
//               className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center text-left transition-transform duration-300 hover:scale-105"
//             >
//               <div
//                 className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${iconBgGradient} mr-4 flex-shrink-0`}
//               >
//                 {event.icon}
//               </div>

//               <div className="flex flex-col items-start">
//                 <p className="text-sm text-gray-500 flex items-center">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//                     <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                   {event.time}
//                 </p>
//                 {/* Responsive text for the title */}
//                 <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mt-1">
//                   {event.title}
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EventSchedule;







import React from 'react';

// --- Placeholder Icons (These remain the same) ---
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const RocketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 119 0v3.75H13.5zm-3 0V6.75a4.5 4.5 0 10-9 0v3.75h9zM10.5 13.5V21a4.5 4.5 0 11-9 0v-7.5h9zm3 0V21a4.5 4.5 0 109 0v-7.5h-9z" />
  </svg>
);
const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);
const CoffeeCupIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm0-9c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z" />
  </svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M7 10a3 3 0 11-6 0 3 3 0 016 0zm10 0a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const LightBulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 10.5v6M9 10.5a3 3 0 116 0M3 4.5v15a2 2 0 002 2h14a2 2 0 002-2V4.5M3 4.5C3 3.395 3.895 2.5 5 2.5h14c1.105 0 2 .895 2 2v15c0 1.105-.895 2-2 2H5c-1.105 0-2-.895-2-2V4.5z" />
  </svg>
);
const DesktopIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9.75 17m.000 0v-6.75C9.75 8.364 8.636 7.25 7.25 7.25S4.75 8.364 4.75 9.75v6.75m-3-1.5h18v-7.5c0-1.243-.889-2.25-2-2.25h-14c-1.111 0-2 1.007-2 2.25v7.5zM12 17.25h-3" />
  </svg>
);
const TargetIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm0-6v2m-6 6H4m8 8v2m6-6h2M6.34 6.34l-1.41-1.41M17.66 6.34l1.41-1.41M6.34 17.66l-1.41 1.41M17.66 17.66l1.41 1.41" />
  </svg>
);
const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.293 17.293A8.001 8.001 0 0112 20a8 8 0 01-5.293-2.707L3 14V6h18v8l-3.707 3.293z" />
  </svg>
);


const EventSchedule = () => {
  const events = [
    { time: '9:00 AM', title: 'Registration & Check-in', icon: <CheckCircleIcon /> },
    { time: '10:00 AM', title: 'Opening Ceremony', icon: <RocketIcon /> },
    { time: '10:30 AM', title: 'Hacking Begins!', icon: <CodeIcon /> },
    { time: '1:00 PM', title: 'Lunch Break', icon: <CoffeeCupIcon /> },
    { time: '7:00 PM', title: 'Dinner & Networking', icon: <UsersIcon /> },
    { time: '12:00 AM', title: 'Midnight Snacks', icon: <LightBulbIcon /> },
    { time: '9:30 AM', title: 'Final Submissions', icon: <DesktopIcon /> },
    { time: '10:00 AM', title: 'Presentations Begin', icon: <TargetIcon /> },
    { time: '12:00 PM', title: 'Awards Ceremony', icon: <TrophyIcon /> },
  ];

  const headingGradient = 'bg-clip-text text-transparent bg-gradient-to-r from-[#FA6708] to-[#612B8D]';
  const iconBgGradient = 'bg-gradient-to-br from-[#FA6708] to-[#782B8D]';

  return (
    <section className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
      {/* --- CHANGE IS HERE --- */}
      {/* Increased max-width from 2xl to 3xl for a wider desktop layout */}
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-12 xl:py-16 text-center">
        
        <h2 className={`mt-8 text-center text-4xl md:text-5xl xl:text-[54px] xl:leading-[52px] font-semibold bg-clip-text text-transparent ${headingGradient}`}>
          Event Schedule
        </h2>
        
        <p className="text-sm md:text-base lg:text-base text-center text-gray-700 xl:text-[18px] xl:leading-[26px] xl:w-[736px] mx-auto">
          24 hours of non-stop innovation
        </p>

        <div className="mt-[32px] space-y-6 xl:w-[972px] mx-auto">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center text-left transition-transform duration-300 hover:scale-105"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${iconBgGradient} mr-4 flex-shrink-0`}
              >
                {event.icon}
              </div>

              <div className="flex flex-col items-start">
                <p className="text-sm md:text-sm lg:text-base xl:text-[18px] xl:leading-[26px] font-semibold text-[#782B8D] flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {event.time}
                </p>
                <h3 className="text-base md:text-base lg:text-base xl:text-[24px] xl:leading-[26px] font-medium text-gray-700 mt-1">
                  {event.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventSchedule;