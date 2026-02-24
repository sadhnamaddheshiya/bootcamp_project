
// // // // ComingSoon.js
// // // import React, { useState, useEffect } from "react";
// // // import { Link } from 'react-router-dom';

// // // const commingsoon = () => {
// // //   const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

// // //   // Countdown logic
// // //   useEffect(() => {
// // //     // Note: I've set the date 14 days from today (Oct 24, 2025)
// // //     // to match the "14 days" in your screenshot.
// // //     const targetDate = new Date("2025-11-08T00:00:00").getTime(); 

// // //     const interval = setInterval(() => {
// // //       const now = new Date().getTime();
// // //       const distance = targetDate - now;

// // //       if (distance < 0) {
// // //         clearInterval(interval);
// // //       } else {
// // //         setTimeLeft({
// // //           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
// // //           hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
// // //           minutes: Math.floor((distance / (1000 * 60)) % 60),
// // //           seconds: Math.floor((distance / 1000) % 60),
// // //         });
// // //       }
// // //     }, 1000);

// // //     return () => clearInterval(interval);
// // //   }, []);

// // //   // {* FIX 2: Define timeUnits array for easier mapping *}
// // //   const timeUnits = ["days", "hours", "minutes", "seconds"];

// // //   return (
// // //     // Added `relative` to allow absolute positioning of children
// // //     <div className="relative flex flex-col items-center justify-center text-center bg-gray-50 py-16 sm:py-20">
      
// // //       {/* {* FIX 1: Logo uncommented and positioned top-left *} */}
// // //       <div className="absolute top-8 left-8 flex items-center gap-2">
// // //             <Link to="/" className="h-16 w-auto"> 
// // //               <img 
// // //                 src="/images/mainlogo.png" 
// // //                 alt="BuildUp Bootcamp Logo" 
// // //                 // Image takes full height of the link container, preserves aspect ratio
// // //                 className="h-full w-auto object-contain" 
// // //               />
// // //             </Link>
// // //       </div>

// // //       {/* Coming Soon Text */}
// // //       <h1 className="text-5xl sm:text-7xl font-bold mb-4 bg-gradient-to-r from-[#FF6B00] to-[#782B8D] bg-clip-text text-transparent">
// // //         COMING SOON
// // //       </h1>

// // //       {/* Description */}
// // //       <p className="text-gray-600 max-w-lg mb-8">
// // //         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
// // //         tempor incididunt ut labore et dolore magna aliqua.
// // //       </p>

// // //       {/* Days left badge */}
// // //       <div className="flex items-center justify-center gap-2 px-6 py-2 rounded-full text-white font-medium text-sm sm:text-base mb-6"
// // //            style={{ background: "linear-gradient(90deg, #FF6B00 0%, #782B8D 100%)" }}>
// // //         <span>⏱️</span> DAYS LEFT BEFORE THE OPENING
// // //       </div>

// // //       {/* Countdown */}
// // //       {/* {* FIX 2: Added React.Fragment and colons (:) inside the map *} */}
// // //       <div className="bg-white shadow-lg rounded-xl py-6 px-8 flex items-center gap-4 justify-center text-center">
// // //         {timeUnits.map((unit, index) => (
// // //           <React.Fragment key={unit}>
// // //             <div>
// // //               <p className="text-2xl sm:text-4xl font-semibold text-[#FF6B00]">
// // //                 {timeLeft[unit].toString().padStart(2, "0")}
// // //               </p>
// // //               <p className="text-sm text-gray-600 uppercase tracking-wide">{unit}</p>
// // //             </div>
// // //             {/* Add a colon separator, but not after the last item */}
// // //             {index < timeUnits.length - 1 && (
// // //               <span className="text-2xl sm:text-4xl font-semibold text-[#FF6B00] pb-5 sm:pb-6">
// // //                 :
// // //               </span>
// // //             )}
// // //           </React.Fragment>
// // //         ))}
// // //       </div>

