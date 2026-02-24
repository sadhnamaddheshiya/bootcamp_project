
// import React from "react";
// import img1 from "../../assets/images/img1.jpg";
// import img2 from "../../assets/images/img2.jpg";
// import img3 from "../../assets/images/img3.jpg";
// import img4 from "../../assets/images/img4.jpg";

// const AboutSection = () => {
//   return (
//     <section className="w-full z-50 bg-white px-2 md:px-2 lg:px-4 xl:px-[135px]">
//       <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto py-8 xl:py-16  flex flex-col-reverse md:flex-col-reverse lg:flex-col-reverse xl:flex-row justify-between items-center xl:gap-4 md:gap-54 gap-4">
//         {/* LEFT CONTENT */}
//         <div className="xl:w-1/2 ">
//           <h2 className=" text-[24px] leading-[40px] md:text-[44px] md:leading-[55px] xl:text-[54px] xl:leading-[65px] font-semibold text-[#222222]">
//             From Campus to Corporate — The Journey Starts Here
//           </h2>
//           <br />
//           <div className=" xl:w-[490px]">
//             <p className="text-[#707070] xl:text-[18px] xl:leading-[24px] text-[12px] leading-[15.78px] md:text-[18px] md:leading-[24px] xl:mb-6 mb-2">
//               Step inside the world where learning meets the real corporate experience. 
//               At BuildUp Bootcamp, training doesn’t happen in a classroom — it happens in 
//               a corporate-style workspace, complete with team structures, real client projects,
//                and daily collaboration.
//             </p>

//             <p className="text-[#707070] xl:text-[18px] xl:leading-[24px] text-[12px] leading-[15.78px] md:text-[18px] md:leading-[24px]">
//               Here, every desk tells a story — of brainstorming, problem-solving, and growth.
//                Learners work just like professionals: reporting to project managers, collaborating 
//                with teammates, attending stand-ups, and delivering results.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT IMAGE GRID (Flexbox Layout) */}
//         <div className="flex flex-col xl:h-[518px] h-[335.12px] opacity-100 rounded-[25px]">
//           {/* Row 1 */}
//           <div className="flex gap-2 sm:gap-4 mb-2 md:mb-4 lg:mb-4 xl:mb-4">
//             {/* Image 1 (Small) */}
//             <div className="w-2/5 h-[164.97px] md:h-[240px] xl:h-[255px] rounded-2xl overflow-hidden">
//               <img
//                 src={img1}
//                 alt="office-1"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             {/* Image 2 (Wide) */}
//             <div className="w-3/5 h-[164.97px] sm:h-[220px] md:h-[240px] xl:h-[255px] rounded-2xl overflow-hidden">
//               <img
//                 src={img3}
//                 alt="office-3"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>

//           {/* Row 2 */}
//           <div className="flex gap-2 sm:gap-4">
//             {/* Image 3 (Wide) */}
//             <div className="w-3/5 h-[164.97px] sm:h-[220px] md:h-[240px] xl:h-[255px] rounded-2xl overflow-hidden">
//               <img
//                 src={img2}
//                 alt="office-2"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             {/* Image 4 (Small) */}
//             <div className="w-2/5 h-[164.97px] sm:h-[220px] md:h-[240px] xl:h-[255px] rounded-2xl overflow-hidden">
//               <img
//                 src={img4}
//                 alt="office-4"
//                 className="w-full h-full object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;




import React from "react";
import officeVideo from "../../assets/video/office.mp4"; // ← Add your video file here

const AboutSection = () => {
  return (
    <section className="w-full z-50 bg-white px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto object-cover py-8 xl:py-16 flex flex-col-reverse md:flex-row lg:flex-row xl:flex-row  xl:gap-8 gap-8">
        
        {/* LEFT CONTENT (65%) */}
        <div className="xl:w-[60%] lg:w-[60%] md:w-[60%] w-full">
          <h2 className="text-[24px] leading-[34px] md:text-[42px] md:leading-[50px] xl:text-[54px] xl:leading-[65px] font-semibold text-[#222222]">
            From Campus to Corporate — The Journey Starts Here
          </h2>
          <br />
          <div className="">
            <p className="text-[#707070] xl:text-[19px] xl:leading-[25px]  lg:text-[19px] lg:leading-[25px] text-[12px] leading-[15.78px] md:text-[16px] md:leading-[20.78px] xl:mb-6 mb-2">
              Step inside the world where learning meets the real corporate experience. 
              At BuildUp Bootcamp, training doesn’t happen in a classroom — it happens in 
              a corporate-style workspace, complete with team structures, real client projects,
              and daily collaboration.
            </p>

            <p className="text-[#707070] xl:text-[19px] xl:leading-[25px] lg:text-[19px] lg:leading-[25px] text-[12px] leading-[15.78px] md:text-[16px] md:leading-[20.78px]">
              Here, every desk tells a story — of brainstorming, problem - solving, and growth.
              Learners work just like professionals: reporting to project managers, collaborating 
              with teammates, attending stand-ups, and delivering results.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE — SINGLE VIDEO (35%) */}
        <div className="xl:w-[40%] lg:w-[40%] md:w-[40%] w-full h-[335px] md:h-[450px] xl:h-[500px] rounded-2xl overflow-hidden shadow-md">
          <video
            src={officeVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          ></video>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
