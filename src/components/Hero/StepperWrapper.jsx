// import React from "react";
// import { Outlet, useLocation, Link } from "react-router-dom";

// const steps = [
//   { label: "Registration", path: "/registration", step: 1 },
//   //{ label: "Calendar", path: "/Calender", step: 2 },
//   { label: "Online Test", path: "/Calender", step: 3 },
//   { label: "Interview", path: "/interview", step: 4 },
//   { label: "Payment", path: "/payment", step: 5 },
//   { label: "Offer Letter", path: "/offer-letter", step: 6 },
// ];

// const StepperWrapper = () => {
//   if(sessionStorage.length === 0) {
//     window.location = '/';
//   }
//   const sessData = JSON.parse(sessionStorage.userData);
//   //console.log('sessData Stepper', sessData);
//   /*
//   const location = useLocation();

  
//   // currentStep find karo URL se
//   const getCurrentStep = () => {
//     if (location.pathname.includes("registration")) return 1;
//     //if (location.pathname.includes("Calender")) return 2;
//     if (location.pathname.includes("online-test")) return 3;
//     if (location.pathname.includes("interview")) return 4;
//     if (location.pathname.includes("payment")) return 5;
//     if (location.pathname.includes("offer-letter")) return 6;
//     return 1;
//   };

//   const step = getCurrentStep();
//   */
//   return (
//     <div className="min-h-screen bg-white flex flex-col items-center px-4 py-8">
//       {/* Stepper */}
//       <div className="flex justify-center items-center gap-4 flex-wrap mb-10 w-full max-w-6xl">
//         {steps.map((s, idx) => (
//           <div key={idx} className="flex-1 flex items-center">
//             <div className="flex flex-col items-center w-full">
//               {/* ✅ Step ko Link banaya */}
//               <Link to={(sessData.step+1 < s.step || sessData.step === undefined) ? '#' : s.path} className="flex flex-col items-center">
//                 <div
//                   className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition ${
//                     sessData.step+1 === s.step
//                       ? "bg-amber-500 scale-110"
//                       : sessData.step >= s.step 
//                       ? "bg-green-500"
//                       : "bg-gray-500"
//                     /*
//                     step - 1 === idx
//                       ? "bg-amber-500 scale-110"
//                       : step - 1 > idx
//                       ? "bg-green-500"
//                       : "bg-gray-500"
//                       */
//                   }`}
//                 >
//                   {idx+1}
//                 </div>
//                 <span className="text-sm mt-1 text-center">{s.label}</span>
//               </Link>
//             </div>

//             {/*idx < steps.length - 1 && (
//               <div
//                 className={`flex-1 h-1 mt-5 ${
//                   step - 1 > idx ? "bg-amber-500" : "bg-gray-400"
//                 }`}
//               ></div>
//             )*/}
//           </div>
//         ))}
//       </div>

//       {/* Current Page */}
//       <Outlet />
//     </div>
//   );
// };

// // 🔥 Step component alag banaya
// const Step = ({ step, idx, s }) => (
//   <div className="flex flex-col items-center">
//     <Link to={s.path} className="flex flex-col items-center">
//       <div
//         className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition ${
//           step - 1 === idx
//             ? "bg-amber-500 scale-110"
//             : step - 1 > idx
//             ? "bg-green-500"
//             : "bg-gray-500"
//         }`}
//       >
//         {idx + 1}
//       </div>
//       <span className="text-sm mt-1 text-center">{s.label}</span>
//     </Link>
//   </div>
// );

// export default StepperWrapper;

import React from "react";
import { Outlet, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const steps = [
  { label: "Registration", path: "/registration", step: 1 },
  { label: "Online Test", path: "/Calender", step: 3 },
  { label: "Interview", path: "/interview", step: 4 },
  { label: "Payment", path: "/payment", step: 5 },
  { label: "Offer Letter", path: "/offer-letter", step: 6 },
];

const StepperWrapper = () => {
  /*
  if (sessionStorage.length === 0) {
    window.location = "/";
  }
    */

  let sessData, currentStep = 1;
  if (sessionStorage.length > 0) {
   sessData = JSON.parse(sessionStorage.userData);
  }
  
  if(sessData !== undefined) {
    //console.log('sessData',sessData)
    currentStep = sessData.step + 1;
  }

  // 🔹 Fix progress to stop at 100% on last step
  //const totalSteps = steps.length;
  //let progress = ((currentStep - 1) / (totalSteps - 1)) * 100;
  let progress = 0;
  if(sessData !== undefined) {
    progress = (sessData.step === 1) ? 1/5*100 : (sessData.step === 6) ? (sessData.step-2) / 5 * 100 : (sessData.step-1) / 5 * 100;
  }
  progress = Math.min(progress, 100); // ensures it never exceeds 100%
  
  return (
    <div className="min-h-screen bg-white pt-10 flex flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
      {/* Stepper Progress Bar */}
      <div className="relative w-full max-w-6xl mb-8">
        {/* Background line */}
        <div
  className="absolute top-1/2 left-[10%] w-[80%] h-1 bg-orange-500 rounded-full transform -translate-y-1/2 hidden lg:block"
></div>


        {/* Animated progress line */}
        <motion.div
  className="absolute top-1/2 left-[10%] h-1 bg-green-600 rounded-full transform -translate-y-1/2 hidden lg:block"
  initial={{ width: 0 }}
  animate={{ width: `${progress }%` }}
  transition={{ duration: 0.5 }}
/>

        {/* Step Circles */}
        <div className="flex justify-between mt-10 flex-wrap sm:flex-nowrap relative z-10">
          {steps.map((s, index) => {
            const isCompleted = s.step < currentStep;
            const isActive = s.step === currentStep;

            return (
              <div
                key={index}
                className="flex flex-col items-center flex-1 min-w-[50px] mb-4 sm:mb-0"
              >
                <Link
                  to={
                    currentStep < s.step || sessData === undefined
                      ? "#"
                      : s.path
                  }
                  className="flex flex-col items-center"
                >
                  <motion.div
                    className={`flex items-center justify-center rounded-full font-bold text-white transition-all duration-300 ${
                      isCompleted
                        ? "bg-green-600"
                        : isActive
                        ? "bg-orange-500 scale-110"
                        : "bg-gray-400"
                    }`}
                    style={{
                      width: "40px",
                      height: "40px",
                      minWidth: "40px",
                      minHeight: "40px",
                    }}
                    // whileHover={{ scale: 1.1 }}
                  >
                    {isCompleted ? <Check size={20} /> : index + 1}
                  </motion.div>
                  <span className="text-xs sm:text-sm mt-6 text-center break-words">
                    {s.label}
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Current Page */}
      <div className="w-full max-w-6xl">
        <Outlet />
      </div>
    </div>
  );
};

export default StepperWrapper;