// // //       {/* {* FIX 3: Bottom Banner positioned at bottom of screen *} */}
// // //       <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#FF6B00] to-[#782B8D] py-4 text-white text-sm sm:text-base tracking-widest overflow-hidden whitespace-nowrap">
// // //         {/* Repeated text to ensure it fills the screen width */}
// // //         <span>COMING SOON | </span>
// // //         <span>COMING SOON | </span>
// // //         <span>COMING SOON | </span>
// // //         <span>COMING SOON | </span>
// // //         <span className="hidden sm:inline">COMING SOON | </span>
// // //         <span className="hidden lg:inline">COMING SOON | </span>
// // //         <span className="hidden lg:inline">COMING SOON | </span>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default commingsoon;






// // // ComingSoon.js
// // import React, { useState, useEffect } from "react";
// // import { Link } from 'react-router-dom';

// // const commingsoon = () => {
// //   const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

// //   // Countdown logic
// //   useEffect(() => {
// //     // Note: I've set the date 14 days from today (Oct 24, 2025)
// //     // to match the "14 days" in your screenshot.
// //     const targetDate = new Date("2025-11-08T00:00:00").getTime(); 

// //     const interval = setInterval(() => {
// //       const now = new Date().getTime();
// //       const distance = targetDate - now;

// //       if (distance < 0) {
// //         clearInterval(interval);
// //       } else {
// //         setTimeLeft({
// //           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
// //           hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
// //           minutes: Math.floor((distance / (1000 * 60)) % 60),
// //           seconds: Math.floor((distance / 1000) % 60),
// //         });
// //       }
// //     }, 1000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   // {* FIX 2: Define timeUnits array for easier mapping *}
// //   const timeUnits = ["days", "hours", "minutes", "seconds"];

// //   return (
// //     // Added `relative` to allow absolute positioning of children
// //     <div className="relative flex flex-col items-center justify-center text-center bg-gray-50 py-16 sm:py-20">
      
// //       {/* {* FIX 1: Logo uncommented and positioned top-left *} */}
// //       <div className="items absolute top-8 left-8 flex items-center gap-2">
// //             <Link to="/" className="h-16 w-auto"> 
// //               <img 
// //                 src="/images/mainlogo.png" 
// //                 alt="BuildUp Bootcamp Logo" 
// //                 // Image takes full height of the link container, preserves aspect ratio
// //                 className="h-full w-auto object-contain" 
// //               />
// //             </Link>
// //       </div>

// //       {/* Coming Soon Text */}
// //       <h1 className="mt-10 text-6xl md:text-7xl lg:text-8xl font-bold mb-4 bg-gradient-to-r from-[#FF6B00] to-[#782B8D] bg-clip-text text-transparent">
// //         COMING SOON
// //       </h1>

// //       {/* Description */}
// //       <p className="text-gray-600 max-w-lg mb-8">
// //         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
// //         tempor incididunt ut labore et dolore magna aliqua.
// //       </p>

// //       {/* Days left badge */}
// //       <div className="flex items-center justify-center gap-2 px-6 py-2 rounded-full text-white font-medium text-sm sm:text-base mb-6"
// //            style={{ background: "linear-gradient(90deg, #FF6B00 0%, #782B8D 100%)" }}>
// //         <span>⏱️</span> DAYS LEFT BEFORE THE OPENING
// //       </div>

// //       {/* Countdown */}
// //       {/* {* FIX 2: Added React.Fragment and colons (:) inside the map *} */}
// //       <div className="bg-white shadow-lg rounded-xl py-6 px-8 flex items-center gap-4 justify-center text-center">
// //         {timeUnits.map((unit, index) => (
// //           <React.Fragment key={unit}>
// //             <div>
// //               <p className="text-2xl sm:text-4xl font-semibold text-[#FF6B00]">
// //                 {timeLeft[unit].toString().padStart(2, "0")}
// //               </p>
// //               <p className="text-sm text-gray-600 uppercase tracking-wide">{unit}</p>
// //             </div>
// //             {/* Add a colon separator, but not after the last item */}
// //             {index < timeUnits.length - 1 && (
// //               <span className="text-2xl sm:text-4xl font-semibold text-[#FF6B00] pb-5 sm:pb-6">
// //                 :
// //               </span>
// //             )}
// //           </React.Fragment>
// //         ))}
// //       </div>

