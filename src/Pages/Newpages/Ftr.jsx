
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Ftr = () => {
//     const navigate = useNavigate();
//       const handleRegister = () => {
//         navigate("/registration");
//       };
//   return (
//     <section className="bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
//       <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-6 xl:py-8 text-center">
//         {/* Heading */}
//       <h2 className=" flex text-center justify-center items-center xl:w-[770px] text-3xl lg:text-5xl md:text-5xl xl:text[54px] xl:leading-[65px] font-medium text-gray-900 mb-4">
//         Be Corporate-Ready Before  Day One!
//       </h2>
//       {/* Subtext */}
//       <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mb-6">
//         BuildUp Bootcamp isn’t just training — it’s a transformation from
//         campus coder to confident professional.
//       </p>
//       {/* Button */}
//       <button onClick={handleRegister}
//         className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2.5 cursor-pointer rounded-md shadow-md hover:shadow-lg transition-all duration-300"
//       >
//         Register Now
//       </button>
//       </div>
//     </section>
//   );
// };

// export default Ftr;



import React from "react";
import { useNavigate } from "react-router-dom";

const Ftr = () => {
  const navigate = useNavigate();
  const handleRegister = () => {
    navigate("/registration");
  };

  return (
    <section className="bg-gray-50 px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-6 xl:py-8 text-center">
        {/* Heading */}
        <h2 className="flex text-center justify-center items-center xl:w-[770px] mx-auto text-3xl lg:text-5xl md:text-5xl xl:text-[54px] xl:leading-[65px] font-medium text-gray-900 mb-4">
          Be Corporate-Ready Before Day One!
        </h2>


        {/* Subtext */}
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base mb-6 mt-4">
          BuildUp Bootcamp isn’t just training — it’s a transformation from
          campus coder to confident professional.
        </p>

        {/* Button */}
        <button
          onClick={handleRegister}
          className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2.5 cursor-pointer rounded-md shadow-md hover:shadow-lg transition-all duration-300"
        >
          Register Now
        </button>
      </div>
    </section>
  );
};

export default Ftr;