// //       {/* {* FIX 3: Bottom Banner positioned at bottom of screen *} */}
// //       <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#FF6B00] to-[#782B8D] py-4 text-white text-sm sm:text-base tracking-widest overflow-hidden whitespace-nowrap">
// //         {/* Repeated text to ensure it fills the screen width */}
// //         <span>COMING SOON | </span>
// //         <span>COMING SOON | </span>
// //         <span>COMING SOON | </span>
// //         <span>COMING SOON | </span>
// //         <span className="hidden sm:inline">COMING SOON | </span>
// //         <span className="hidden lg:inline">COMING SOON | </span>
// //         <span className="hidden lg:inline">COMING SOON | </span>
// //       </div>
// //     </div>
// //   );
// // };

// // export default commingsoon;




// // ComingSoon.js
// // import React, { useState, useEffect } from "react";
// // import { Link } from "react-router-dom";

// // const ComingSoon = ({ fullname, email }) => {
// //   const [timeLeft, setTimeLeft] = useState({
// //     days: 0, hours: 0, minutes: 0, seconds: 0
// //   });

// //   useEffect(() => {
// //     const targetDate = new Date("2025-11-08T00:00:00").getTime();
// //     const interval = setInterval(() => {
// //       const now = new Date().getTime();
// //       const distance = targetDate - now;

// //       if (distance < 0) {
// //         clearInterval(interval);
// //       } else {
// //         setTimeLeft({
// //           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
// //           hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
// //           minutes: Math.floor((distance / (1000 * 60)) % 60),
// //           seconds: Math.floor((distance / 1000) % 60),
// //         });
// //       }
// //     }, 1000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   const timeUnits = ["days", "hours", "minutes", "seconds"];

// //   return (
// //     <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col items-center justify-center text-center">
// //       {/* Logo */}
// //       <div className="absolute top-6 left-8 flex items-center gap-2">
// //         <Link to="/" className="h-16 w-auto">
// //           <img
// //             src="/images/mainlogo.png"
// //             alt="BuildUp Bootcamp Logo"
// //             className="h-full w-auto object-contain"
// //           />
// //         </Link>
// //       </div>

// //       {/* Welcome message */}
// //       <h2 className="text-xl text-gray-700 mb-2">
// //         🎉 Welcome, <span className="font-semibold text-[#782B8D]">{fullname}</span>!
// //       </h2>
// //       <p className="text-sm text-gray-500 mb-6">{email}</p>

// //       {/* Coming Soon text */}
// //       <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#FF6B00] to-[#782B8D] bg-clip-text text-transparent">
// //         COMING SOON
// //       </h1>

// //       <p className="text-gray-600 max-w-lg mb-8">
// //         We’re preparing something special for you. Stay tuned!
// //       </p>

// //       <div
// //         className="flex items-center justify-center gap-2 px-6 py-2 rounded-full text-white font-medium mb-6"
// //         style={{ background: "linear-gradient(90deg, #FF6B00 0%, #782B8D 100%)" }}
// //       >
// //         <span>⏱️</span> DAYS LEFT BEFORE THE OPENING
// //       </div>

// //       {/* Countdown */}
// //       <div className="bg-white shadow-lg rounded-xl py-6 px-8 flex items-center gap-4 justify-center text-center">
// //         {timeUnits.map((unit, index) => (
// //           <React.Fragment key={unit}>
// //             <div>
// //               <p className="text-4xl font-semibold text-[#FF6B00]">
// //                 {timeLeft[unit].toString().padStart(2, "0")}
// //               </p>
// //               <p className="text-sm text-gray-600 uppercase tracking-wide">{unit}</p>
// //             </div>
// //             {index < timeUnits.length - 1 && (
// //               <span className="text-4xl font-semibold text-[#FF6B00] pb-6">:</span>
// //             )}
// //           </React.Fragment>
// //         ))}
// //       </div>

// //       <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#FF6B00] to-[#782B8D] py-3 text-white text-sm tracking-widest overflow-hidden whitespace-nowrap">
// //         {[...Array(10)].map((_, i) => (
// //           <span key={i}>COMING SOON | </span>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ComingSoon;



// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../../api";

// const ComingSoon = () => {
//   const { application_no } = useParams();
//   const [userData, setUserData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const res = await API.get(`/auth/user-detail/${application_no}`);
//         setUserData(res.data);
//       } catch (error) {
//         console.error("Error fetching user details:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUser();
//   }, [application_no]);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-100">
//         <p className="text-lg text-gray-600">Loading user details...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-100 to-blue-100">
//       <h1 className="text-4xl font-bold text-gray-800 mb-3 animate-pulse">
//         🚀 Coming Soon!
//       </h1>
//       <p className="text-lg text-gray-700 mb-6">
//         Thank you for registering for the Hackathon!
//       </p>

//       {userData ? (
//         <div className="bg-white rounded-xl shadow-md p-6 w-[90%] md:w-[450px] text-center border border-gray-200">
//           <h2 className="text-xl font-semibold text-gray-800 mb-2">
//             Hi, {userData.fullname || "Participant"} 👋
//           </h2>
//           <p className="text-gray-600 mb-1">
//             <strong>Email:</strong> {userData.email}
//           </p>
//           <p className="text-gray-600 mb-1">
//             <strong>Application No:</strong> {userData.application_number}
//           </p>
//           <p className="text-gray-600 mb-1">
//             <strong>University:</strong> {userData.university || "N/A"}
//           </p>
//           <p className="text-gray-600 mb-4">
//             <strong>Graduation Year:</strong> {userData.graduation_year || "N/A"}
//           </p>

//           <p className="text-gray-500 text-sm">
//             Stay tuned — next phase details will be shared soon!
//           </p>
//         </div>
//       ) : (
//         <p className="text-red-500">User details not found!</p>
//       )}
//     </div>
//   );
// };

// export default ComingSoon;



// ComingSoon.js
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const ComingSoon = () => {
  const { application_no } = useParams(); // ✅ dynamic route param
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-11-08T00:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) clearInterval(interval);
      else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = ["days", "hours", "minutes", "seconds"];

  return (
    <div className="relative flex flex-col items-center justify-center text-center bg-gray-50 py-16 sm:py-20 min-h-screen">
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <Link to="/" className="h-16 w-auto">
          <img
            src="/images/mainlogo.png"
            alt="BuildUp Bootcamp Logo"
            className="h-full w-auto object-contain"
          />
        </Link>
      </div>

      <h1 className="text-5xl sm:text-7xl font-bold mb-4 bg-gradient-to-r from-[#FF6B00] to-[#782B8D] bg-clip-text text-transparent">
        COMING SOON
      </h1>

      <p className="text-gray-600 max-w-lg mb-4">
        Thank you for registering! Your application number is:
      </p>
      <p className="text-2xl font-semibold text-[#FF6B00] mb-8">
        #{application_no}
      </p>

      <div
        className="flex items-center justify-center gap-2 px-6 py-2 rounded-full text-white font-medium text-sm sm:text-base mb-6"
        style={{ background: "linear-gradient(90deg, #FF6B00 0%, #782B8D 100%)" }}
      >
        <span>⏱️</span> DAYS LEFT BEFORE THE OPENING
      </div>

      <div className="bg-white shadow-lg rounded-xl py-6 px-8 flex items-center gap-4 justify-center text-center">
        {timeUnits.map((unit, index) => (
          <React.Fragment key={unit}>
            <div>
              <p className="text-2xl sm:text-4xl font-semibold text-[#FF6B00]">
                {timeLeft[unit].toString().padStart(2, "0")}
              </p>
              <p className="text-sm text-gray-600 uppercase tracking-wide">{unit}</p>
            </div>
            {index < timeUnits.length - 1 && (
              <span className="text-2xl sm:text-4xl font-semibold text-[#FF6B00] pb-5 sm:pb-6">
                :
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="absolute bottom-0 w-full bg-gradient-to-r from-[#FF6B00] to-[#782B8D] py-4 text-white text-sm sm:text-base tracking-widest overflow-hidden whitespace-nowrap">
        <span>COMING SOON | </span>
        <span>COMING SOON | </span>
        <span>COMING SOON | </span>
        <span>COMING SOON | </span>
      </div>
    </div>
  );
};

export default ComingSoon;
